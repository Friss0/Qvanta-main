/* Calamed — main.js
   Scroll reveal + stats counter
   Respects prefers-reduced-motion (Vercel guideline)
*/

(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Scroll Reveal ──────────────────────────────────── */
  function initReveal() {
    if (prefersReduced) {
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    /* Auto-assign reveal class to key element groups */
    var selectors = [
      '.section-header',
      '.card',
      '.feature-card',
      '.app-card',
      '.product-card',
      '.param-item',
      '.benefit-item',
      '.stat-cell',
      '.hero-stat-card',
      '.two-col > *',
      '.grid-3 > *',
      '.grid-4 > *',
      '.highlight-box',
      '.cta-section h2',
      '.cta-section p',
      '.cta-btns'
    ];

    document.querySelectorAll(selectors.join(',')).forEach(function (el, i) {
      el.classList.add('reveal');
      /* Stagger siblings inside grids */
      var parent = el.parentElement;
      if (parent) {
        var siblings = Array.from(parent.children);
        var idx = siblings.indexOf(el);
        if (idx > 0 && idx <= 4) {
          el.classList.add('reveal-delay-' + idx);
        }
      }
      observer.observe(el);
    });
  }

  /* ── Stats Counter (home page .stat-number elements) ── */
  function animateCounter(el) {
    var raw   = el.textContent.trim();
    var prefix = raw.startsWith('+') ? '+' : '';
    var suffix = raw.endsWith('s') ? 's' : '';
    var num    = parseInt(raw.replace(/[^0-9]/g, ''), 10);
    if (isNaN(num)) return;

    var duration = 1200;
    var start    = performance.now();

    function step(now) {
      var elapsed  = now - start;
      var progress = Math.min(elapsed / duration, 1);
      /* Ease-out cubic */
      var eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.round(eased * num) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    if (prefersReduced) return;

    var counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  /* ── Navbar shadow on scroll ────────────────────────── */
  function initNavbar() {
    var nav = document.querySelector('.navbar');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 8) {
        nav.style.boxShadow = '0 2px 20px rgba(5,20,50,0.12)';
        nav.style.backgroundColor = 'rgba(255,255,255,0.95)';
      } else {
        nav.style.boxShadow = '';
        nav.style.backgroundColor = '';
      }
    }, { passive: true });
  }

  /* ── Init ───────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initReveal();
      initCounters();
      initNavbar();
    });
  } else {
    initReveal();
    initCounters();
    initNavbar();
  }

}());
