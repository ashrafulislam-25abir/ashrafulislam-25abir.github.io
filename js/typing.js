/**
 * Typewriter Headline Effect: js/typing.js
 * Cycles smoothly through defined roles with natural typing, pausing, and deleting cadence.
 */

(function () {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  // Retrieve roles from data.js or fallback array
  const roles = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.personalInfo && PORTFOLIO_DATA.personalInfo.typingRoles) 
    ? PORTFOLIO_DATA.personalInfo.typingRoles 
    : [
      "Aspiring Software Engineer",
      "AI & ML Enthusiast",
      "Research Enthusiast",
      "CEO at StratifyX Global"
    ];

  // If user prefers reduced motion, show first role statically
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    typingElement.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 75;
  const deleteSpeed = 35;
  const holdAfterType = 1800;
  const holdAfterDelete = 400;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      // Deleting characters
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, holdAfterDelete);
        return;
      }
      setTimeout(typeEffect, deleteSpeed);
    } else {
      // Typing characters
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, holdAfterType);
        return;
      }
      setTimeout(typeEffect, typeSpeed);
    }
  }

  // Initial delay before start
  setTimeout(typeEffect, 600);
})();
