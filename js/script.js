 // ============================================
    // SCROLL ANIMATIONS (AOS - Animate On Scroll)
    // ============================================
    // Initialize AOS library for scroll-triggered animations
    AOS.init({
      duration: 800,      // Animation duration in milliseconds
      once: true,         // Animation triggers only once per element
      offset: 50          // Trigger animation 50px before element enters viewport
    });

    // ============================================
    // DOM ELEMENTS CACHING
    // ============================================
    // Cache frequently used DOM elements to avoid multiple queries
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const header = document.querySelector('header');
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    // ============================================
    // MOBILE MENU FUNCTIONALITY
    // ============================================
    // Toggle mobile menu visibility with animation and accessibility updates
    if (menuBtn && mobileMenu) {
      // Helper function to toggle menu state
      const toggleMenu = (show) => {
        if (show) {
          mobileMenu.classList.remove('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
          if (menuIcon) menuIcon.style.transform = 'rotate(90deg)';
        } else {
          mobileMenu.classList.add('hidden');
          menuBtn.setAttribute('aria-expanded', 'false');
          if (menuIcon) menuIcon.style.transform = 'rotate(0deg)';
        }
      };

      // Toggle menu on button click
      menuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        toggleMenu(isHidden);
      });
      
      // Close menu when clicking outside (prevent event bubbling from menu items)
      document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target) && !mobileMenu.classList.contains('hidden')) {
          toggleMenu(false);
        }
      });
    }

    // ============================================
    // SMOOTH SCROLL NAVIGATION
    // ============================================
    // Handle smooth scrolling for anchor links and auto-close mobile menu
    anchorLinks.forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
          // Smooth scroll to target section
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Auto-close mobile menu after navigation
          if (menuBtn && mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            menuBtn.setAttribute('aria-expanded', 'false');
            if (menuIcon) menuIcon.style.transform = 'rotate(0deg)';
          }
        }
      });
    });

    // ============================================
    // NAVBAR SCROLL EFFECT (Throttled)
    // ============================================
    // Add shadow to header when page is scrolled down (performance optimized with throttle)
    let scrollTimeout;
    const throttleScroll = () => {
      if (scrollTimeout) return;
      scrollTimeout = setTimeout(() => {
        if (header) {
          if (window.scrollY > 50) {
            header.classList.add('shadow-lg');
          } else {
            header.classList.remove('shadow-lg');
          }
        }
        scrollTimeout = null;
      }, 100);
    };
    window.addEventListener('scroll', throttleScroll);

    // ============================================
    // LIGHTBOX MODULE (Gallery)
    // ============================================
    // Encapsulated lightbox module using IIFE pattern
    const Lightbox = (() => {
      const lightbox = document.getElementById('lightbox');
      const lightboxImage = document.getElementById('lightbox-image');

      return {
        // Open lightbox with image
        open: (imageSrc) => {
          if (lightbox && lightboxImage) {
            lightboxImage.src = imageSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';  // Prevent body scrolling
          }
        },
        // Close lightbox
        close: () => {
          if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';   // Restore body scrolling
          }
        }
      };
    })();

    // Expose lightbox functions globally for inline onclick handlers in HTML
    window.openLightbox = Lightbox.open;
    window.closeLightbox = Lightbox.close;
    
    // Close lightbox when pressing Escape key
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape') {
        Lightbox.close();
      }
    });