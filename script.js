/* Scroll reveal + small utilities. No dependencies. */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  /* The hidden state only exists while this class is present, so if the script
     fails or JS is off, the page renders fully. */
  function showAll() {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  root.classList.add('js');

  /* ---------- year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- reveal on scroll ---------- */
  if (reduceMotion || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = Array.prototype.slice.call(
            el.parentElement ? el.parentElement.children : []
          );
          var index = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = Math.min(index * 70, 280) + 'ms';
          el.classList.add('is-in');
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.15 }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- active section in nav ---------- */
  var sections = Array.prototype.slice.call(
    document.querySelectorAll('main section[id]')
  );
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav a[href^="#"]')
  );
  var cta = document.querySelector('.nav-cta');

  if (!reduceMotion && 'IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            if (link === cta) return;
            var isActive = link.getAttribute('href') === '#' + entry.target.id;
            link.style.color = isActive ? 'var(--ink)' : '';
          });
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
