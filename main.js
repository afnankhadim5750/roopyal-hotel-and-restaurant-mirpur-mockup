// Roopyal Hotel & Restaurant — interactions
// Mobile menu (instant toggle, no transition), scroll-spy, accordion,
// lightbox, reveal-on-scroll with safety net.
(function () {
  document.documentElement.classList.add('js');

  // ---- mobile menu ----
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () {
      setMenu(menu.hidden);
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) setMenu(false);
    });
  }

  // ---- scroll-spy for desktop nav ----
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.desktop-nav a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // ---- FAQ accordion ----
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.acc-btn').forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.style.maxHeight = null;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // ---- lightbox ----
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCap = document.getElementById('lightbox-cap');
  var closeBtn = document.querySelector('.lightbox-close');
  var lastFocus = null;
  function openLightbox(tile) {
    lastFocus = document.activeElement;
    lbImg.src = tile.getAttribute('data-full');
    lbImg.alt = tile.getAttribute('data-alt') || '';
    lbCap.textContent = tile.querySelector('span') ? tile.querySelector('span').textContent : '';
    lightbox.hidden = false;
    closeBtn.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.gallery-tile').forEach(function (tile) {
    tile.addEventListener('click', function () { openLightbox(tile); });
  });
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });

  // ---- reveal on scroll (scoped to html.js so content is visible without JS) ----
  var revealEls = document.querySelectorAll(
    '.heritage, .dishes, .dining, .party, .why, .stay, .gallery, .goodtoknow, .faq, .findus, .final-cta'
  );
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          ro.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
  // Safety net: never leave a section hidden (e.g. frozen virtual-time screenshots)
  setTimeout(function () {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    document.documentElement.classList.add('reveal-done');
  }, 800);
})();
