/* ============================================================
   CLUTCHY'S PRESSURE WASHING — main.js
   Navigation, Mobile Menu, Before/After Slider, Forms
   ============================================================ */

(function () {
  'use strict';

  /* ── SCROLL PROGRESS BAR ────────────────────────────────── */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.prepend(bar);

    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${scrolled / total})`;
    }, { passive: true });
  }

  /* ── NAVIGATION ─────────────────────────────────────────── */
  function initNav() {
    const nav = document.querySelector('.nav');
    const hamburger = document.querySelector('.nav__hamburger');
    const mobileMenu = document.querySelector('.nav__mobile');

    if (!nav) return;

    // Scroll-based class
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // Hamburger toggle
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });

      // Close on link click
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          hamburger.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });

      // Close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
          mobileMenu.classList.remove('open');
          hamburger.classList.remove('open');
          document.body.style.overflow = '';
          hamburger.focus();
        }
      });
    }

    // Active nav link based on current page
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === current || (current === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ── BEFORE/AFTER SLIDER ─────────────────────────────────── */
  function initBASliders() {
    document.querySelectorAll('.ba-slider').forEach(slider => {
      const after = slider.querySelector('.ba-slider__after');
      const divider = slider.querySelector('.ba-slider__divider');
      const handle = slider.querySelector('.ba-slider__handle');
      if (!after || !divider) return;

      let dragging = false;
      let startX = 0;
      let currentPercent = 50;

      function setPosition(percent) {
        currentPercent = Math.max(5, Math.min(95, percent));
        after.style.clipPath = `inset(0 ${100 - currentPercent}% 0 0)`;
        if (divider) divider.style.left = `${currentPercent}%`;
        if (handle) handle.style.left = `${currentPercent}%`;
      }

      function getPercent(e) {
        const rect = slider.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        return ((clientX - rect.left) / rect.width) * 100;
      }

      slider.addEventListener('mousedown', (e) => { dragging = true; setPosition(getPercent(e)); });
      slider.addEventListener('touchstart', (e) => { dragging = true; setPosition(getPercent(e)); }, { passive: true });

      window.addEventListener('mousemove', (e) => { if (dragging) setPosition(getPercent(e)); });
      window.addEventListener('touchmove', (e) => { if (dragging) setPosition(getPercent(e)); }, { passive: true });

      window.addEventListener('mouseup', () => { dragging = false; });
      window.addEventListener('touchend', () => { dragging = false; });

      // Keyboard accessibility
      slider.setAttribute('tabindex', '0');
      slider.setAttribute('role', 'slider');
      slider.setAttribute('aria-valuenow', '50');
      slider.setAttribute('aria-valuemin', '0');
      slider.setAttribute('aria-valuemax', '100');
      slider.addEventListener('keydown', (e) => {
        let step = 5;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
          setPosition(currentPercent - step);
          slider.setAttribute('aria-valuenow', Math.round(currentPercent));
          e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
          setPosition(currentPercent + step);
          slider.setAttribute('aria-valuenow', Math.round(currentPercent));
          e.preventDefault();
        }
      });

      setPosition(50); // init
    });
  }

  /* ── COUNT-UP ANIMATION ──────────────────────────────────── */
  function initCountUp() {
    const counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1800;
        const start = performance.now();

        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  /* ── GALLERY FILTER ──────────────────────────────────────── */
  function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.gallery-filter__btn');
    const cards = document.querySelectorAll('.gallery-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        cards.forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.style.display = show ? '' : 'none';
          if (show) card.classList.add('anim-fade-up');
        });
      });
    });
  }

  /* ── QUOTE FORM ──────────────────────────────────────────── */
  function initForms() {
    document.querySelectorAll('.js-quote-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        // Simulate submit (replace with real endpoint: Formspree, Netlify, etc.)
        setTimeout(() => {
          btn.textContent = '✓ Quote Request Sent!';
          btn.style.background = 'linear-gradient(135deg, #00AA55, #008844)';

          // Show success message
          const msg = form.querySelector('.form-success') || (() => {
            const el = document.createElement('p');
            el.className = 'form-success';
            el.style.cssText = 'color: #00CC66; font-size: 0.85rem; margin-top: 0.75rem; text-align: center;';
            form.appendChild(el);
            return el;
          })();
          msg.textContent = "We'll call you back within 2 hours. Thanks!";

          // Re-enable after 5s
          setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.style.background = '';
            msg.textContent = '';
            form.reset();
          }, 5000);
        }, 1000);
      });
    });
  }

  /* ── HERO CLASS ──────────────────────────────────────────── */
  function initHero() {
    const hero = document.querySelector('.hero');
    if (hero) hero.classList.add('hero-enter');
  }

  /* ── INIT ────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initNav();
    initBASliders();
    initCountUp();
    initGalleryFilter();
    initForms();
    initHero();
  });

})();
