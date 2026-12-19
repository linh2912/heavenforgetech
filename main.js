// ===== HeavenForge Tech — Shared Scripts =====

// === Email obfuscation (only on index page) ===
(function () {
  const h = document.getElementById('contact-mail');
  if (h) {
    const c = [99,111,110,116,97,99,116,64,104,101,97,118,101,110,102,111,114,103,101,116,101,99,104,46,99,111,109];
    const e = String.fromCharCode(...c);
    const a = document.createElement('a');
    const isEn = document.documentElement.lang === 'en';
    const subj = isEn ? 'Consultation Request — HeavenForge Tech' : 'Yêu cầu tư vấn — HeavenForge Tech';
    a.href = 'https://mail.google.com/mail/?view=cm&to=' + encodeURIComponent(e) + '&su=' + encodeURIComponent(subj);
    a.textContent = '✉ Email — ' + e;
    a.target = '_blank';
    a.rel = 'noopener noreferrer nofollow';
    h.appendChild(a);
  }
})();

// === Header scroll effect ===
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// === Mobile nav toggle ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function closeNav() {
  navLinks.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

// === Smooth scroll (only for same-page anchors) ===
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// === Scroll reveal animations (smooth one-time reveal to avoid scroll stutter) ===
const REVEAL_SELECTOR = '.glass-card, .tech-item, .section-title, .section-label, .section-sub, .hero-content > *';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  document.querySelectorAll(REVEAL_SELECTOR).forEach(el => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll(REVEAL_SELECTOR).forEach(function (el) {
    revealObserver.observe(el);
  });
}

// === Dynamic copyright year ===
document.querySelectorAll('.footer-bottom p').forEach(p => {
  p.textContent = p.textContent.replace(/©\d{4}/, '©' + new Date().getFullYear());
});

// === Image download protection ===
(function () {
  // Block right-click on images
  document.addEventListener('contextmenu', e => {
    if (e.target.tagName === 'IMG') e.preventDefault();
  });

  // Block drag & drop
  document.addEventListener('dragstart', e => {
    if (e.target.tagName === 'IMG') e.preventDefault();
  });

  // Block long-press save on mobile (touch devices)
  document.addEventListener('touchstart', e => {
    if (e.target.tagName === 'IMG') {
      e.target.style.pointerEvents = 'none';
      setTimeout(() => { e.target.style.pointerEvents = ''; }, 600);
    }
  }, { passive: true });
})();
