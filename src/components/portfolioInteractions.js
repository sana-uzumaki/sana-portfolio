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

export function initPortfolioInteractions(lenis) {
	const reducedMotion =
		window.matchMedia &&
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const formContent = contactsContent.form;
	const sections = Array.from(document.querySelectorAll("main > section[id]"));
	const navLinks = document.querySelectorAll(".nav-link");
	const progressBar = document.getElementById("scroll-progress");

	function startHero() {
		document.getElementById("home")?.setAttribute("data-active", "true");
		document.querySelectorAll("#home .count-up").forEach(animateCount);
	}

	startHero();

	const revealItems = document.querySelectorAll(".reveal");
	let lastRevealScrollTop = window.scrollY || document.documentElement.scrollTop;
	let revealScrollDirection = 1;
	if ("IntersectionObserver" in window && !reducedMotion) {
		const revealObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						if (revealScrollDirection < 0) {
							entry.target.classList.add("is-instant");
							entry.target.classList.add("is-visible");
							requestAnimationFrame(() =>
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
			const p = Math.min((now - start) / 650, 1);
			el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
			if (p < 1) requestAnimationFrame(step);
		}
		requestAnimationFrame(step);
	}

	if ("IntersectionObserver" in window) {
		const observer = new IntersectionObserver(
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

	let scrollTicking = false;
	window.addEventListener(
		"scroll",
		() => {
			const currentScrollTop =
				window.scrollY || document.documentElement.scrollTop;
			if (currentScrollTop !== lastRevealScrollTop) {
				revealScrollDirection =
					currentScrollTop > lastRevealScrollTop ? 1 : -1;
				lastRevealScrollTop = currentScrollTop;
			}
			if (scrollTicking) return;
			scrollTicking = true;
			requestAnimationFrame(() => {
				scrollTicking = false;
				const top = window.scrollY || document.documentElement.scrollTop;
				const max = document.documentElement.scrollHeight - window.innerHeight;
				if (progressBar)
					progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, top / max)) : 0})`;
			});
		},
		{ passive: true },
	);

	(function initProjectAutoScroll() {
		const viewport = document.getElementById("projects-marquee");
		const track = document.getElementById("projects-track");
		const section = document.getElementById("projects");
		const prev = document.getElementById("projects-prev");
		const next = document.getElementById("projects-next");
		if (!viewport || !track || !section) return;
		const originals = Array.from(track.children);
		if (originals.length > 1) {
			originals.forEach((card) => {
				const clone = card.cloneNode(true);
				clone.setAttribute("aria-hidden", "true");
				clone
					.querySelectorAll("a,button,[tabindex]")
					.forEach((el) => el.setAttribute("tabindex", "-1"));
				track.appendChild(clone);
			});
			track.dataset.looped = "true";
		}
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
			if (active && !paused && !manualScroll && !document.hidden) {
				const loopWidth = track.scrollWidth / 2;
				if (loopWidth > 0) {
					viewport.scrollLeft += speed * delta;
					if (viewport.scrollLeft >= loopWidth)
						viewport.scrollLeft -= loopWidth;
				}
			}
			raf = requestAnimationFrame(tick);
		}
		function update() {
			const run = active && !paused && !manualScroll && !document.hidden;
			if (run && !raf) {
				last = 0;
				raf = requestAnimationFrame(tick);
			} else if (!run && raf) {
				cancelAnimationFrame(raf);
				raf = 0;
				last = 0;
			}
		}
		function move(direction) {
			manualScroll = true;
			update();
			scrollMarqueeByCard(viewport, track, direction, reducedMotion);
			clearTimeout(controlTimeout);
			if (reducedMotion) {
				manualScroll = false;
				update();
			} else {
				controlTimeout = setTimeout(() => {
					manualScroll = false;
					update();
				}, 700);
			}
		}
		prev?.addEventListener("click", () => move(-1));
		next?.addEventListener("click", () => move(1));
		if (originals.length < 2 || reducedMotion) return;

		const observer = new IntersectionObserver(
			(entries) => {
				active = entries.some((entry) => entry.isIntersecting);
				update();
			},
			{ threshold: 0.15 },
		);
		observer.observe(section);
		const pause = () => {
			paused = true;
			update();
		};
		const resume = () => {
			paused = false;
			update();
		};
		viewport.addEventListener("mouseenter", pause);
		viewport.addEventListener("mouseleave", resume);
		viewport.addEventListener("focusin", pause);
		viewport.addEventListener("focusout", resume);
		viewport.addEventListener("touchstart", pause, { passive: true });
		viewport.addEventListener("touchend", resume, { passive: true });
		document.addEventListener("visibilitychange", update);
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
		if (originals.length > 1) {
			originals.forEach((card) => {
				const clone = card.cloneNode(true);
				clone.setAttribute("aria-hidden", "true");
				clone
					.querySelectorAll("a,button,[tabindex]")
					.forEach((el) => el.setAttribute("tabindex", "-1"));
				track.appendChild(clone);
			});
			track.dataset.looped = "true";
		}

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
			raf = requestAnimationFrame(tick);
		}
		function update() {
			const shouldRun =
				active &&
				!hoveredCard &&
				!focused &&
				!pointerActive &&
				!manualScroll &&
				!document.hidden;
			if (shouldRun && !raf) {
				last = 0;
				raf = requestAnimationFrame(tick);
			}
			if (!shouldRun && raf) {
				cancelAnimationFrame(raf);
				raf = 0;
				last = 0;
			}
		}
		function move(direction) {
			manualScroll = true;
			update();
			scrollMarqueeByCard(viewport, track, direction, reducedMotion);
			clearTimeout(controlTimeout);
			if (reducedMotion) {
				manualScroll = false;
				update();
			} else {
				controlTimeout = setTimeout(() => {
					manualScroll = false;
					update();
				}, 700);
			}
		}
		prev?.addEventListener("click", () => move(-1));
		next?.addEventListener("click", () => move(1));
		if (originals.length < 2 || reducedMotion) return;

		const observer = new IntersectionObserver(
			(entries) => {
				active = entries.some((entry) => entry.isIntersecting);
				update();
			},
			{ threshold: 0.15 },
		);
		observer.observe(section);
		Array.from(track.children).forEach((card) => {
			card.addEventListener("mouseenter", () => {
				hoveredCard = true;
				update();
			});
			card.addEventListener("mouseleave", () => {
				hoveredCard = false;
				update();
			});
		});
		viewport.addEventListener("focusin", () => {
			focused = true;
			update();
		});
		viewport.addEventListener("focusout", (event) => {
			focused = viewport.contains(event.relatedTarget);
			update();
		});
		document.addEventListener("visibilitychange", update);
		viewport.addEventListener(
			"pointerdown",
			() => {
				pointerActive = true;
				update();
			},
			{ passive: true },
		);
		window.addEventListener(
			"pointerup",
			() => {
				pointerActive = false;
				update();
			},
			{ passive: true },
		);
		window.addEventListener(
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
		tab.addEventListener("click", () => selectSkillTab(tab));
		tab.addEventListener("keydown", (e) => {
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

	menuOpen?.addEventListener("click", openMenu);
	menuClose?.addEventListener("click", closeMenu);
	document
		.querySelectorAll(".mobile-nav-link")
		.forEach((l) => l.addEventListener("click", closeMenu));
	document.addEventListener("keydown", (e) => {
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

	contactForm?.addEventListener("submit", async (e) => {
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

		try {
			const res = await fetch(endpoint, {
				method: "POST",
				body: new FormData(contactForm),
				headers: { Accept: "application/json" },
			});
			if (!res.ok) throw new Error("Request failed");

			contactForm.classList.add("hidden");
			contactSuccess?.classList.remove("hidden");
			contactSuccess?.classList.add("flex");
		} catch {
			if (submitError) {
				submitError.textContent = formContent.sendError.replace(
					"{email}",
					contactsContent.email,
				);
				submitError.classList.remove("hidden");
			}
		} finally {
			if (submitBtn) submitBtn.disabled = false;
			if (submitLabel) submitLabel.textContent = formContent.submitLabel;
		}
	});

	contactReset?.addEventListener("click", () => {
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

	window.addEventListener("scroll", updateBackToTopButton, {
		passive: true,
	});
	window.addEventListener("resize", updateBackToTopButton);
	updateBackToTopButton();

	backToTopButton?.addEventListener("click", () => {
		if (lenis) {
			lenis.scrollTo(0);
		} else {
			window.scrollTo({
				top: 0,
				behavior: reducedMotion ? "auto" : "smooth",
			});
		}
	});
}

export function initCursorInteractions() {
	const isTouch =
		navigator.maxTouchPoints > 0 ||
		window.matchMedia("(hover: none), (pointer: coarse)").matches;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (isTouch || reduce) return;

	const ring = document.querySelector(".cursor-ring");
	if (!ring) return;

	const LERP = 0.25; // follow speed — lower = slower / more trail

	let mouseX = -100,
		mouseY = -100;
	let ringX = -100,
		ringY = -100;
	let visible = false;

	window.addEventListener(
		"mousemove",
		(e) => {
			mouseX = e.clientX;
			mouseY = e.clientY;
			if (!visible) {
				visible = true;
				ring.style.opacity = "1";
			}
		},
		{ passive: true },
	);

	document.addEventListener("mouseleave", () => {
		visible = false;
		ring.style.opacity = "0";
	});
	document.addEventListener("mouseenter", () => {
		if (mouseX > -50) {
			visible = true;
			ring.style.opacity = "1";
		}
	});

	const hoverSelector =
		'a, button, [role="button"], input, textarea, select, summary, .skill-tab, .contact-link';
	document.addEventListener("mouseover", (e) => {
		if (e.target.closest(hoverSelector))
			document.body.classList.add("cursor-hover");
	});
	document.addEventListener("mouseout", (e) => {
		if (
			e.target.closest(hoverSelector) &&
			!e.relatedTarget?.closest?.(hoverSelector)
		) {
			document.body.classList.remove("cursor-hover");
		}
	});

	function tick() {
		ringX += (mouseX - ringX) * LERP;
		ringY += (mouseY - ringY) * LERP;
		ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
		requestAnimationFrame(tick);
	}
	requestAnimationFrame(tick);
}
