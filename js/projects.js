/**
 * Project Filtering System: js/projects.js
 * Interactive filter tabs for categories (All, Web & Software, Database, AI & Systems, Hardware & Lab)
 * with animated card transitions and keyboard accessibility.
 */

(function () {
  function initProjectFilters() {
    const filterContainer = document.getElementById('projects-filter');
    if (!filterContainer) return;

    const filterButtons = filterContainer.querySelectorAll('.filter-btn');

    function applyFilter(selectedCategory) {
      const projectCards = document.querySelectorAll('.project-card');

      projectCards.forEach(function (card) {
        const cardCategory = card.getAttribute('data-category');
        const categoriesAttr = card.getAttribute('data-categories') || cardCategory || '';
        const categoriesList = categoriesAttr.split(',').map(function (c) { return c.trim(); });

        if (selectedCategory === 'All' || categoriesList.indexOf(selectedCategory) !== -1) {
          card.classList.remove('filter-hide');
          card.classList.add('filter-show');
        } else {
          card.classList.add('filter-hide');
          card.classList.remove('filter-show');
        }
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        // Toggle active button states
        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });

        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const filterCategory = btn.getAttribute('data-filter');
        applyFilter(filterCategory);
      });

      // Keyboard navigation support
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectFilters);
  } else {
    initProjectFilters();
  }
})();
