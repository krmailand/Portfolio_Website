'use strict';
// All navigation to a different HTML page uses target="_blank" in the markup.
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });
}

const films = document.querySelectorAll('.film-media video');
films.forEach(video => video.addEventListener('play', () => {
  films.forEach(other => { if (other !== video) other.pause(); });
}));
