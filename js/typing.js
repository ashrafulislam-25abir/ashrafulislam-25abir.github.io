/**
 * Typewriter Headline Effect: js/typing.js
 * Cycles smoothly through defined roles with natural typing, pausing, and deleting cadence.
 */

(function () {
  const typingElement = document.getElementById('typing-text');
  const typingPrefix = document.querySelector('.typing-prefix');
  if (!typingElement) return;

  // Retrieve roles from data.js or fallback array
  const roles = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.personalInfo && PORTFOLIO_DATA.personalInfo.typingRoles) 
    ? PORTFOLIO_DATA.personalInfo.typingRoles 
    : [
      "Research Enthusiast",
      "AI & ML Enthusiast",
      "Aspiring Software Engineer",
      "CEO at StratifyX Global"
    ];

  function updatePrefix(role) {
    if (!typingPrefix || !role) return;
    typingPrefix.textContent = /^[aeiou]/i.test(role) ? 'I am an\u00A0' : 'I am a\u00A0';
  }

  // If user prefers reduced motion, show first role statically
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    updatePrefix(roles[0]);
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
    updatePrefix(currentRole);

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
