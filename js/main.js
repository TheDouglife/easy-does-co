// Mobile menu. Without JavaScript the links stay visible.
document.documentElement.classList.add('js');

const button = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Close' : 'Menu';
}

button.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    button.focus();
  }
});

// Hero image area: starts inset, then widens to full width as the page scrolls.
const heroImage = document.querySelector('.hero-image');

if (heroImage && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const update = () => {
    const top = heroImage.getBoundingClientRect().top;
    const start = heroImage.offsetTop; // position before any scrolling
    const progress = Math.min(1, Math.max(0, 1 - top / start));
    heroImage.style.setProperty('--open', progress.toFixed(3));
  };
  let queued = false;
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
}
