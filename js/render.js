/**
 * Dynamic Content Renderer: js/render.js
 * Generates DOM elements for Experience, Education, Skills, Projects,
 * Achievements, Certifications, Volunteering, and Quick Facts from PORTFOLIO_DATA.
 */

(function () {
  if (typeof PORTFOLIO_DATA === 'undefined') {
    console.error('PORTFOLIO_DATA is not defined. Ensure js/data.js is loaded prior to js/render.js.');
    return;
  }

  /**
   * Helper: Escape HTML to prevent accidental injection
   */
  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * 1. Render Quick Facts (in About Section)
   */
  function renderQuickFacts() {
    const container = document.getElementById('quick-facts-list');
    if (!container || !PORTFOLIO_DATA.personalInfo.quickFacts) return;

    const html = PORTFOLIO_DATA.personalInfo.quickFacts.map(function (fact) {
      return `
        <div class="fact-item">
          <div class="fact-item-icon">
            <i class="${escapeHTML(fact.icon)}" aria-hidden="true"></i>
          </div>
          <div class="fact-item-details">
            <span class="fact-item-label">${escapeHTML(fact.label)}</span>
            <span class="fact-item-val">${escapeHTML(fact.value)}</span>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * 2. Render Experience & Leadership
   */
  function renderExperience() {
    const container = document.getElementById('experience-container');
    if (!container || !Array.isArray(PORTFOLIO_DATA.experience)) return;

    const html = PORTFOLIO_DATA.experience.map(function (exp) {
      const companyDisplay = exp.companyUrl
        ? `<a href="${escapeHTML(exp.companyUrl)}" target="_blank" rel="noopener noreferrer" class="timeline-company-link">
             ${escapeHTML(exp.company)} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style="font-size: 0.75rem;"></i>
           </a>`
        : `<span class="timeline-company-name">${escapeHTML(exp.company)}</span>`;

      const bulletsHtml = exp.description.map(function (bullet) {
        return `<li>${escapeHTML(bullet)}</li>`;
      }).join('');

      const mediaActionHtml = exp.image
        ? `
          <div class="experience-actions">
            <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(exp.image)}" data-preview-caption="${escapeHTML(exp.role + ' — ' + exp.company)}">
              <i class="fa-solid fa-image" aria-hidden="true"></i> View Appointment Card
            </button>
          </div>
        `
        : '';

      return `
        <div class="timeline-item reveal-fade">
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card card">
            <div class="timeline-header">
              <h3 class="timeline-title">${escapeHTML(exp.role)}</h3>
              <span class="timeline-period-badge">
                <i class="fa-regular fa-calendar" aria-hidden="true"></i> ${escapeHTML(exp.period)}
              </span>
            </div>
            <div class="timeline-company-row">
              ${companyDisplay}
              ${exp.location ? `<span class="timeline-location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escapeHTML(exp.location)}</span>` : ''}
              ${exp.isLeadership ? `<span class="badge badge-stratifyx"><i class="fa-solid fa-crown" aria-hidden="true"></i> Leadership</span>` : ''}
            </div>
            <ul class="timeline-bullets">
              ${bulletsHtml}
            </ul>
            ${mediaActionHtml}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * 3. Render Education & Coursework
   */
  function renderEducation() {
    const container = document.getElementById('education-container');
    if (!container || !Array.isArray(PORTFOLIO_DATA.education)) return;

    const html = PORTFOLIO_DATA.education.map(function (edu) {
      const courseworkHtml = (edu.coursework && edu.coursework.length > 0)
        ? `
          <div class="coursework-container">
            <span class="coursework-label">Relevant Coursework:</span>
            <div class="coursework-tags">
              ${edu.coursework.map(c => `<span class="coursework-tag">${escapeHTML(c)}</span>`).join('')}
            </div>
          </div>
        `
        : '';

      return `
        <div class="timeline-item reveal-fade">
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card card">
            <div class="timeline-header">
              <h3 class="timeline-title">${escapeHTML(edu.degree)}</h3>
              <span class="timeline-period-badge">
                <i class="fa-regular fa-calendar" aria-hidden="true"></i> ${escapeHTML(edu.period)}
              </span>
            </div>
            <div class="timeline-company-row">
              <span class="timeline-company-name">${escapeHTML(edu.institution)}</span>
            </div>
            ${edu.grade ? `<div class="timeline-grade-badge"><i class="fa-solid fa-award" aria-hidden="true"></i> ${escapeHTML(edu.grade)}</div>` : ''}
            ${courseworkHtml}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * 4. Render Skills (Grouped tags, NO percentage bars)
   */
  function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container || !PORTFOLIO_DATA.skills) return;

    const iconsMap = {
      "Research": "fa-solid fa-microscope",
      "Programming": "fa-solid fa-code",
      "Databases & Frameworks": "fa-solid fa-database",
      "Learning now": "fa-solid fa-rocket",
      "Office & Tools": "fa-solid fa-toolbox",
      "Professional": "fa-solid fa-users"
    };

    const categories = Object.keys(PORTFOLIO_DATA.skills);
    const html = categories.map(function (category) {
      const skillList = PORTFOLIO_DATA.skills[category] || [];
      const icon = iconsMap[category] || "fa-solid fa-check";

      const chipsHtml = skillList.map(function (skill) {
        return `<span class="skill-chip">${escapeHTML(skill)}</span>`;
      }).join('');

      return `
        <div class="skill-category-card card reveal-fade">
          <div class="skill-category-header">
            <div class="skill-category-icon">
              <i class="${icon}" aria-hidden="true"></i>
            </div>
            <h3 class="skill-category-title">${escapeHTML(category)}</h3>
          </div>
          <div class="skill-tags-list">
            ${chipsHtml}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * Helper: Select icon for project placeholder banner
   */
  function getProjectIcon(project) {
    if (project.id === 'reliefx-2') return 'fa-solid fa-hand-holding-heart';
    if (project.id === 'aquasense-ai') return 'fa-solid fa-droplet';
    if (project.id === 'commentlens-ai') return 'fa-solid fa-comments';
    if (project.id === 'newslensbd') return 'fa-solid fa-newspaper';
    if (project.id === 'safeorder-wallet') return 'fa-solid fa-shield-halved';
    if (project.id === 'reliefx') return 'fa-solid fa-hand-holding-droplet';
    if (project.id === 'badrakanda-school') return 'fa-solid fa-school';
    if (project.id === 'omni-calc') return 'fa-solid fa-calculator';
    if (project.id === '5g-network') return 'fa-solid fa-tower-broadcast';
    if (project.id === 'uplift') return 'fa-solid fa-car-side';
    if (project.id === 'library-mgmt') return 'fa-solid fa-book-bookmark';
    if (project.id === 'digital-lock') return 'fa-solid fa-lock';
    if (project.id === 'fire-alarm') return 'fa-solid fa-bell';
    if (project.id === 'compiler-design') return 'fa-solid fa-terminal';

    if (project.category === 'Database') return 'fa-solid fa-database';
    if (project.category === 'AI & Systems') return 'fa-solid fa-microchip';
    if (project.category === 'Hardware & Lab') return 'fa-solid fa-bolt';
    return 'fa-solid fa-laptop-code';
  }

  /**
   * 5. Render Projects
   */
  function renderProjects() {
    const container = document.getElementById('projects-grid');
    if (!container || !Array.isArray(PORTFOLIO_DATA.projects)) return;

    const html = PORTFOLIO_DATA.projects.map(function (p) {
      const bannerIcon = getProjectIcon(p);
      const titleLinkUrl = p.liveLink || p.codeLink;
      
      const titleHtml = titleLinkUrl
        ? `<a href="${escapeHTML(titleLinkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.title)}</a>`
        : escapeHTML(p.title);

      const tagsHtml = (p.tags || []).map(function (t) {
        return `<span class="project-tag-chip">${escapeHTML(t)}</span>`;
      }).join('');

      const liveButtonLabel = p.liveLabel ? escapeHTML(p.liveLabel) : 'Live';
      const categoriesList = [p.category].concat(Array.isArray(p.extraCategories) ? p.extraCategories : []);

      // Build Link Buttons (Only if link is present)
      const hasLinks = Boolean(p.codeLink || p.liveLink);
      let linksHtml = '';

      if (hasLinks) {
        linksHtml = `
          <div class="project-links">
            ${p.codeLink ? `
              <a href="${escapeHTML(p.codeLink)}" target="_blank" rel="noopener noreferrer" class="project-link-btn" aria-label="View source code on GitHub">
                <i class="fa-brands fa-github" aria-hidden="true"></i> Code
              </a>
            ` : ''}
            ${p.liveLink ? `
              <a href="${escapeHTML(p.liveLink)}" target="_blank" rel="noopener noreferrer" class="project-link-btn" aria-label="View ${liveButtonLabel} for ${escapeHTML(p.title)}">
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> ${liveButtonLabel}
              </a>
            ` : ''}
          </div>
        `;
      }

      const teamHtml = (p.team && Array.isArray(p.team) && p.team.length > 0)
        ? `
          <div class="project-team">
            <span class="team-label"><i class="fa-solid fa-users" aria-hidden="true"></i> Team:</span>
            <span class="team-members">
              ${p.team.map(m => m.url ? `<a href="${escapeHTML(m.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(m.name)}</a>` : escapeHTML(m.name)).join(', ')}
            </span>
          </div>
        `
        : '';

      const bannerHtml = p.image
        ? `<div class="project-banner has-image" data-preview-img="${escapeHTML(p.image)}" data-preview-caption="${escapeHTML(p.title)}" role="button" tabindex="0" aria-label="View photo for ${escapeHTML(p.title)}">
             <div class="project-banner-pattern banner-fallback-el" aria-hidden="true" style="display: none;"></div>
             <i class="${bannerIcon} project-banner-icon banner-fallback-el" aria-hidden="true" style="display: none;"></i>
             <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" class="project-banner-img" loading="lazy" onerror="var p=this.parentElement; this.style.display='none'; p.classList.remove('has-image'); p.removeAttribute('data-preview-img'); p.removeAttribute('role'); p.removeAttribute('tabindex'); var o=p.querySelector('.project-banner-overlay'); if(o) o.style.display='none'; p.querySelectorAll('.banner-fallback-el').forEach(function(el){el.style.display='';});" />
             <div class="project-banner-overlay" aria-hidden="true">
               <span class="banner-zoom-badge"><i class="fa-solid fa-expand"></i> View Photo</span>
             </div>
           </div>`
        : `<div class="project-banner">
             <div class="project-banner-pattern" aria-hidden="true"></div>
             <i class="${bannerIcon} project-banner-icon" aria-hidden="true"></i>
           </div>`;

      return `
        <article class="project-card card reveal-fade" data-category="${escapeHTML(p.category)}" data-categories="${escapeHTML(categoriesList.join(', '))}">
          ${bannerHtml}
          <div class="project-body">
            <div class="project-category-row">
              <span class="project-category-badge">${escapeHTML(p.category)}</span>
              ${p.badge ? `<span class="project-award-badge"><i class="fa-solid fa-trophy" aria-hidden="true"></i> ${escapeHTML(p.badge)}</span>` : ''}
            </div>
            <h3 class="project-title">${titleHtml}</h3>
            <p class="project-description">${escapeHTML(p.description)}</p>
            ${teamHtml}
            <div class="project-tags">
              ${tagsHtml}
            </div>
            ${linksHtml}
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * 6. Render Achievements & Events (plus Recent Highlights strip)
   */
  function renderAchievements() {
    const highlightsContainer = document.getElementById('recent-highlights-container');
    const container = document.getElementById('achievements-container');
    if (!container || !Array.isArray(PORTFOLIO_DATA.achievements)) return;

    if (highlightsContainer) {
      const topHighlights = PORTFOLIO_DATA.achievements.slice(0, 3);
      if (topHighlights.length > 0) {
        const highlightCardsHtml = topHighlights.map(function (item) {
          const previewSrc = item.image || item.eventImage;
          return `
            <article class="highlight-award-card card reveal-fade">
              <div class="highlight-award-header">
                <div class="highlight-trophy-box" aria-hidden="true">
                  <i class="fa-solid fa-trophy"></i>
                </div>
                ${item.badge ? `<span class="highlight-rank-badge">${escapeHTML(item.badge)}</span>` : ''}
              </div>
              <h3 class="highlight-award-title">${escapeHTML(item.title)}</h3>
              <div class="highlight-award-org">${escapeHTML(item.organization)}</div>
              <p class="highlight-award-desc">${escapeHTML(item.detail)}</p>
              ${(previewSrc || item.link) ? `
                <div class="highlight-award-actions">
                  ${previewSrc ? `
                    <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(previewSrc)}" data-preview-caption="${escapeHTML(item.title)}">
                      <i class="fa-solid fa-expand" aria-hidden="true"></i> Preview
                    </button>
                  ` : ''}
                  ${item.link ? `
                    <a href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer" class="cert-link">
                      ${escapeHTML(item.linkText || 'Learn More')} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style="font-size: 0.7rem;"></i>
                    </a>
                  ` : ''}
                </div>
              ` : ''}
            </article>
          `;
        }).join('');

        highlightsContainer.innerHTML = `
          <div class="highlights-strip-header reveal-fade">
            <span class="highlights-strip-label"><i class="fa-solid fa-star" aria-hidden="true"></i> Recent Highlights</span>
          </div>
          <div class="highlights-grid">
            ${highlightCardsHtml}
          </div>
        `;
      }
    }

    const html = PORTFOLIO_DATA.achievements.map(function (item) {
      const primaryMedia = item.image || item.eventImage;
      const mediaHtml = primaryMedia
        ? `
          <div class="achievement-media" data-preview-img="${escapeHTML(primaryMedia)}" data-preview-caption="${escapeHTML(item.title)}" role="button" tabindex="0" aria-label="View preview for ${escapeHTML(item.title)}">
            <div class="achievement-media-fallback" style="display: none;" aria-hidden="true">
              <i class="fa-solid fa-trophy"></i>
            </div>
            <img src="${escapeHTML(primaryMedia)}" alt="${escapeHTML(item.title)}" class="achievement-thumbnail" loading="lazy" onerror="var p=this.parentElement; this.style.display='none'; p.removeAttribute('data-preview-img'); p.removeAttribute('role'); p.removeAttribute('tabindex'); var o=p.querySelector('.achievement-media-overlay'); if(o) o.style.display='none'; var f=p.querySelector('.achievement-media-fallback'); if(f) f.style.display='flex';" />
            <div class="achievement-media-overlay" aria-hidden="true">
              <i class="fa-solid fa-expand"></i> View Full Preview
            </div>
          </div>
        `
        : '';

      const hasCert = Boolean(item.image);
      const hasEvent = Boolean(item.eventImage);
      const hasLink = Boolean(item.link);
      let actionButtonsHtml = '';

      if (hasCert || hasEvent || hasLink) {
        actionButtonsHtml = `
          <div class="achievement-actions-row">
            ${hasCert && hasEvent ? `
              <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(item.image)}" data-preview-caption="Certificate: ${escapeHTML(item.title)}">
                <i class="fa-solid fa-award"></i> Certificate
              </button>
              <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(item.eventImage)}" data-preview-caption="Event: ${escapeHTML(item.title)}">
                <i class="fa-solid fa-image"></i> Event Photo
              </button>
            ` : (hasCert && !hasEvent ? `
              <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(item.image)}" data-preview-caption="Certificate: ${escapeHTML(item.title)}">
                <i class="fa-solid fa-award"></i> View Certificate
              </button>
            ` : (hasEvent && !hasCert ? `
              <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(item.eventImage)}" data-preview-caption="Event: ${escapeHTML(item.title)}">
                <i class="fa-solid fa-image"></i> Event Photo
              </button>
            ` : ''))}
            ${hasLink ? `
              <a href="${escapeHTML(item.link)}" target="_blank" rel="noopener noreferrer" class="cert-link">
                ${escapeHTML(item.linkText || 'Learn More')} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style="font-size: 0.7rem;"></i>
              </a>
            ` : ''}
          </div>
        `;
      }

      return `
        <div class="achievement-card card reveal-fade">
          <div class="achievement-top">
            <h3 class="achievement-title">${escapeHTML(item.title)}</h3>
            ${item.badge ? `<span class="achievement-badge">${escapeHTML(item.badge)}</span>` : ''}
          </div>
          <div class="achievement-org">${escapeHTML(item.organization)}</div>
          <p class="achievement-desc">${escapeHTML(item.detail)}</p>
          ${mediaHtml}
          ${actionButtonsHtml}
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * 7. Render Certifications
   */
  function renderCertifications() {
    const container = document.getElementById('certifications-container');
    if (!container || !Array.isArray(PORTFOLIO_DATA.certifications)) return;

    const html = PORTFOLIO_DATA.certifications.map(function (cert) {
      const caption = `Certificate: ${cert.title} — ${cert.issuer} (${cert.period})`;

      const mediaHtml = cert.image
        ? `
          <div class="cert-card-media" data-preview-img="${escapeHTML(cert.image)}" data-preview-caption="${escapeHTML(caption)}" role="button" tabindex="0" aria-label="View Certificate">
            <img src="${escapeHTML(cert.image)}" alt="${escapeHTML(cert.title)}" class="cert-card-img" loading="lazy" />
            <div class="cert-card-overlay">
              <span class="cert-zoom-pill"><i class="fa-solid fa-magnifying-glass-plus"></i> View Full Certificate</span>
            </div>
          </div>
        `
        : `
          <div class="cert-card-media cert-no-image">
            <div class="cert-icon-placeholder">
              <i class="${escapeHTML(cert.icon || 'fa-solid fa-certificate')}" aria-hidden="true"></i>
            </div>
          </div>
        `;

      const viewBtnHtml = cert.image
        ? `<button type="button" class="btn-cert-view" data-preview-img="${escapeHTML(cert.image)}" data-preview-caption="${escapeHTML(caption)}">
             <i class="fa-solid fa-award"></i> View Certificate
           </button>`
        : '';

      const credLinkHtml = (cert.credentialUrl || cert.link)
        ? `<a href="${escapeHTML(cert.credentialUrl || cert.link)}" target="_blank" rel="noopener noreferrer" class="cert-link" aria-label="View credential for ${escapeHTML(cert.title)}">
             View Credential <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" style="font-size: 0.7rem;"></i>
           </a>`
        : '';

      return `
        <div class="cert-card card reveal-fade">
          ${mediaHtml}
          <div class="cert-body">
            <div class="cert-meta-row">
              <span class="cert-issuer-badge">${escapeHTML(cert.issuer)}</span>
              <span class="cert-period-badge"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i> ${escapeHTML(cert.period)}</span>
            </div>
            <h3 class="cert-title">${escapeHTML(cert.title)}</h3>
            ${cert.description ? `<p class="cert-desc">${escapeHTML(cert.description)}</p>` : ''}
            <div class="cert-actions-row">
              ${viewBtnHtml}
              ${credLinkHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  /**
   * 8. Render Volunteering
   */
  function renderVolunteering() {
    const container = document.getElementById('volunteering-container');
    if (!container || !Array.isArray(PORTFOLIO_DATA.volunteering)) return;

    const cardsHtml = PORTFOLIO_DATA.volunteering.map(function (vol) {
      const hasPhoto = Boolean(vol.image);
      const hasCert = Boolean(vol.certificate);
      const primaryImg = vol.image || vol.certificate;
      const caption = vol.title;

      const mediaHtml = primaryImg
        ? `
          <div class="volunteering-card-media" data-preview-img="${escapeHTML(primaryImg)}" data-preview-caption="${escapeHTML(caption)}" role="button" tabindex="0" aria-label="View Photo">
            <img src="${escapeHTML(primaryImg)}" alt="${escapeHTML(vol.title)}" class="volunteering-card-img" loading="lazy" />
            <div class="volunteering-card-overlay">
              <span class="banner-zoom-badge"><i class="fa-solid fa-expand"></i> View Preview</span>
            </div>
          </div>
        `
        : '';

      let actionsHtml = '';
      if (hasPhoto || hasCert) {
        actionsHtml = `
          <div class="volunteering-actions-row">
            ${hasPhoto ? `
              <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(vol.image)}" data-preview-caption="Photo: ${escapeHTML(vol.title)}">
                <i class="fa-solid fa-image"></i> Event Photo
              </button>
            ` : ''}
            ${hasCert ? `
              <button type="button" class="action-pill-btn" data-preview-img="${escapeHTML(vol.certificate)}" data-preview-caption="Certificate: ${escapeHTML(vol.title)}">
                <i class="fa-solid fa-award"></i> Certificate
              </button>
            ` : ''}
          </div>
        `;
      }

      return `
        <div class="volunteering-card card reveal-fade">
          ${mediaHtml}
          <div class="volunteering-body">
            <span class="volunteering-role">${escapeHTML(vol.role)}</span>
            <h3 class="volunteering-title">${escapeHTML(vol.title)}</h3>
            <div class="volunteering-host">
              <i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escapeHTML(vol.host)}
            </div>
            <p class="volunteering-desc">${escapeHTML(vol.description)}</p>
            ${actionsHtml}
          </div>
        </div>
      `;
    }).join('');

    const quoteHtml = PORTFOLIO_DATA.volunteeringHighlight
      ? `
        <div class="volunteering-quote-banner reveal-fade">
          <i class="fa-solid fa-quote-left quote-icon" aria-hidden="true"></i>
          <p class="quote-text">${escapeHTML(PORTFOLIO_DATA.volunteeringHighlight)}</p>
        </div>
      `
      : '';

    container.innerHTML = `
      <div class="volunteering-cards-grid">
        ${cardsHtml}
      </div>
      ${quoteHtml}
    `;
  }

  /**
   * Universal Lightbox Modal Controls (with focus trapping & restoration)
   */
  let lastFocusedBeforeModal = null;

  function getModalFocusableElements(modal) {
    return Array.prototype.slice.call(
      modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  window.openImageModal = function (src, caption) {
    if (!src) return;
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const modalDownload = document.getElementById('modal-download-btn');
    if (!modal || !modalImg) return;

    lastFocusedBeforeModal = document.activeElement;

    modalImg.src = src;
    modalImg.alt = caption || 'Preview';
    if (modalCaption) modalCaption.textContent = caption || '';
    if (modalDownload) modalDownload.href = src;

    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) {
      requestAnimationFrame(function () {
        closeBtn.focus();
      });
    }
  };

  window.closeImageModal = function () {
    const modal = document.getElementById('image-modal');
    if (!modal || !modal.classList.contains('is-active')) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  };

  // Global event delegation: Click on ANY element with data-preview-img opens the image
  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('[data-preview-img]');
    if (trigger) {
      if (trigger.tagName === 'A' && trigger.getAttribute('href') && !trigger.getAttribute('href').startsWith('#')) {
        return; // Don't block external links
      }
      e.preventDefault();
      e.stopPropagation();
      const imgSrc = trigger.getAttribute('data-preview-img');
      const caption = trigger.getAttribute('data-preview-caption') || '';
      if (imgSrc && typeof window.openImageModal === 'function') {
        window.openImageModal(imgSrc, caption);
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    const modal = document.getElementById('image-modal');
    const isModalOpen = modal && modal.classList.contains('is-active');

    if (isModalOpen) {
      if (e.key === 'Escape') {
        window.closeImageModal();
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getModalFocusableElements(modal);
        if (focusables.length > 0) {
          const firstEl = focusables[0];
          const lastEl = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
        return;
      }
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.hasAttribute('data-preview-img')) {
        e.preventDefault();
        const imgSrc = activeEl.getAttribute('data-preview-img');
        const caption = activeEl.getAttribute('data-preview-caption') || '';
        if (imgSrc && typeof window.openImageModal === 'function') {
          window.openImageModal(imgSrc, caption);
        }
      }
    }
  });

  /**
   * Execute full render cycle
   */
  function renderAll() {
    renderQuickFacts();
    renderExperience();
    renderEducation();
    renderSkills();
    renderProjects();
    renderAchievements();
    renderCertifications();
    renderVolunteering();

    // Trigger re-observing newly added dynamic cards
    if (typeof window.refreshScrollReveal === 'function') {
      window.refreshScrollReveal();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll);
  } else {
    renderAll();
  }
})();
