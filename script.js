(() => {
  'use strict';

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    setupMobileNav();
    setupSmoothScroll();
    setupActiveNavHighlight();
    setupReducedMotionClass();
  }

  function setupMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      nav.classList.toggle('nav-open', open);
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    const desktop = window.matchMedia('(min-width: 769px)');
    const handleBreakpoint = (event) => {
      if (event.matches) setOpen(false);
    };
    if (desktop.addEventListener) {
      desktop.addEventListener('change', handleBreakpoint);
    } else if (desktop.addListener) {
      desktop.addListener(handleBreakpoint);
    }
  }

  function setupSmoothScroll() {
    const reduceMotion = window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') {
          event.preventDefault();
          return;
        }
        if (link.classList.contains('skip-link')) return;

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();
        const header = document.querySelector('.main-header');
        const headerHeight = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({
          top,
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      });
    });
  }

  function setupActiveNavHighlight() {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
    if (!sections.length || !navLinks.length) return;

    const update = () => {
      const header = document.querySelector('.main-header');
      const headerHeight = header ? header.offsetHeight : 0;
      const scrollPosition = window.pageYOffset + headerHeight + 24;
      const atBottom = window.innerHeight + window.pageYOffset
        >= document.documentElement.scrollHeight - 2;

      let current = sections[0];
      if (atBottom) {
        current = sections[sections.length - 1];
      } else {
        sections.forEach((section) => {
          if (section.offsetTop <= scrollPosition) current = section;
        });
      }

      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${current.id}`;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }



  function setupReducedMotionClass() {
    if (!window.matchMedia) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      document.documentElement.classList.toggle('reduced-motion', query.matches);
    };
    update();
    if (query.addEventListener) {
      query.addEventListener('change', update);
    } else if (query.addListener) {
      query.addListener(update);
    }
  }
})();
