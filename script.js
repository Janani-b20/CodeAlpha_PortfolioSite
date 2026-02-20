/* ============================================
   JANANI B — PORTFOLIO  |  script.js
   ============================================ */

'use strict';

/* ── Page Load ── */
window.addEventListener('load', () => document.body.classList.add('loaded'));

/* ── Navbar Scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveNav();
}, { passive: true });

/* ── Active Nav ── */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  let current    = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) current = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'translateY(9px) rotate(45deg)';
    spans[1].style.transform = 'translateY(-9px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => s.style.transform = '');
  });
});

/* ── Smooth Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 80,
      behavior: 'smooth'
    });
  });
});

/* ── Section Reveal ── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.section').forEach(s => { s.classList.add('reveal'); revObs.observe(s); });

/* ── Skill Bars ── */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.width + '%'; });
      }, 250);
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.2 });
const skillsEl = document.getElementById('skills');
if (skillsEl) skillObs.observe(skillsEl);

/* ── Counter Animation ── */
function animateCount(el) {
  const target = +el.dataset.count;
  const dur    = 1400;
  const t0     = performance.now();
  const tick   = now => {
    const p = Math.min((now - t0) / dur, 1);
    el.textContent = Math.floor((1 - Math.pow(2, -10 * p)) * target);
    if (p < 1) requestAnimationFrame(tick); else el.textContent = target;
  };
  requestAnimationFrame(tick);
}
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(animateCount);
      cntObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
const heroEl = document.getElementById('home');
if (heroEl) cntObs.observe(heroEl);

/* ── Staggered card reveals ── */
const cardObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.tool-card, .skill-item, .hstat, .htag, .clink, .project-card, .cinfo-item').forEach((el, i) => {
        setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'none'; }, i * 60);
      });
      cardObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.section, .hero').forEach(section => {
  section.querySelectorAll('.tool-card, .skill-item, .hstat, .htag, .clink, .project-card, .cinfo-item').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  cardObs.observe(section);
});

/* ── Contact Form ── */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const msg   = document.getElementById('fmessage').value.trim();

    let ok = true;
    [{ id: 'fname', v: name }, { id: 'femail', v: email }, { id: 'fmessage', v: msg }]
      .forEach(({ id, v }) => {
        const el = document.getElementById(id);
        if (!v) {
          el.style.borderColor = '#e05959';
          el.addEventListener('input', () => el.style.borderColor = '', { once: true });
          ok = false;
        }
      });
    if (!ok) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const el = document.getElementById('femail');
      el.style.borderColor = '#e05959';
      el.addEventListener('input', () => el.style.borderColor = '', { once: true });
      return;
    }

    const btn = form.querySelector('button[type=submit]');
    btn.textContent = 'Sending...';
    btn.disabled    = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Message →';
      btn.disabled    = false;
      formSuccess.style.display = 'block';
      setTimeout(() => formSuccess.style.display = 'none', 5000);
    }, 1200);
  });
}
