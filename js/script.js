/* ============================================================
   Footer year
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================================
   Nav: shrink/solidify on scroll
   ============================================================ */
const nav = document.getElementById('nav');
const onNavScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
};
onNavScroll();
window.addEventListener('scroll', onNavScroll, { passive: true });

/* ============================================================
   Nav: mobile toggle
   ============================================================ */
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================================
   Nav: highlight active section while scrolling
   ============================================================ */
const sections = ['beranda', 'projek', 'resume', 'kontak']
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const navMap = new Map(
  Array.from(document.querySelectorAll('.nav-links a')).map((a) => [a.dataset.nav, a])
);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navMap.forEach((a) => a.classList.remove('active'));
        const link = navMap.get(entry.target.id);
        if (link) link.classList.add('active');
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
);
sections.forEach((s) => sectionObserver.observe(s));

/* ============================================================
   Scroll reveal for elements with .reveal
   ============================================================ */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
);
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  revealObserver.observe(el);
});

/* ============================================================
   Trace line: draw-on-scroll for the projects timeline
   ============================================================ */
const traceLine = document.querySelector('.trace-line line');
if (traceLine) {
  const length = traceLine.getTotalLength ? traceLine.getTotalLength() : 100;
  traceLine.style.strokeDasharray = length;
  traceLine.style.strokeDashoffset = length;
  traceLine.style.transition = 'stroke-dashoffset 1.4s ease';
  const traceObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          traceLine.style.strokeDashoffset = 0;
          obs.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );
  traceObserver.observe(document.querySelector('.trace-list'));
}

/* ============================================================
   Hero canvas: subtle animated network of nodes
   ============================================================ */
(function initNetwork() {
  const canvas = document.getElementById('net-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width, height, points;
  const POINT_COUNT = 46;
  const LINK_DIST = 130;

  function resize() {
    const hero = canvas.parentElement;
    width = canvas.width = hero.offsetWidth;
    height = canvas.height = hero.offsetHeight;
  }

  function makePoints() {
    points = Array.from({ length: POINT_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    points.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          ctx.strokeStyle = `rgba(143, 217, 182, ${0.16 * (1 - dist / LINK_DIST)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    points.forEach((p) => {
      ctx.fillStyle = 'rgba(198, 135, 79, 0.55)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!prefersReducedMotion) requestAnimationFrame(step);
  }

  resize();
  makePoints();
  step();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      makePoints();
      if (prefersReducedMotion) step();
    }, 200);
  });
})();

/* ============================================================
   Contact form
   - Works out of the box with Netlify Forms (data-netlify="true"
     on the <form> in index.html handles submission automatically).
   - This script just gives the user quick client-side feedback.
   ============================================================ */
const form = document.getElementById('contact-form');
const formNote = document.getElementById('form-note');

if (form) {
  form.addEventListener('submit', (e) => {
    // Let Netlify's own form handling take over when deployed there.
    // If Netlify isn't available (e.g. local preview), fall back to mailto.
    const isNetlify = window.location.hostname.endsWith('.netlify.app') ||
      document.querySelector('form[data-netlify]')?.dataset.netlify === 'true';

    if (!isNetlify || window.location.protocol === 'file:') {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const subject = encodeURIComponent(`Pesan dari ${name} (portofolio)`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:yessyshafitri11@students.unnes.ac.id?subject=${subject}&body=${body}`;
      formNote.textContent = 'Membuka aplikasi email…';
    }
  });
}
