export function initPortfolioInteractions(){
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const sections = Array.from(document.querySelectorAll('main > section[id]'));
      const navLinks = document.querySelectorAll('.nav-link');
      const progressBar = document.getElementById('scroll-progress');

      const loader = document.getElementById('page-loader');
      const loaderBar = document.getElementById('loader-bar');
      const loaderPercent = document.getElementById('loader-percent');
      let loaderDone = false;

      function startHero() {
        document.getElementById('home')?.setAttribute('data-active', 'true');
        document.querySelectorAll('#home .count-up').forEach(animateCount);
      }

      function finishLoader() {
        if (loaderDone) return;
        loaderDone = true;
        document.body.classList.remove('overflow-hidden');
        if (loader && !loader.classList.contains('hidden')) {
          loader.classList.add('is-exiting');
          setTimeout(() => { loader.remove(); startHero(); }, 500);
        } else {
          loader?.remove();
          startHero();
        }
      }

      let hasVisited = false;
      try { hasVisited = sessionStorage.getItem('sana_visited') === '1'; } catch {}

      if (!reducedMotion && !hasVisited && loader) {
        try { sessionStorage.setItem('sana_visited', '1'); } catch {}
        loader.classList.remove('hidden');
        loader.classList.add('flex');
        document.body.classList.add('overflow-hidden');

        const startTime = performance.now();
        let targetProgress = 0.25;
        let currentProgress = 0;

        Promise.resolve(document.fonts?.ready).then(() => { targetProgress = Math.max(targetProgress, 0.55); });
        targetProgress = Math.max(targetProgress, 0.8);
        window.addEventListener('load', () => { targetProgress = 1; }, { once: true });
        setTimeout(() => { targetProgress = 1; }, 2200);

        function tickLoader(now) {
          const elapsed = now - startTime;
          currentProgress += (targetProgress - currentProgress) * 0.14;
          if (elapsed > 2500) currentProgress = 1;

          const pct = Math.min(100, Math.round(currentProgress * 100));
          if (loaderBar) loaderBar.style.transform = `scaleX(${pct / 100})`;
          if (loaderPercent) loaderPercent.textContent = String(pct).padStart(3, '0') + '%';

          if ((pct >= 99 && elapsed >= 700) || elapsed >= 2500) {
            if (loaderBar) loaderBar.style.transform = 'scaleX(1)';
            if (loaderPercent) loaderPercent.textContent = '100%';
            finishLoader();
          } else {
            requestAnimationFrame(tickLoader);
          }
        }
        requestAnimationFrame(tickLoader);
      } else {
        loader?.remove();
        startHero();
      }

      const revealItems = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window && !reducedMotion) {
        const revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => { entry.target.classList.toggle('is-visible', entry.isIntersecting); });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        revealItems.forEach((item) => revealObserver.observe(item));
      } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
      }

      function animateCount(el) {
        const target = parseInt(el.dataset.target || '0', 10);
        const suffix = el.dataset.suffix || '';
        if (reducedMotion || !target) { el.textContent = target + suffix; return; }
        if (el.dataset.animated === 'true') return;
        el.dataset.animated = 'true';
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / 650, 1);
          el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      function syncMarquees() { /* no-op */ }

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              sections.forEach((sec) => {
                const isActive = sec.id === activeId;
                const wasActive = sec.dataset.active === 'true';
                sec.dataset.active = isActive ? 'true' : 'false';
                if (isActive && !wasActive) {
                  sec.querySelectorAll('.count-up').forEach(animateCount);
                }
              });

              navLinks.forEach((link) => {
                const active = link.dataset.navLink === activeId;
                link.classList.toggle('text-primary', active);
                link.classList.toggle('text-on-surface-variant', !active);
                if (active) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
              });

              syncMarquees();
            }
          });
        }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
        sections.forEach((s) => observer.observe(s));
      }

      document.addEventListener('visibilitychange', syncMarquees);

      let scrollTicking = false;
      window.addEventListener('scroll', () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          const top = window.scrollY || document.documentElement.scrollTop;
          const max = document.documentElement.scrollHeight - window.innerHeight;
          if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, top / max)) : 0})`;
        });
      }, { passive: true });

      (function initProjectAutoScroll() {
        const viewport = document.getElementById('projects-marquee');
        const track = document.getElementById('projects-track');
        const section = document.getElementById('projects');
        const prev = document.getElementById('projects-prev');
        const next = document.getElementById('projects-next');
        if (!viewport || !track || !section) return;
        const originals = Array.from(track.children);
        prev?.addEventListener('click', () => viewport.scrollBy({ left: -300, behavior: reducedMotion ? 'auto' : 'smooth' }));
        next?.addEventListener('click', () => viewport.scrollBy({ left: 300, behavior: reducedMotion ? 'auto' : 'smooth' }));
        if (originals.length < 2 || reducedMotion) return;
        originals.forEach((card) => {
          const clone = card.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll('a,button,[tabindex]').forEach((el) => el.setAttribute('tabindex', '-1'));
          track.appendChild(clone);
        });
        let raf = 0, last = 0, paused = false, active = false;
        const speed = 18;
        function tick(now) {
          if (!last) last = now;
          const delta = Math.min((now - last) / 1000, .05);
          last = now;
          if (active && !paused && !document.hidden) {
            const loopWidth = track.scrollWidth / 2;
            if (loopWidth > 0) {
              viewport.scrollLeft += speed * delta;
              if (viewport.scrollLeft >= loopWidth) viewport.scrollLeft -= loopWidth;
            }
          }
          raf = requestAnimationFrame(tick);
        }
        function update() {
          const run = active && !paused && !document.hidden;
          if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
          else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
        }
        const observer = new IntersectionObserver((entries) => {
          active = entries.some((entry) => entry.isIntersecting);
          update();
        }, { threshold: .15 });
        observer.observe(section);
        const pause = () => { paused = true; update(); };
        const resume = () => { paused = false; update(); };
        viewport.addEventListener('mouseenter', pause);
        viewport.addEventListener('mouseleave', resume);
        viewport.addEventListener('focusin', pause);
        viewport.addEventListener('focusout', resume);
        viewport.addEventListener('touchstart', pause, { passive: true });
        viewport.addEventListener('touchend', resume, { passive: true });
        document.addEventListener('visibilitychange', update);
        update();
      })();

      (function initAchievementAutoScroll() {
        const viewport = document.getElementById('achievements-marquee');
        const track = document.getElementById('achievements-track');
        const section = document.getElementById('achievements');
        const prev = document.getElementById('achievements-prev');
        const next = document.getElementById('achievements-next');
        if (!viewport || !track || !section || reducedMotion) return;

        const originals = Array.from(track.children);
        originals.forEach((card) => {
          const clone = card.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          clone.querySelectorAll('a,button,[tabindex]').forEach((el) => el.setAttribute('tabindex', '-1'));
          track.appendChild(clone);
        });

        prev?.addEventListener('click', () => viewport.scrollBy({ left: -300, behavior: reducedMotion ? 'auto' : 'smooth' }));
        next?.addEventListener('click', () => viewport.scrollBy({ left: 300, behavior: reducedMotion ? 'auto' : 'smooth' }));

        let raf = 0, last = 0, paused = false, active = false;
        const speed = 22;
        function tick(now) {
          if (!last) last = now;
          const delta = Math.min((now - last) / 1000, .05);
          last = now;
          if (!paused && active && !document.hidden) {
            const loopWidth = track.scrollWidth / 2;
            if (loopWidth > 0) {
              viewport.scrollLeft += speed * delta;
              if (viewport.scrollLeft >= loopWidth) viewport.scrollLeft -= loopWidth;
            }
          }
          raf = requestAnimationFrame(tick);
        }
        function update() {
          const shouldRun = active && !paused && !document.hidden;
          if (shouldRun && !raf) { last = 0; raf = requestAnimationFrame(tick); }
          if (!shouldRun && raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
        }
        const observer = new IntersectionObserver((entries) => {
          active = entries.some((entry) => entry.isIntersecting);
          update();
        }, { threshold: .15 });
        observer.observe(section);
        viewport.addEventListener('mouseenter', () => { paused = true; update(); });
        viewport.addEventListener('mouseleave', () => { paused = false; update(); });
        viewport.addEventListener('focusin', () => { paused = true; update(); });
        viewport.addEventListener('focusout', () => { paused = false; update(); });
        document.addEventListener('visibilitychange', update);
        viewport.addEventListener('pointerdown', () => { paused = true; update(); }, { passive: true });
        viewport.addEventListener('pointerup', () => { paused = false; update(); }, { passive: true });
        update();
      })();

      const skillTabs = Array.from(document.querySelectorAll('.skill-tab'));
      const skillChips = document.querySelectorAll('.skill-chip');
      const skillsGrid = document.getElementById('skills-grid');

      function selectSkillTab(tab) {
        const filter = tab.dataset.skillFilter;
        skillsGrid?.setAttribute('aria-labelledby', tab.id);

        skillTabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', active ? 'true' : 'false');
          t.setAttribute('tabindex', active ? '0' : '-1');
          t.classList.toggle('bg-primary', active);
          t.classList.toggle('text-on-primary', active);
          t.classList.toggle('bg-surface-container-low', !active);
          t.classList.toggle('border', !active);
          t.classList.toggle('border-outline-variant', !active);
          t.classList.toggle('text-on-surface-variant', !active);
        });

        skillChips.forEach((chip) => {
          const show = filter === 'all' || chip.dataset.skillGroup === filter;
          chip.classList.toggle('hidden', !show);
        });
      }

      skillTabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectSkillTab(tab));
        tab.addEventListener('keydown', (e) => {
          let next = idx;
          if (e.key === 'ArrowRight') next = (idx + 1) % skillTabs.length;
          else if (e.key === 'ArrowLeft') next = (idx - 1 + skillTabs.length) % skillTabs.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = skillTabs.length - 1;
          else return;
          e.preventDefault();
          skillTabs[next].focus();
          selectSkillTab(skillTabs[next]);
        });
      });

      const menuOpen = document.getElementById('mobile-menu-open');
      const menuClose = document.getElementById('mobile-menu-close');
      const menuOverlay = document.getElementById('mobile-menu-overlay');
      let lastFocused = null;

      function openMenu() {
        lastFocused = document.activeElement;
        document.body.classList.add('overflow-hidden');
        menuOverlay?.classList.remove('hidden');
        menuOverlay?.classList.add('flex');
        menuOpen?.setAttribute('aria-expanded', 'true');
        menuClose?.focus();
      }
      function closeMenu() {
        document.body.classList.remove('overflow-hidden');
        menuOverlay?.classList.add('hidden');
        menuOverlay?.classList.remove('flex');
        menuOpen?.setAttribute('aria-expanded', 'false');
        lastFocused?.focus();
      }

      menuOpen?.addEventListener('click', openMenu);
      menuClose?.addEventListener('click', closeMenu);
      document.querySelectorAll('.mobile-nav-link').forEach((l) => l.addEventListener('click', closeMenu));
      document.addEventListener('keydown', (e) => {
        if (!menuOverlay || menuOverlay.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeMenu();
        if (e.key === 'Tab') {
          const focusables = menuOverlay.querySelectorAll('a, button');
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });

      const contactForm = document.getElementById('contact-form');
      const contactSuccess = document.getElementById('contact-success');
      const contactReset = document.getElementById('contact-reset');
      const submitBtn = document.getElementById('contact-submit');
      const submitLabel = document.getElementById('submit-label');
      const submitError = document.getElementById('form-submit-error');
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const msgInput = document.getElementById('contact-message');

      contactForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        submitError?.classList.add('hidden');

        const nameValid = nameInput && nameInput.value.trim().length >= 2;
        const emailValid = emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
        const subjectValid = subjectInput && subjectInput.value.trim().length > 0;
        const msgValid = msgInput && msgInput.value.trim().length >= 10;

        document.getElementById('error-name')?.classList.toggle('hidden', nameValid);
        document.getElementById('error-email')?.classList.toggle('hidden', emailValid);
        document.getElementById('error-subject')?.classList.toggle('hidden', subjectValid);
        document.getElementById('error-message')?.classList.toggle('hidden', msgValid);
        if (!nameValid || !emailValid || !subjectValid || !msgValid) return;

        const endpoint = contactForm.getAttribute('action') || '';
        if (!endpoint || endpoint.includes('___FORM_ENDPOINT___')) {
          if (submitError) {
            submitError.textContent = 'Form is not configured yet. Please email sana0630c@gmail.com directly.';
            submitError.classList.remove('hidden');
          }
          return;
        }

        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = 'Sending...';

        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { Accept: 'application/json' },
          });
          if (!res.ok) throw new Error('Request failed');

          contactForm.classList.add('hidden');
          contactSuccess?.classList.remove('hidden');
          contactSuccess?.classList.add('flex');
        } catch {
          if (submitError) {
            submitError.textContent = 'Could not send your message. Please try again or email sana0630c@gmail.com directly.';
            submitError.classList.remove('hidden');
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = 'Send message';
        }
      });

      contactReset?.addEventListener('click', () => {
        contactForm?.reset();
        contactForm?.classList.remove('hidden');
        contactSuccess?.classList.add('hidden');
        contactSuccess?.classList.remove('flex');
      });

      document.getElementById('back-to-top')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
}

export function initCursorInteractions(){
const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reduce  = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduce) return;

    const ring = document.querySelector('.cursor-ring');
    if (!ring) return;

    const LERP = 0.15;   // follow speed — lower = slower / more trail

    let mouseX = -100, mouseY = -100;
    let ringX  = -100, ringY  = -100;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) { visible = true; ring.style.opacity = '1'; }
    }, { passive: true });

    document.addEventListener('mouseleave', () => { visible = false; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { if (mouseX > -50) { visible = true; ring.style.opacity = '1'; } });

    const hoverSelector = 'a, button, [role="button"], input, textarea, select, summary, .skill-tab, .contact-link';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverSelector)) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverSelector) && !e.relatedTarget?.closest?.(hoverSelector)) {
        document.body.classList.remove('cursor-hover');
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
