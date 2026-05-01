/* Shared site behavior: nav, theme tweaks, reveal-on-scroll, hover glow tracking */

(function () {
  const root = document.documentElement;

  // --- Theme persistence (cross-page)
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') root.setAttribute('data-theme', 'light');

  window.setTheme = function (mode) {
    if (mode === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('portfolio-theme', mode); } catch (e) {}
  };

  // --- Active nav link
  document.addEventListener('DOMContentLoaded', () => {
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(l => {
      const href = l.getAttribute('href');
      if (href && href.split('/').pop() === path) l.classList.add('active');
    });

    // burger
    const nav = document.querySelector('.nav');
    const burger = document.querySelector('.nav-burger');
    if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('open'));

    // reveal on scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // skill hover glow tracking
    document.querySelectorAll('.skill').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      });
    });
  });
})();
