// Films play only while on screen. With reduced motion or data saver on, they wait for a tap.
const wait = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
const phone = matchMedia('(max-width: 700px)');
const films = [...document.querySelectorAll('.film')].map((el) => ({ el, v: el.querySelector('video'), b: el.querySelector('button'), off: Boolean(wait), seen: false }));
const pick = (f) => (phone.matches && f.el.dataset.filmPhone) || f.el.dataset.film;
const sync = (f) => {
  if (f.seen && !f.off) {
    const src = pick(f);
    if (f.v.getAttribute('src') !== src) { f.el.classList.remove('on'); f.v.muted = true; f.v.setAttribute('src', src); }
    f.v.play().catch(() => { f.off = true; label(f); });
  } else f.v.pause();
  label(f);
};
const label = (f) => { f.b?.setAttribute('aria-label', f.off ? 'Play video' : 'Pause video'); f.el.classList.toggle('off', f.off); };
const near = new IntersectionObserver((es) => es.forEach((e) => { const f = films.find((x) => x.el === e.target); f.seen = e.isIntersecting; sync(f); }), { threshold: 0.15 });
films.forEach((f) => {
  f.v.addEventListener('playing', () => f.el.classList.add('on'));
  f.b?.addEventListener('click', () => { f.off = !f.off; sync(f); });
  label(f); near.observe(f.el);
});
phone.addEventListener('change', () => films.forEach(sync));

// The Terminal Ops story moves one step at a time as you scroll.
const story = document.querySelector('.story');
if (story) {
  const go = () => {
    const r = story.getBoundingClientRect();
    const p = Math.max(0, Math.min(0.999, -r.top / (r.height - innerHeight)));
    story.dataset.step = String(Math.floor(p * 3));
  };
  let q = false;
  const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; go(); }); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); go();
}
