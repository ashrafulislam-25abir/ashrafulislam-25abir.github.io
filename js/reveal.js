/**
 * Scroll Reveal & Animated Counters: js/reveal.js
 * Reveals sections and cards smoothly on scroll,
 * and animates metric numbers up from 0 when the counters strip appears.
 */

(function () {
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * 1. Scroll Reveal Animations
   */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-fade');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(function (el) {
        el.classList.add('revealed');
      });
      return;
    }

    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /**
   * 2. Dynamic Counters Computation & Animation
   */
  function initCounters() {
    const countersContainer = document.getElementById('counters-container');
    const counterProjects = document.getElementById('counter-projects');
    const counterCerts = document.getElementById('counter-certs');
    const counterAchievements = document.getElementById('counter-achievements');
    const counterLeadership = document.getElementById('counter-leadership');

    // Compute exact counts from PORTFOLIO_DATA if available
    if (typeof PORTFOLIO_DATA !== 'undefined') {
      if (counterProjects && Array.isArray(PORTFOLIO_DATA.projects)) {
        counterProjects.setAttribute('data-target', PORTFOLIO_DATA.projects.length);
      }
      if (counterCerts && Array.isArray(PORTFOLIO_DATA.certifications)) {
        counterCerts.setAttribute('data-target', PORTFOLIO_DATA.certifications.length);
      }
      if (counterAchievements && Array.isArray(PORTFOLIO_DATA.achievements)) {
        counterAchievements.setAttribute('data-target', PORTFOLIO_DATA.achievements.length);
      }
      if (counterLeadership) {
        counterLeadership.setAttribute('data-target', '1');
      }
    }

    const counterElements = document.querySelectorAll('.counter-value');

    function runCounters() {
      counterElements.forEach(function (counter) {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        
        if (prefersReducedMotion) {
          counter.textContent = target;
          return;
        }

        const duration = 1400; // ms
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out quad
          const easeProgress = 1 - (1 - progress) * (1 - progress);
          const currentVal = Math.floor(easeProgress * target);

          counter.textContent = currentVal;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target;
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }

    if (countersContainer) {
      if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        runCounters();
      } else {
        let hasAnimated = false;
        const counterObserver = new IntersectionObserver(function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !hasAnimated) {
              hasAnimated = true;
              runCounters();
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.3 });

        counterObserver.observe(countersContainer);
      }
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initScrollReveal();
      initCounters();
    });
  } else {
    initScrollReveal();
    initCounters();
  }

  // Expose function so render.js can re-observe newly created dynamic elements
  window.refreshScrollReveal = initScrollReveal;
})();
