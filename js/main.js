/**
 * Application Entry Point: js/main.js
 * Coordinates lifecycle events, back-to-top floating button,
 * dynamic copyright year, and fallback handlers.
 */

(function () {
  'use strict';

  /**
   * Set current year dynamically in footer
   */
  function initCopyrightYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }
  }

  /**
   * Back-to-Top Floating Button Behavior
   */
  function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * Smooth link scrolling for internal hash links with offset adjustment
   */
  function initSmoothAnchorScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
          e.preventDefault();
          const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10) || 72;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - (navHeight + 10);

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Set URL hash without jumping
          if (history.pushState) {
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  /**
   * Verify avatar fallback state
   */
  function initImageFallbacks() {
    const profileImg = document.getElementById('hero-profile-img');
    const fallbackAvatar = document.getElementById('hero-fallback-avatar');

    if (profileImg && fallbackAvatar) {
      // Check if image completed loading or failed
      if (profileImg.naturalWidth === 0 && profileImg.complete) {
        profileImg.style.display = 'none';
        fallbackAvatar.style.display = 'flex';
      }
    }
  }

  /**
   * Master Bootstrapper
   */
  function initApp() {
    initCopyrightYear();
    initBackToTop();
    initSmoothAnchorScroll();
    initImageFallbacks();
    console.log('Md. Ashraful Islam - Portfolio initialized successfully.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
