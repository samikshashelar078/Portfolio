/**
 * Main Application Entry Point
 * Handles theme persistence, mobile navigation, dynamic content rendering,
 * project tag filtering, resume download check, and contact form validation.
 */

import {
  PROFILE,
  SKILL_CATEGORIES,
  EDUCATION,
  PROJECTS,
  CREDENTIALS,
  CONTACT_CONFIG,
} from './data.js';
import { initAnimations } from './animations.js';
import { initChatbot } from './chatbot.js';

const THEME_STORAGE_KEY = 'portfolio-theme';

const ICONS = {
  code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  terminal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  renderQuickFactsAndSoftSkills();
  renderSkills();
  renderEducationTimeline();
  initProjectsSection();
  renderCredentials();
  initResumeButton();
  initContactForm();
  initAnimations();
  initChatbot();
});

/* --------------------------------------------------------------------------
   1. Theme Toggle (Light / Dark persisted in localStorage)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const updateButtonState = (theme) => {
    const isDark = theme === 'dark';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    toggleBtn.innerHTML = isDark
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  };

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  updateButtonState(currentTheme);

  toggleBtn.addEventListener('click', () => {
    const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    updateButtonState(nextTheme);
  });
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-nav');
  if (!menuBtn || !drawer) return;

  const setOpen = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add('is-open'));
    } else {
      drawer.classList.remove('is-open');
      setTimeout(() => {
        if (menuBtn.getAttribute('aria-expanded') === 'false') {
          drawer.hidden = true;
        }
      }, 250);
    }
  };

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isExpanded);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Dynamic Content Renderers (from js/data.js)
   -------------------------------------------------------------------------- */
function renderQuickFactsAndSoftSkills() {
  const factsGrid = document.getElementById('facts-grid');
  const softSkillsList = document.getElementById('soft-skills-list');

  if (factsGrid) {
    factsGrid.innerHTML = PROFILE.quickFacts
      .map(
        (fact) => `
        <article class="fact-card">
          <div class="fact-card__label">${escapeHtml(fact.label)}</div>
          <div class="fact-card__value">${escapeHtml(fact.value)}</div>
          <p class="fact-card__meta">${escapeHtml(fact.meta)}</p>
        </article>`
      )
      .join('');
  }

  if (softSkillsList) {
    softSkillsList.innerHTML = PROFILE.softSkills
      .map((skill) => `<li class="pill">${escapeHtml(skill)}</li>`)
      .join('');
  }
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = SKILL_CATEGORIES.map(
    (category) => `
      <article class="skill-card reveal">
        <div class="skill-card__head">
          <div class="skill-card__icon">${ICONS[category.icon] || ICONS.code}</div>
          <h3 class="skill-card__title">${escapeHtml(category.title)}</h3>
        </div>
        <ul class="skill-badges" aria-label="${escapeHtml(category.title)}">
          ${category.items.map((item) => `<li class="skill-badge">${escapeHtml(item)}</li>`).join('')}
        </ul>
      </article>`
  ).join('');
}

function renderEducationTimeline() {
  const container = document.getElementById('education-timeline');
  if (!container) return;

  container.innerHTML = EDUCATION.map(
    (edu) => `
      <article class="timeline__item reveal">
        <span class="timeline__dot" aria-hidden="true"></span>
        <div class="timeline__meta">
          <span class="timeline__period">${escapeHtml(edu.period)}</span>
          ${edu.badge ? `<span class="timeline__badge">${escapeHtml(edu.badge)}</span>` : ''}
        </div>
        <h3 class="timeline__title">${escapeHtml(edu.degree)}</h3>
        <p class="timeline__org">${escapeHtml(edu.institution)} · ${escapeHtml(edu.university)}</p>
      </article>`
  ).join('');
}

function initProjectsSection() {
  const filtersEl = document.getElementById('project-filters');
  const gridEl = document.getElementById('projects-grid');
  if (!filtersEl || !gridEl) return;

  const allTags = Array.from(
    new Set(PROJECTS.flatMap((project) => [project.category, ...project.technologies]))
  );
  const filterOptions = ['All', ...allTags];
  let activeFilter = 'All';

  const renderFilters = () => {
    filtersEl.innerHTML = filterOptions
      .map(
        (tag) => `
        <button
          type="button"
          class="filter-btn${tag === activeFilter ? ' is-active' : ''}"
          data-filter="${escapeHtml(tag)}"
          aria-pressed="${tag === activeFilter}"
        >
          ${escapeHtml(tag)}
        </button>`
      )
      .join('');

    filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'All';
        renderFilters();
        renderProjectCards();
      });
    });
  };

  const renderProjectCards = () => {
    const filtered =
      activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter(
            (project) =>
              project.category === activeFilter || project.technologies.includes(activeFilter)
          );

    gridEl.innerHTML = filtered
      .map((project) => {
        const githubLink = project.githubUrl
          ? `<a class="project-card__link" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github} GitHub Repo</a>`
          : `<span class="project-card__todo" title="Add repository URL in js/data.js">GitHub: TODO</span>`;

        const liveLink = project.liveUrl
          ? `<a class="project-card__link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.external} Live Demo</a>`
          : `<span class="project-card__todo" title="Add live demo URL in js/data.js">Demo: TODO</span>`;

        return `
          <article class="project-card">
            <div class="project-card__media">
              <img
                class="project-card__img"
                src="${escapeHtml(project.screenshot)}"
                alt="${escapeHtml(project.screenshotAlt)}"
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="project-card__body">
              <span class="project-card__category">${escapeHtml(project.category)}</span>
              <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
              <p class="project-card__desc">${escapeHtml(project.description)}</p>
              <ul class="project-card__tags" aria-label="Technologies used">
                ${project.technologies.map((tech) => `<li class="project-card__tag">${escapeHtml(tech)}</li>`).join('')}
              </ul>
              <div class="project-card__links">
                ${githubLink}
                ${liveLink}
              </div>
            </div>
          </article>`;
      })
      .join('');
  };

  renderFilters();
  renderProjectCards();
}

function renderCredentials() {
  const certsEl = document.getElementById('certifications-list');
  const achievementsEl = document.getElementById('achievements-list');

  if (certsEl) {
    certsEl.innerHTML = CREDENTIALS.certifications
      .map(
        (cert) => `
        <div class="credential-item">
          <h4 class="credential-item__name">${escapeHtml(cert.title)}</h4>
          <p class="credential-item__desc">${escapeHtml(cert.description)}</p>
        </div>`
      )
      .join('');
  }

  if (achievementsEl) {
    achievementsEl.innerHTML = CREDENTIALS.achievements
      .map(
        (item) => `
        <li class="achievement-list__item">
          <span class="achievement-list__bullet" aria-hidden="true"></span>
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join('');
  }
}

/* --------------------------------------------------------------------------
   4. Resume Download Handler (Graceful check for TODO PDF)
   -------------------------------------------------------------------------- */
function initResumeButton() {
  const resumeBtn = document.getElementById('download-resume-btn');
  if (!resumeBtn) return;

  resumeBtn.addEventListener('click', async (event) => {
    event.preventDefault();
    try {
      const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      if (res.ok) {
        const link = document.createElement('a');
        link.href = PROFILE.resumePath;
        link.download = 'Samiksha-Shelar-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        showToast('Resume PDF not added yet (TODO: place file at /assets/resume.pdf).');
      }
    } catch {
      showToast('Serve via HTTP and place your file at /assets/resume.pdf to download.');
    }
  });
}

/* --------------------------------------------------------------------------
   5. Contact Form Validation + Formspree / mailto Fallback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  const fields = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message'),
  };

  const setFieldError = (key, message) => {
    const errEl = document.getElementById(`error-${key}`);
    if (errEl) errEl.textContent = message;
  };

  const validate = () => {
    let valid = true;
    Object.keys(fields).forEach((key) => setFieldError(key, ''));

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    if (name.length < 2) {
      setFieldError('name', 'Please enter your name (at least 2 characters).');
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('email', 'Please enter a valid email address.');
      valid = false;
    }

    if (subject.length < 3) {
      setFieldError('subject', 'Please include a short subject.');
      valid = false;
    }

    if (message.length < 10) {
      setFieldError('message', 'Please write a message of at least 10 characters.');
      valid = false;
    }

    return valid ? { name, email, subject, message } : null;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    const data = validate();
    if (!data) return;

    const endpoint = (CONTACT_CONFIG.formspreeEndpoint || '').trim();
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error('FORM_SUBMIT_FAILED');
        form.reset();
        statusEl.textContent = 'Thank you! Your message has been sent.';
        statusEl.classList.add('form-status--success');
      } catch {
        statusEl.textContent = 'Could not submit via form endpoint. Opening your email client instead...';
        statusEl.classList.add('form-status--error');
        openMailtoFallback(data);
      }
    } else {
      openMailtoFallback(data);
      statusEl.textContent =
        'Opening your email app with a pre-filled draft (Formspree endpoint is TODO in js/data.js).';
      statusEl.classList.add('form-status--success');
    }
  });
}

function openMailtoFallback({ name, email, subject, message }) {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
}

/* --------------------------------------------------------------------------
   Utilities
   -------------------------------------------------------------------------- */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 4000);
}
