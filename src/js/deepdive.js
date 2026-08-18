import { smoothScrollTo } from './smoothScroll.js';

export function initDeepdives() {
  document.querySelectorAll('.dd-head').forEach((head) => {
    head.addEventListener('click', () => {
      head.closest('.deepdive').classList.toggle('open');
    });
  });

  document.querySelectorAll('[data-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const section = document.getElementById('dd-' + btn.getAttribute('data-open'));
      if (!section) return;
      section.classList.add('open');
      setTimeout(() => smoothScrollTo(section, 1200), 80);
    });
  });
}
