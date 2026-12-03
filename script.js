(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Lap timer ---------- */
  var timerEl = document.getElementById('lap-time');

  function pad(n, len) {
    var s = String(n);
    while (s.length < len) s = '0' + s;
    return s;
  }

  function format(ms) {
    var minutes = Math.floor(ms / 60000);
    var seconds = Math.floor((ms % 60000) / 1000);
    var millis = Math.floor(ms % 1000);
    return pad(minutes, 2) + ':' + pad(seconds, 2) + '.' + pad(millis, 3);
  }

  if (timerEl && !reduceMotion) {
    var elapsed = 0;
    var last = null;
    var rafId = null;

    var tick = function (now) {
      if (last !== null) elapsed += now - last;
      last = now;
      timerEl.textContent = format(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    var start = function () {
      if (rafId === null) {
        last = null;
        rafId = requestAnimationFrame(tick);
      }
    };

    var stop = function () {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    start();

    // Pause while the tab is hidden
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
  }

  /* ---------- Smooth-scroll nav (fallback) + active highlight ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));

  // CSS scroll-behavior handles smoothness; this covers browsers without it.
  var cssSmooth = window.CSS && CSS.supports && CSS.supports('scroll-behavior', 'smooth');
  if (!cssSmooth && !reduceMotion) {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        history.pushState(null, '', a.getAttribute('href'));
      });
    });
  }

  function setActive(id) {
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window) {
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
    setActive('home');
  }
})();
