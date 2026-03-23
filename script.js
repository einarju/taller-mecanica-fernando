/* ============================================================
   TALLER MECÀNIC FERNANDO — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ---- DOM refs ------------------------------------------- */
  const navbar     = document.getElementById('navbar');
  const burger     = document.getElementById('burger');
  const navPanel   = document.getElementById('navPanel');
  const navOverlay = document.getElementById('navOverlay');
  const panelClose = document.getElementById('panelClose');
  const panelLinks = document.querySelectorAll('.panel-link');

  /* ---- Navbar scroll state --------------------------------- */
  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ---- Mobile menu ----------------------------------------- */
  function openMenu() {
    navPanel.classList.add('open');
    navOverlay.classList.add('active');
    burger.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    navPanel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navPanel.classList.remove('open');
    navOverlay.classList.remove('active');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    navPanel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (navPanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  panelClose.addEventListener('click', closeMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close menu when any panel link is clicked
  panelLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navPanel.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ---- Scroll-reveal (simple Intersection Observer) -------- */
  const revealEls = document.querySelectorAll(
    '.service-card, .reason-card, .step, .visual-card, .stat, .contact-block'
  );

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) {
    el.classList.add('reveal-hidden');
    revealObserver.observe(el);
  });

  /* Inject reveal CSS dynamically so it's JS-controlled */
  const style = document.createElement('style');
  style.textContent = `
    .reveal-hidden {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .reveal-hidden.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  /* ---- Smooth scroll for hero scroll indicator -------------- */
  const heroScroll = document.querySelector('.hero-scroll');
  if (heroScroll) {
    heroScroll.addEventListener('click', function () {
      const next = document.getElementById('nosotros');
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---- Active nav link highlighting ------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        desktopLinks.forEach(function (link) {
          link.classList.toggle('active-link', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(function (sec) { sectionObserver.observe(sec); });

  /* Inject active-link style */
  const activeStyle = document.createElement('style');
  activeStyle.textContent = `
    .nav-links a.active-link { color: var(--orange) !important; }
  `;
  document.head.appendChild(activeStyle);

})();
