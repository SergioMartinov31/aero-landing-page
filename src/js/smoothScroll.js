export function smoothScrollTo(el, duration = 1200) {
  const startY = window.pageYOffset;
  const endY = startY + el.getBoundingClientRect().top;
  const startTime = performance.now();
  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    window.scrollTo({ top: startY + (endY - startY) * ease, left: 0 });
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

export function initScrollButtons() {
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const el = document.querySelector(btn.getAttribute('data-scroll'));
      if (el) smoothScrollTo(el, 900);
    });
  });
}
