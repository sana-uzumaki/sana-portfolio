import { contactsContent } from "../content/contacts.js";

function scrollMarqueeByCard(viewport, track, direction, reducedMotion) {
	const card = track.querySelector(".marquee-card");
	if (!card) return;

	const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
	const distance = card.getBoundingClientRect().width + gap;
	if (track.dataset.looped === "true") {
		const loopWidth = track.scrollWidth / 2;
		if (direction < 0 && viewport.scrollLeft < distance) {
			viewport.scrollLeft += loopWidth;
		} else if (direction > 0 && viewport.scrollLeft + distance >= loopWidth) {
			viewport.scrollLeft -= loopWidth;
		}
	}

	viewport.scrollBy({
		left: direction * distance,
		behavior: reducedMotion ? "auto" : "smooth",
	});
}

function observeLoopWidth(track, observers) {
	let loopWidth = track.scrollWidth / 2;
	if ("ResizeObserver" in window) {
		const observer = new ResizeObserver(() => {
			loopWidth = track.scrollWidth / 2;
		});
		observer.observe(track);
		observers.add(observer);
	}
	return () => loopWidth;
}

export function initPortfolioInteractions(lenis) {
	const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
	let reducedMotion = motionQuery.matches;
	const controller = new AbortController();
	const observers = new Set();
	const animationFrames = new Set();
	const timers = new Set();
	const cleanupTasks = [];
	const pendingRequests = new Set();
	const motionChangeCallbacks = [];
	let disposed = false;

	function on(target, type, listener, options = {}) {
		if (!target) return;
		target.addEventListener(type, listener, {
			...options,
			signal: controller.signal,
		});
	}

	function createObserver(callback, options) {
		const observer = new IntersectionObserver(callback, options);
		observers.add(observer);
		return observer;
	}

	function requestFrame(callback) {
		let frame;
		frame = requestAnimationFrame((time) => {
			animationFrames.delete(frame);
			callback(time);
		});
		animationFrames.add(frame);
		return frame;
	}

	function cancelFrame(frame) {
		cancelAnimationFrame(frame);
		animationFrames.delete(frame);
	}

	function scheduleTimeout(callback, delay) {
		let timer;
		timer = setTimeout(() => {
			timers.delete(timer);
			callback();
		}, delay);
		timers.add(timer);
		return timer;
	}

	function clearScheduledTimeout(timer) {
		clearTimeout(timer);
		timers.delete(timer);
	}

	on(motionQuery, "change", (event) => {
		reducedMotion = event.matches;
		motionChangeCallbacks.forEach((update) => update());
	});

	const formContent = contactsContent.form;
	const sections = Array.from(document.querySelectorAll("main > section[id]"));
	const navLinks = document.querySelectorAll(".nav-link");

	// Desktop-only navbar state; the existing mobile header/menu is not restyled.
	const siteHeader = document.getElementById("site-header");
	const desktopNavbarQuery = window.matchMedia("(min-width: 768px)");
	const heroSection = document.getElementById("home");
	let scrollTicking = false;
	let lastRevealScrollTop = window.scrollY || document.documentElement.scrollTop;
	let revealScrollDirection = 1;
	const updateScrollState = () => {
		const scrollTop = window.scrollY || document.documentElement.scrollTop;
		heroSection?.classList.toggle("is-expanded", scrollTop > 0);
		if (siteHeader && desktopNavbarQuery.matches) {
			siteHeader.classList.toggle("is-past-hero", scrollTop > 0);
		}
	};
	function handleScroll() {
		const currentScrollTop = window.scrollY || document.documentElement.scrollTop;
		if (currentScrollTop !== lastRevealScrollTop) {
			revealScrollDirection = currentScrollTop > lastRevealScrollTop ? 1 : -1;
			lastRevealScrollTop = currentScrollTop;
		}
		if (scrollTicking) return;
		scrollTicking = true;
		requestFrame(() => {
			scrollTicking = false;
			updateScrollState();
			updateBackToTopButton();
		});
	}
	updateScrollState();
	on(window, "scroll", handleScroll, { passive: true });

	function startHero() {
		document.getElementById("home")?.setAttribute("data-active", "true");
		document.querySelectorAll("#home .count-up").forEach(animateCount);
	}

	startHero();

	document.querySelectorAll("[data-cv-download]").forEach((link) => {
		const label = link.querySelector("[data-cv-download-label]");
		const idleLabel = label?.textContent?.trim() || "";
		let resetTimer;

		on(link, "click", () => {
			if (resetTimer) clearScheduledTimeout(resetTimer);
			link.classList.add("is-downloading");
			link.setAttribute("aria-busy", "true");
			if (label) label.textContent = "Starting...";

			resetTimer = scheduleTimeout(() => {
				link.classList.remove("is-downloading");
				link.removeAttribute("aria-busy");
				if (label) label.textContent = idleLabel;
				resetTimer = undefined;
			}, 1400);
		});
	});

	const revealItems = document.querySelectorAll(".reveal");
	if ("IntersectionObserver" in window && !reducedMotion) {
		const revealObserver = createObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						if (revealScrollDirection < 0) {
							entry.target.classList.add("is-instant");
							entry.target.classList.add("is-visible");
							requestFrame(() =>
								entry.target.classList.remove("is-instant"),
							);
						} else {
							entry.target.classList.remove("is-instant");
							entry.target.classList.add("is-visible");
						}
					} else {
						entry.target.classList.remove("is-visible");
					}
				});
			},
			{ threshold: 0 },
		);
		revealItems.forEach((item) => revealObserver.observe(item));
	} else {
		revealItems.forEach((item) => item.classList.add("is-visible"));
	}

	function animateCount(el) {
		const target = parseInt(el.dataset.target || "0", 10);
		const suffix = el.dataset.suffix || "";
		if (reducedMotion || !target) {
			el.textContent = target + suffix;
			return;
		}
		if (el.dataset.animated === "true") return;
		el.dataset.animated = "true";
		const start = performance.now();
		function step(now) {
			if (reducedMotion) {
				el.textContent = target + suffix;
				return;
			}
			const p = Math.min((now - start) / 650, 1);
			el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
			if (p < 1) requestFrame(step);
		}
		requestFrame(step);
	}

	if ("IntersectionObserver" in window) {
		const observer = createObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const activeId = entry.target.id;
						sections.forEach((sec) => {
							const isActive = sec.id === activeId;
							const wasActive = sec.dataset.active === "true";
							sec.dataset.active = isActive ? "true" : "false";
							if (isActive && !wasActive) {
								sec.querySelectorAll(".count-up").forEach(animateCount);
							}
						});

						navLinks.forEach((link) => {
							const active = link.dataset.navLink === activeId;
							link.classList.toggle("text-secondary", active);
							link.classList.toggle("text-on-surface-variant", !active);
							if (active) link.setAttribute("aria-current", "true");
							else link.removeAttribute("aria-current");
						});

					}
				});
			},
			{ rootMargin: "-45% 0px -45% 0px", threshold: 0 },
		);
		sections.forEach((s) => observer.observe(s));
	}



	(function initProjectAutoScroll() {
		const viewport = document.getElementById("projects-marquee");
		const track = document.getElementById("projects-track");
		const section = document.getElementById("projects");
		const prev = document.getElementById("projects-prev");
		const next = document.getElementById("projects-next");
		if (!viewport || !track || !section) return;
		const originals = Array.from(track.children);
		const clones = [];
		if (originals.length > 1) {
			originals.forEach((card) => {
				const clone = card.cloneNode(true);
				clones.push(clone);
				clone.setAttribute("aria-hidden", "true");
				clone
					.querySelectorAll(".project-card-visual img")
					.forEach((image) => {
						image.addEventListener(
							"error",
							() => {
								image
									.closest(".project-card-visual")
									?.classList.add("image-missing");
								image.remove();
							},
							{ once: true, signal: controller.signal },
						);
					});
				clone
					.querySelectorAll("a,button,[tabindex]")
					.forEach((el) => el.setAttribute("tabindex", "-1"));
				track.appendChild(clone);
			});
			track.dataset.looped = "true";
		}
		cleanupTasks.push(() => {
			clones.forEach((clone) => clone.remove());
			delete track.dataset.looped;
		});
		const getLoopWidth = observeLoopWidth(track, observers);

		let raf = 0,
			last = 0,
			paused = false,
			manualScroll = false,
			active = false;
		let controlTimeout;
		const speed = 18;
		function tick(now) {
			if (!last) last = now;
			const delta = Math.min((now - last) / 1000, 0.05);
			last = now;
			if (active && !paused && !manualScroll && !reducedMotion && !document.hidden) {
				const loopWidth = getLoopWidth();
				if (loopWidth > 0) {
					viewport.scrollLeft += speed * delta;
					if (viewport.scrollLeft >= loopWidth)
						viewport.scrollLeft -= loopWidth;
				}
			}
			raf = requestFrame(tick);
		}
		function update() {
			const run =
				active && !paused && !manualScroll && !reducedMotion && !document.hidden;
			if (run && !raf) {
				last = 0;
				raf = requestFrame(tick);
			} else if (!run && raf) {
				cancelFrame(raf);
				raf = 0;
				last = 0;
			}
		}
		function move(direction) {
			manualScroll = true;
			update();
			scrollMarqueeByCard(viewport, track, direction, reducedMotion);
			clearScheduledTimeout(controlTimeout);
			if (reducedMotion) {
				manualScroll = false;
				update();
			} else {
				controlTimeout = scheduleTimeout(() => {
					manualScroll = false;
					update();
				}, 700);
			}
		}
		on(prev, "click", () => move(-1));
		on(next, "click", () => move(1));
		if (originals.length < 2) return;

		const observer = createObserver(
			(entries) => {
				active = entries.some((entry) => entry.isIntersecting);
				update();
			},
			{ threshold: 0.15 },
		);
		observer.observe(section);
		motionChangeCallbacks.push(update);
		const pause = () => {
			paused = true;
			update();
		};
		const resume = () => {
			paused = false;
			update();
		};
		on(viewport, "mouseenter", pause);
		on(viewport, "mouseleave", resume);
		on(viewport, "focusin", pause);
		on(viewport, "focusout", resume);
		on(viewport, "touchstart", pause, { passive: true });
		on(viewport, "touchend", resume, { passive: true });
		on(document, "visibilitychange", update);
		update();
	})();

	(function initAchievementAutoScroll() {
		const viewport = document.getElementById("achievements-marquee");
		const track = document.getElementById("achievements-track");
		const section = document.getElementById("achievements");
		const prev = document.getElementById("achievements-prev");
		const next = document.getElementById("achievements-next");
		if (!viewport || !track || !section) return;

		const originals = Array.from(track.children);
		const clones = [];
		if (originals.length > 1) {
			originals.forEach((card) => {
				const clone = card.cloneNode(true);
				clones.push(clone);
				clone.setAttribute("aria-hidden", "true");
				clone
					.querySelectorAll("a,button,[tabindex]")
					.forEach((el) => el.setAttribute("tabindex", "-1"));
				track.appendChild(clone);
			});
			track.dataset.looped = "true";
		}
		cleanupTasks.push(() => {
			clones.forEach((clone) => clone.remove());
			delete track.dataset.looped;
		});
		const getLoopWidth = observeLoopWidth(track, observers);

		let raf = 0,
			last = 0,
			hoveredCard = false,
			focused = false,
			pointerActive = false,
			manualScroll = false,
			active = false;
		let controlTimeout;
		const speed = 22;
		function tick(now) {
			if (!last) last = now;
			const delta = Math.min((now - last) / 1000, 0.05);
			last = now;
			if (
				!hoveredCard &&
				!focused &&
				!pointerActive &&
				!manualScroll &&
				!reducedMotion &&
				active &&
				!document.hidden
			) {
				const loopWidth = track.scrollWidth / 2;
				if (loopWidth > 0) {
					viewport.scrollLeft += speed * delta;
					if (viewport.scrollLeft >= loopWidth)
						viewport.scrollLeft -= loopWidth;
				}
			}
			raf = requestFrame(tick);
		}
		function update() {
			const shouldRun =
				active &&
				!hoveredCard &&
				!focused &&
				!pointerActive &&
				!manualScroll &&
				!reducedMotion &&
				!document.hidden;
			if (shouldRun && !raf) {
				last = 0;
				raf = requestFrame(tick);
			}
			if (!shouldRun && raf) {
				cancelFrame(raf);
				raf = 0;
				last = 0;
			}
		}
		function move(direction) {
			manualScroll = true;
			update();
			scrollMarqueeByCard(viewport, track, direction, reducedMotion);
			clearScheduledTimeout(controlTimeout);
			if (reducedMotion) {
				manualScroll = false;
				update();
			} else {
				controlTimeout = scheduleTimeout(() => {
					manualScroll = false;
					update();
				}, 700);
			}
		}
		on(prev, "click", () => move(-1));
		on(next, "click", () => move(1));
		if (originals.length < 2) return;

		const observer = createObserver(
			(entries) => {
				active = entries.some((entry) => entry.isIntersecting);
				update();
			},
			{ threshold: 0.15 },
		);
		observer.observe(section);
		motionChangeCallbacks.push(update);
		Array.from(track.children).forEach((card) => {
			on(card, "mouseenter", () => {
				hoveredCard = true;
				update();
			});
			on(card, "mouseleave", () => {
				hoveredCard = false;
				update();
			});
		});
		on(viewport, "focusin", () => {
			focused = true;
			update();
		});
		on(viewport, "focusout", (event) => {
			focused = viewport.contains(event.relatedTarget);
			update();
		});
		on(document, "visibilitychange", update);
		on(
			viewport,
			"pointerdown",
			() => {
				pointerActive = true;
				update();
			},
			{ passive: true },
		);
		on(
			window,
			"pointerup",
			() => {
				pointerActive = false;
				update();
			},
			{ passive: true },
		);
		on(
			window,
			"pointercancel",
			() => {
				pointerActive = false;
				update();
			},
			{ passive: true },
		);
		update();
	})();

	const skillTabs = Array.from(document.querySelectorAll(".skill-tab"));
	const skillChips = document.querySelectorAll(".skill-chip");
	const skillsGrid = document.getElementById("skills-grid");

	function selectSkillTab(tab) {
		const filter = tab.dataset.skillFilter;
		skillsGrid?.setAttribute("aria-labelledby", tab.id);

		skillTabs.forEach((t) => {
			const active = t === tab;
			t.setAttribute("aria-selected", active ? "true" : "false");
			t.setAttribute("tabindex", active ? "0" : "-1");
			t.classList.toggle("bg-secondary", active);
			t.classList.toggle("text-on-secondary", active);
			t.classList.toggle("bg-surface-container-low", !active);
			t.classList.toggle("border", !active);
			t.classList.toggle("border-outline-variant", !active);
			t.classList.toggle("text-on-surface-variant", !active);
		});

		skillChips.forEach((chip) => {
			const show = filter === "all" || chip.dataset.skillGroup === filter;
			chip.classList.toggle("hidden", !show);
		});
	}

	skillTabs.forEach((tab, idx) => {
		on(tab, "click", () => selectSkillTab(tab));
		on(tab, "keydown", (e) => {
			let next = idx;
			if (e.key === "ArrowRight") next = (idx + 1) % skillTabs.length;
			else if (e.key === "ArrowLeft")
				next = (idx - 1 + skillTabs.length) % skillTabs.length;
			else if (e.key === "Home") next = 0;
			else if (e.key === "End") next = skillTabs.length - 1;
			else return;
			e.preventDefault();
			skillTabs[next].focus();
			selectSkillTab(skillTabs[next]);
		});
	});

	const menuOpen = document.getElementById("mobile-menu-open");
	const menuClose = document.getElementById("mobile-menu-close");
	const menuOverlay = document.getElementById("mobile-menu-overlay");
	let lastFocused = null;

	function openMenu() {
		lastFocused = document.activeElement;
		document.body.classList.add("overflow-hidden");
		menuOverlay?.classList.remove("hidden");
		menuOverlay?.classList.add("flex");
		menuOpen?.setAttribute("aria-expanded", "true");
		menuClose?.focus();
	}
	function closeMenu() {
		document.body.classList.remove("overflow-hidden");
		menuOverlay?.classList.add("hidden");
		menuOverlay?.classList.remove("flex");
		menuOpen?.setAttribute("aria-expanded", "false");
		lastFocused?.focus();
	}

	on(menuOpen, "click", openMenu);
	on(menuClose, "click", closeMenu);
	document
		.querySelectorAll(".mobile-nav-link:not([data-cv-download])")
		.forEach((link) => on(link, "click", closeMenu));
	on(document, "keydown", (e) => {
		if (!menuOverlay || menuOverlay.classList.contains("hidden")) return;
		if (e.key === "Escape") closeMenu();
		if (e.key === "Tab") {
			const focusables = menuOverlay.querySelectorAll("a, button");
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	});

	const contactForm = document.getElementById("contact-form");
	const contactSuccess = document.getElementById("contact-success");
	const contactReset = document.getElementById("contact-reset");
	const submitBtn = document.getElementById("contact-submit");
	const submitLabel = document.getElementById("submit-label");
	const submitError = document.getElementById("form-submit-error");
	const nameInput = document.getElementById("contact-name");
	const emailInput = document.getElementById("contact-email");
	const subjectInput = document.getElementById("contact-subject");
	const msgInput = document.getElementById("contact-message");

	on(contactForm, "submit", async (e) => {
		e.preventDefault();
		submitError?.classList.add("hidden");

		const nameValid = nameInput && nameInput.value.trim().length >= 2;
		const emailValid =
			emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
		const subjectValid = subjectInput && subjectInput.value.trim().length > 0;
		const msgValid = msgInput && msgInput.value.trim().length >= 10;

		document
			.getElementById("error-name")
			?.classList.toggle("hidden", nameValid);
		document
			.getElementById("error-email")
			?.classList.toggle("hidden", emailValid);
		document
			.getElementById("error-subject")
			?.classList.toggle("hidden", subjectValid);
		document
			.getElementById("error-message")
			?.classList.toggle("hidden", msgValid);
		if (!nameValid || !emailValid || !subjectValid || !msgValid) return;

		const endpoint = contactForm.getAttribute("action") || "";
		if (!endpoint || endpoint === formContent.action) {
			if (submitError) {
				submitError.textContent = formContent.endpointError.replace(
					"{email}",
					contactsContent.email,
				);
				submitError.classList.remove("hidden");
			}
			return;
		}

		if (submitBtn) submitBtn.disabled = true;
		if (submitLabel) submitLabel.textContent = formContent.sendingLabel;
		const requestController = new AbortController();
		pendingRequests.add(requestController);

		try {
			const res = await fetch(endpoint, {
				method: "POST",
				body: new FormData(contactForm),
				headers: { Accept: "application/json" },
				signal: requestController.signal,
			});
			if (!res.ok) throw new Error("Request failed");
			if (disposed) return;

			contactForm.classList.add("hidden");
			contactSuccess?.classList.remove("hidden");
			contactSuccess?.classList.add("flex");
		} catch {
			if (requestController.signal.aborted) return;
			if (submitError) {
				submitError.textContent = formContent.sendError.replace(
					"{email}",
					contactsContent.email,
				);
				submitError.classList.remove("hidden");
			}
		} finally {
			pendingRequests.delete(requestController);
			if (!disposed) {
				if (submitBtn) submitBtn.disabled = false;
				if (submitLabel) submitLabel.textContent = formContent.submitLabel;
			}
		}
	});

	on(contactReset, "click", () => {
		contactForm?.reset();
		contactForm?.classList.remove("hidden");
		contactSuccess?.classList.add("hidden");
		contactSuccess?.classList.remove("flex");
	});

	const backToTopButton = document.getElementById("back-to-top");
	const backToTopArrow = backToTopButton?.querySelector("svg");
	const homeSection = document.getElementById("home");
	function updateBackToTopButton() {
		const shouldShow = window.scrollY > 0;

		backToTopButton?.classList.toggle("is-visible", shouldShow);
		if (!shouldShow && document.activeElement === backToTopButton)
			backToTopButton.blur();

		if (backToTopArrow && backToTopButton && homeSection) {
			const homeRect = homeSection.getBoundingClientRect();
			const buttonRect = backToTopButton.getBoundingClientRect();
			const deltaX =
				homeRect.left + homeRect.width / 2 - (buttonRect.left + buttonRect.width / 2);
			const deltaY =
				homeRect.top + homeRect.height / 2 - (buttonRect.top + buttonRect.height / 2);
			const angle = (Math.atan2(deltaY, deltaX) * 180) / Math.PI + 90;

			backToTopArrow.style.transform = `rotate(${angle}deg)`;
		}
	}

	on(window, "resize", updateBackToTopButton);
	updateBackToTopButton();

	on(backToTopButton, "click", () => {
		if (lenis) {
			lenis.scrollTo(0);
		} else {
			window.scrollTo({
				top: 0,
				behavior: reducedMotion ? "auto" : "smooth",
			});
		}
	});

	return () => {
		disposed = true;
		controller.abort();
		observers.forEach((observer) => observer.disconnect());
		animationFrames.forEach((frame) => cancelAnimationFrame(frame));
		timers.forEach((timer) => clearTimeout(timer));
		cleanupTasks.forEach((cleanup) => cleanup());
		pendingRequests.forEach((request) => request.abort());
	};
}

export function initCursorInteractions() {
	const isTouch =
		navigator.maxTouchPoints > 0 ||
		window.matchMedia("(hover: none), (pointer: coarse)").matches;
	if (isTouch) return () => {};
	const ring = document.querySelector(".cursor-ring");
	if (!ring) return () => {};

	const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
	const controller = new AbortController();
	const LERP = 0.25;

	let mouseX = -100,
		mouseY = -100;
	let ringX = -100,
		ringY = -100;
	let visible = false;
	let frame = 0;
	let motionEnabled = !motionQuery.matches;

	function stopFrame() {
		if (!frame) return;
		cancelAnimationFrame(frame);
		frame = 0;
	}

	function hideRing() {
		visible = false;
		ring.style.opacity = "0";
		stopFrame();
	}

	function tick() {
		const deltaX = mouseX - ringX;
		const deltaY = mouseY - ringY;
		ringX += deltaX * LERP;
		ringY += deltaY * LERP;
		ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

		if (Math.abs(deltaX) > 0.1 || Math.abs(deltaY) > 0.1) {
			frame = requestAnimationFrame(tick);
		} else {
			frame = 0;
		}
	}

	window.addEventListener(
		"mousemove",
		(event) => {
			if (!motionEnabled) return;
			mouseX = event.clientX;
			mouseY = event.clientY;
			if (!visible) {
				visible = true;
				ring.style.opacity = "1";
			}
			if (!frame) frame = requestAnimationFrame(tick);
		},
		{ passive: true, signal: controller.signal },
	);

	document.addEventListener("mouseleave", hideRing, {
		signal: controller.signal,
	});
	document.addEventListener(
		"mouseenter",
		() => {
			if (!motionEnabled || mouseX <= -50) return;
			visible = true;
			ring.style.opacity = "1";
			if (!frame) frame = requestAnimationFrame(tick);
		},
		{ signal: controller.signal },
	);

	const hoverSelector =
		'a, button, [role="button"], input, textarea, select, summary, .skill-tab, .contact-link';
	document.addEventListener("mouseover", (e) => {
		if (!motionEnabled) return;
		if (e.target.closest(hoverSelector))
			document.body.classList.add("cursor-hover");
	}, { signal: controller.signal });
	document.addEventListener("mouseout", (e) => {
		if (!motionEnabled) return;
		if (
			e.target.closest(hoverSelector) &&
			!e.relatedTarget?.closest?.(hoverSelector)
		) {
			document.body.classList.remove("cursor-hover");
		}
	}, { signal: controller.signal });
	motionQuery.addEventListener(
		"change",
		(event) => {
			motionEnabled = !event.matches;
			if (!motionEnabled) {
				hideRing();
				document.body.classList.remove("cursor-hover");
			}
		},
		{ signal: controller.signal },
	);

	return () => {
		controller.abort();
		hideRing();
		document.body.classList.remove("cursor-hover");
	};
}
