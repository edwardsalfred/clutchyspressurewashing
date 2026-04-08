/* ============================================================
   CLUTCHY'S PRESSURE WASHING — animations.js
   GSAP + ScrollTrigger setup
   All animations respect prefers-reduced-motion
   ============================================================ */

(function () {
  'use strict';

  // Wait for GSAP to be available
  function waitForGSAP(cb) {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      cb();
    } else {
      setTimeout(() => waitForGSAP(cb), 50);
    }
  }

  function initAnimations() {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Make all animated elements visible immediately
      document.querySelectorAll(
        '.anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-fade-in, .anim-scale-in'
      ).forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      document.querySelectorAll('.anim-stagger > *').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ── SHARED TRIGGER DEFAULTS ──────────────────────────── */
    const triggerDefaults = {
      start: 'top 88%',
      toggleActions: 'play none none none',
    };

    const tweenDefaults = {
      duration: 0.75,
      ease: 'power3.out',
    };

    /* ── FADE UP ──────────────────────────────────────────── */
    gsap.utils.toArray('.anim-fade-up').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          ...tweenDefaults,
          scrollTrigger: { trigger: el, ...triggerDefaults },
        }
      );
    });

    /* ── FADE LEFT (spray in from left) ──────────────────── */
    gsap.utils.toArray('.anim-fade-left').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, ...triggerDefaults },
        }
      );
    });

    /* ── FADE RIGHT ───────────────────────────────────────── */
    gsap.utils.toArray('.anim-fade-right').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, ...triggerDefaults },
        }
      );
    });

    /* ── FADE IN ──────────────────────────────────────────── */
    gsap.utils.toArray('.anim-fade-in').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, ...triggerDefaults },
        }
      );
    });

    /* ── SCALE IN ─────────────────────────────────────────── */
    gsap.utils.toArray('.anim-scale-in').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1, scale: 1,
          duration: 0.7,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, ...triggerDefaults },
        }
      );
    });

    /* ── STAGGER CHILDREN ────────────────────────────────── */
    gsap.utils.toArray('.anim-stagger').forEach(container => {
      const children = gsap.utils.toArray(container.children);
      gsap.fromTo(children,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    /* ── HERO PARALLAX ────────────────────────────────────── */
    const heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    /* ── HERO CONTENT PARALLAX ────────────────────────────── */
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) {
      gsap.to(heroContent, {
        yPercent: 20,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });
    }

    /* ── SECTION TITLE REVEAL ─────────────────────────────── */
    gsap.utils.toArray('.section__title').forEach(title => {
      gsap.fromTo(title,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    /* ── PAGE HERO TITLE ─────────────────────────────────── */
    const pageHeroTitle = document.querySelector('.page-hero__title');
    if (pageHeroTitle) {
      gsap.fromTo(pageHeroTitle,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.2 }
      );
    }

    /* ── SERVICE CARDS HOVER GLOW ─────────────────────────── */
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { duration: 0.3, ease: 'power2.out' });
      });
    });

    /* ── STAT STRIP NUMBERS ───────────────────────────────── */
    const statStrip = document.querySelector('.stat-strip');
    if (statStrip) {
      ScrollTrigger.create({
        trigger: statStrip,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          // Count-up handled by main.js IntersectionObserver
        },
      });
    }

    /* ── FOOTER REVEAL ────────────────────────────────────── */
    const footer = document.querySelector('.footer');
    if (footer) {
      gsap.fromTo(footer,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    /* ── REFRESH on load (for any dynamic content) ────────── */
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  // Load GSAP + ScrollTrigger from CDN, then init
  document.addEventListener('DOMContentLoaded', () => {
    // GSAP is loaded via <script> in HTML — wait for it
    waitForGSAP(initAnimations);
  });

})();
