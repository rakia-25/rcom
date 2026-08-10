(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopNavQuery = window.matchMedia('(min-width: 1024px)');

  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: prefersReducedMotion ? 0 : 800,
      once: true,
      offset: 50,
      disable: prefersReducedMotion
    });
  }

  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconPath = document.querySelector('#menu-icon path');
  const header = document.querySelector('header');
  const ICON_CLOSED = 'M4 6h16M4 12h16M4 18h16';
  const ICON_OPEN = 'M6 18L18 6M6 6l12 12';

  const syncHeaderHeight = () => {
    if (!header) return;
    const height = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--header-height', height + 'px');
  };

  const closeMobileMenu = () => {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (menuIconPath) menuIconPath.setAttribute('d', ICON_CLOSED);
    document.body.classList.remove('overflow-hidden');
  };

  const openMobileMenu = () => {
    if (!menuBtn || !mobileMenu) return;
    syncHeaderHeight();
    mobileMenu.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    if (menuIconPath) menuIconPath.setAttribute('d', ICON_OPEN);
    document.body.classList.add('overflow-hidden');
  };

  syncHeaderHeight();
  window.addEventListener('resize', () => {
    syncHeaderHeight();
    if (desktopNavQuery.matches) closeMobileMenu();
  });

  if (typeof desktopNavQuery.addEventListener === 'function') {
    desktopNavQuery.addEventListener('change', (event) => {
      if (event.matches) closeMobileMenu();
    });
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) openMobileMenu();
      else closeMobileMenu();
    });

    document.addEventListener('click', (e) => {
      if (
        !mobileMenu.contains(e.target) &&
        !menuBtn.contains(e.target) &&
        !mobileMenu.classList.contains('hidden')
      ) {
        closeMobileMenu();
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
      closeMobileMenu();
    });
  });

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) return;
    scrollTimeout = setTimeout(() => {
      if (header) {
        header.classList.toggle('shadow-lg', window.scrollY > 50);
      }
      scrollTimeout = null;
    }, 100);
  }, { passive: true });

  const Lightbox = (() => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeBtn = document.getElementById('lightbox-close');
    let lastFocus = null;

    const close = () => {
      if (!lightbox) return;
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };

    const open = (imageSrc, altText) => {
      if (!lightbox || !lightboxImage) return;
      lastFocus = document.activeElement;
      lightboxImage.src = imageSrc;
      lightboxImage.alt = altText || 'Image agrandie';
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    if (lightbox) {
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.setAttribute('aria-label', 'Aperçu de la réalisation');

      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }

    document.querySelectorAll('[data-lightbox-src]').forEach((item) => {
      const openFromItem = () => {
        open(item.getAttribute('data-lightbox-src'), item.querySelector('img')?.alt);
      };

      item.addEventListener('click', openFromItem);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFromItem();
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox?.classList.contains('active')) {
        close();
      }
    });

    return { open, close };
  })();

  window.openLightbox = Lightbox.open;
  window.closeLightbox = Lightbox.close;
})();
