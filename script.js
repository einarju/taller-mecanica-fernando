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

  /* ---- Language switcher ----------------------------------- */
  const translations = {
    ca: {
      nav_about: "Nosaltres",
      nav_services: "Serveis",
      nav_process: "Com Treballem",
      nav_why: "Per Què Fernando",
      nav_contact: "Contacte",
      nav_cta: "Demanar Cita",

      hero_title: "El Teu Taller de Confiança des de 2009",
      hero_sub: "Mecànica, diagnosi, ITV i molt més al cor de Granollers",
      hero_cta1: "Demanar Cita",
      hero_cta2: "Veure Serveis",

      about_label: "Qui Som",
      about_title: "Taller Mecànic Fernando",
      about_p1: "Des de 2009 servim els conductors de Granollers i el Vallès Oriental amb honradesa, professionalitat i preus justos.",
      about_p2: "Som especialistes en diagnosi electrònica, mecànica general, frens, suspensió i tot el que el teu vehicle necessita.",

      services_label: "El Que Fem",
      services_title: "Els Nostres Serveis",
      svc_1: "Mecànica General",
      svc_1_desc: "Manteniment i reparació de tot tipus de vehicles.",
      svc_2: "Diagnosi Electrònica",
      svc_2_desc: "Equip de diagnosi d'última generació.",
      svc_3: "Frens i Suspensió",
      svc_3_desc: "Revisió i substitució de frens, amortidors i direcció.",
      svc_4: "Aire Condicionat",
      svc_4_desc: "Càrrega, revisió i reparació del circuit de climatització.",
      svc_5: "Revisió Pre-ITV",
      svc_5_desc: "T'assessorem i posem el cotxe a punt per passar la ITV.",
      svc_6: "Acompanyament ITV",
      svc_6_desc: "T'acompanyem a la ITV i gestionem tot el tràmit.",
      svc_7: "Canvi d'Oli",
      svc_7_desc: "Canvi d'oli i filtres amb materials de primera qualitat.",
      svc_8: "Electricitat del Vehicle",
      svc_8_desc: "Reparació de sistemes elèctrics i electrònics.",

      process_label: "Com Ho Fem",
      process_title: "El Nostre Procés",
      step_1: "Truca'ns",
      step_1_desc: "Explica'ns el problema i concertem una visita.",
      step_2: "Portes el Cotxe",
      step_2_desc: "Fem una revisió i diagnosi gratuïta.",
      step_3: "Recollida i Pressupost",
      step_3_desc: "T'expliquem la feina i el pressupost sense compromís.",

      why_label: "Per Què Nosaltres",
      why_title: "Per Què Taller Fernando",
      why_1: "Experiència des de 2009",
      why_1_desc: "Més de 15 anys servint la comunitat de Granollers.",
      why_2: "Pressupost sense Compromís",
      why_2_desc: "Revisem i pressupostem sense que hagis de pagar res.",
      why_3: "Diagnosi Digital",
      why_3_desc: "Tecnologia moderna per trobar qualsevol avaria.",
      why_4: "Tracte Proper",
      why_4_desc: "Som del barri i ho tractem tot amb confiança i honestedat.",

      contact_label: "On Som",
      contact_title: "Horari i Contacte",
      address_label: "Adreça",
      phone_label: "Telèfon",
      footer_desc: "El teu taller de confiança a Granollers des de 2009.",
      footer_rights: "Tots els drets reservats.",
    },
    es: {
      nav_about: "Nosotros",
      nav_services: "Servicios",
      nav_process: "Cómo Trabajamos",
      nav_why: "Por Qué Fernando",
      nav_contact: "Contacto",
      nav_cta: "Pedir Cita",

      hero_title: "Tu Taller de Confianza desde 2009",
      hero_sub: "Mecánica, diagnosis, ITV y mucho más en el corazón de Granollers",
      hero_cta1: "Pedir Cita",
      hero_cta2: "Ver Servicios",

      about_label: "Quiénes Somos",
      about_title: "Taller Mecànic Fernando",
      about_p1: "Desde 2009 servimos a los conductores de Granollers y el Vallès Oriental con honradez, profesionalidad y precios justos.",
      about_p2: "Somos especialistas en diagnosis electrónica, mecánica general, frenos, suspensión y todo lo que tu vehículo necesita.",

      services_label: "Lo Que Hacemos",
      services_title: "Nuestros Servicios",
      svc_1: "Mecánica General",
      svc_1_desc: "Mantenimiento y reparación de todo tipo de vehículos.",
      svc_2: "Diagnosis Electrónica",
      svc_2_desc: "Equipo de diagnosis de última generación.",
      svc_3: "Frenos y Suspensión",
      svc_3_desc: "Revisión y sustitución de frenos, amortiguadores y dirección.",
      svc_4: "Aire Acondicionado",
      svc_4_desc: "Carga, revisión y reparación del circuito de climatización.",
      svc_5: "Revisión Pre-ITV",
      svc_5_desc: "Te asesoramos y ponemos el coche a punto para pasar la ITV.",
      svc_6: "Acompañamiento ITV",
      svc_6_desc: "Te acompañamos a la ITV y gestionamos todo el trámite.",
      svc_7: "Cambio de Aceite",
      svc_7_desc: "Cambio de aceite y filtros con materiales de primera calidad.",
      svc_8: "Electricidad del Vehículo",
      svc_8_desc: "Reparación de sistemas eléctricos y electrónicos.",

      process_label: "Cómo Lo Hacemos",
      process_title: "Nuestro Proceso",
      step_1: "Llámanos",
      step_1_desc: "Cuéntanos el problema y concertamos una visita.",
      step_2: "Traes el Coche",
      step_2_desc: "Hacemos una revisión y diagnóstico gratuito.",
      step_3: "Recogida y Presupuesto",
      step_3_desc: "Te explicamos el trabajo y el presupuesto sin compromiso.",

      why_label: "Por Qué Nosotros",
      why_title: "Por Qué Taller Fernando",
      why_1: "Experiencia desde 2009",
      why_1_desc: "Más de 15 años sirviendo a la comunidad de Granollers.",
      why_2: "Presupuesto sin Compromiso",
      why_2_desc: "Revisamos y presupuestamos sin que tengas que pagar nada.",
      why_3: "Diagnosis Digital",
      why_3_desc: "Tecnología moderna para encontrar cualquier avería.",
      why_4: "Trato Cercano",
      why_4_desc: "Somos del barrio y lo tratamos todo con confianza y honestidad.",

      contact_label: "Dónde Estamos",
      contact_title: "Horario y Contacto",
      address_label: "Dirección",
      phone_label: "Teléfono",
      footer_desc: "Tu taller de confianza en Granollers desde 2009.",
      footer_rights: "Todos los derechos reservados.",
    }
  };

  let currentLang = localStorage.getItem('lang') || 'ca';

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.textContent = translations[lang][key];
      }
    });
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { applyLang(btn.dataset.lang); });
  });

  applyLang(currentLang);

})();
