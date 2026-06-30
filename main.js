/* ============================================================
   OHARA DENTAL STUDIO — main.js
   وظائف خفيفة: قائمة الموبايل، سكرول سلس، scroll reveal،
   واتساب، حالة الناف بار، عداد أرقام متحرك (شريط الثقة)
   ============================================================ */
(() => {
  'use strict';

  /* ---------- 1) Navbar state on scroll ---------- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const toggleNavbar = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    };
    toggleNavbar();
    window.addEventListener('scroll', toggleNavbar, { passive: true });
  }

  /* ---------- 2) Mobile menu toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- 3) Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- 4) Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const groups = new Map();
      revealEls.forEach((el) => {
        const group = el.closest('[data-reveal-group]');
        if (group) {
          const list = groups.get(group) || [];
          list.push(el);
          groups.set(group, list);
        }
      });
      groups.forEach((els) => {
        els.forEach((el, i) => el.style.setProperty('--i', i));
      });

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------- 5) WhatsApp redirect via data-whatsapp ---------- */
  const WHATSAPP_NUMBER = '201000000000'; // رقم العيادة (بدون +)
  const buildWhatsappLink = (msg) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg || 'مرحبًا، أرغب في حجز استشارة في عيادة أوهارا.')}`;

  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    const customMsg = el.getAttribute('data-whatsapp');
    if (el.tagName === 'A') {
      el.setAttribute('href', buildWhatsappLink(customMsg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    } else {
      el.addEventListener('click', () => {
        window.open(buildWhatsappLink(customMsg), '_blank', 'noopener');
      });
    }
  });

  /* ---------- 6) Animated counters (trust band / dashboard) ---------- */
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-counter'));
      const decimals = el.getAttribute('data-decimals') ? Number(el.getAttribute('data-decimals')) : 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const value = target * eased;
        el.textContent = value.toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals) + suffix;
      };
      requestAnimationFrame(tick);
    };

    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterIO.observe(el));
  }
})();
