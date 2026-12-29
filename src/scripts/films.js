// Films are silent and start by themselves whenever they are on screen. Only the visitor's own tap on the button stops one.
const phone = matchMedia('(max-width: 700px)');
const films = [...document.querySelectorAll('.film')].map((el) => ({ el, v: el.querySelector('video'), b: el.querySelector('button'), off: false, seen: false }));
// Some Linux browsers cannot play MP4, so every film also has a WebM copy.
let ext = document.createElement('video').canPlayType('video/mp4; codecs="avc1.640028"') ? '.mp4' : '.webm';
const pick = (f) => ((phone.matches && f.el.dataset.filmPhone) || f.el.dataset.film).replace(/\.mp4$/, ext);
const label = (f) => { f.b?.setAttribute('aria-label', f.off ? 'Play video' : 'Pause video'); f.el.classList.toggle('off', f.off); };
const sync = (f) => {
  label(f);
  if (!f.seen || f.off || document.hidden) { f.v.pause(); return; }
  const src = pick(f);
  if (f.v.getAttribute('src') !== src) { f.el.classList.remove('on'); f.v.muted = true; f.v.setAttribute('src', src); }
  // A refused or interrupted start is not a pause: it is tried again below.
  f.v.play().catch(() => {});
};
const all = () => films.forEach(sync);
const near = new IntersectionObserver((es) => es.forEach((e) => { const f = films.find((x) => x.el === e.target); f.seen = e.isIntersecting; sync(f); }), { threshold: 0.15 });
films.forEach((f) => {
  f.v.muted = true;
  f.v.addEventListener('playing', () => f.el.classList.add('on'));
  f.v.addEventListener('canplay', () => { if (f.v.paused) sync(f); });
  f.v.addEventListener('error', () => { if (f.v.getAttribute('src')?.endsWith('.mp4')) { ext = '.webm'; sync(f); } });
  f.b?.addEventListener('click', () => { f.off = !f.off; sync(f); });
  near.observe(f.el);
});
phone.addEventListener('change', all);
document.addEventListener('visibilitychange', all);
addEventListener('pageshow', all);
// If the browser blocks autoplay, the first touch, click or key anywhere starts the films.
['pointerup', 'keydown'].forEach((t) => addEventListener(t, (e) => { if (!e.target.closest?.('.film-btn')) films.forEach((f) => { if (f.v.paused) sync(f); }); }, { passive: true }));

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
