const TILT_BASE = 'rotateX(6deg) rotateY(0deg) scale(1.02)';
const TILT_ANGLE = 1.5;
const TILT_HOLD_MS = 260;

export function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach((frame) => {
    const imgs = frame.querySelectorAll('.shot-body img');
    const dots = frame.querySelectorAll('.shot-dots span');
    const captionEl = frame.querySelector('.shot-caption');
    const captions = captionEl.getAttribute('data-captions').split(',');
    const tilt = frame.querySelector('.shot-tilt');
    let idx = 0;

    function render() {
      imgs.forEach((img) => img.classList.toggle('active', +img.getAttribute('data-idx') === idx));
      dots.forEach((d) => d.classList.toggle('active', +d.getAttribute('data-idx') === idx));
      captionEl.textContent = captions[idx];
    }

    function go(dir) {
      idx = (idx + 1) % imgs.length;
      tilt.style.transform = `rotateX(6deg) rotateY(${dir * TILT_ANGLE}deg) scale(1.02)`;
      render();
      setTimeout(() => { tilt.style.transform = TILT_BASE; }, TILT_HOLD_MS);
    }

    frame.querySelector('.shot-prev').addEventListener('click', () => go(-1));
    frame.querySelector('.shot-next').addEventListener('click', () => go(1));
    render();
  });
}
