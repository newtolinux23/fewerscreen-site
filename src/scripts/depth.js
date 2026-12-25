// Turns [data-tilt] items in 3D as the page scrolls and as the mouse moves.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const items = [...document.querySelectorAll('[data-tilt]')].map((el) => ({ el, base: Number(el.dataset.tilt), x: 0, y: 0, on: false }));
let queued = false;
const draw = () => {
  queued = false;
  for (const i of items) {
    if (!i.on) continue;
    const r = i.el.parentElement.getBoundingClientRect();
    const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
    i.el.style.setProperty('--ry', `${(i.base * (0.45 + Math.abs(p) * 0.9) + i.x * 9).toFixed(2)}deg`);
    i.el.style.setProperty('--rx', `${(5 + p * 14 - i.y * 7).toFixed(2)}deg`);
  }
};
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
if (!calm) {
  const see = new IntersectionObserver((es) => {
    es.forEach((e) => { items.find((i) => i.el.parentElement === e.target).on = e.isIntersecting; });
    ask();
  }, { rootMargin: '15%' });
  items.forEach((i) => {
    const box = i.el.parentElement;
    see.observe(box);
    if (!mouse) return;
    box.addEventListener('pointermove', (e) => {
      const r = box.getBoundingClientRect();
      i.x = (e.clientX - r.left) / r.width - 0.5; i.y = (e.clientY - r.top) / r.height - 0.5; ask();
    });
    box.addEventListener('pointerleave', () => { i.x = 0; i.y = 0; ask(); });
  });
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
}
