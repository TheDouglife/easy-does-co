// Easy Does Co. No libraries. The site stays readable with JavaScript turned off.
document.documentElement.classList.add('js');

// Mobile menu
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Launch wording: <span data-opens="YYYY-MM-DD" data-open-text="..."> changes on that date.
document.querySelectorAll('[data-opens]').forEach((el) => {
  const [year, month, day] = el.dataset.opens.split('-').map(Number);
  if (new Date() >= new Date(year, month - 1, day)) el.textContent = el.dataset.openText;
});

// Home page: finish the sentence "Easy does ..." with the chosen service.
const picker = document.querySelector('.picker');

if (picker) {
  const slot = document.querySelector('.slot');
  const status = document.querySelector('.status');
  const services = {
    it: { word: 'IT', status: status.innerHTML },
    lawns: { word: 'lawns', status: 'Lawn care. Planned, no date yet.' },
    washing: { word: 'washing', status: 'Pressure washing. Planned, no date yet.' },
    marketing: { word: 'marketing', status: 'Marketing for local businesses. Planned, no date yet.' }
  };

  const show = (name) => {
    slot.textContent = services[name].word;
    status.innerHTML = services[name].status;
  };

  picker.addEventListener('change', (event) => {
    show(event.target.value);
    slot.classList.remove('is-new');
    void slot.offsetWidth; // restart the animation
    slot.classList.add('is-new');
  });

  // Browsers can restore an earlier choice when someone comes back to the page.
  show(picker.querySelector('input:checked').value);
}
