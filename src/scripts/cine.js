// Scroll is the camera: it dissolves between shots, pushes in, lifts the app into view and moves the clock.
const reel = document.querySelector('.reel');
if (reel) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = (x, a, b) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
  const clock = reel.querySelector('.clock');
  let end = 0;
  const shots = [...reel.querySelectorAll('.shot')].map((el) => {
    const s = { el, at: end, len: Number(el.dataset.len), cam: el.querySelector('.cam'), ttl: el.querySelector('.ttl'), app: el.querySelector('.app'), scr: el.querySelector('.app .screen') };
    end += s.len; return s;
  });
  const total = shots.at(-1).at + 0.35;
  reel.classList.add('live');
  // The time of day in each shot, in minutes. It runs fast during the dissolve to the next one.
  const hours = [[330, 345], [350, 385], [700, 745], [1035, 1070], [1140, 1175], [1260, 1260]];
  let vh = innerHeight, shown = '';
  const size = () => { vh = reel.querySelector('.stage').clientHeight; reel.style.height = `${(total + 1) * vh}px`; reel.querySelector('.jump').style.top = `${(shots[1].at + 0.15) * vh}px`; draw(); };
  const draw = () => {
    document.body.classList.toggle('past', reel.getBoundingClientRect().bottom < 72);
    const y = -reel.getBoundingClientRect().top / vh, soft = calm.matches;
    shots.forEach((s, i) => {
      const u = y - s.at, next = shots[i + 1], cover = next ? ease(y, next.at - 0.35, next.at + 0.1) : 0;
      const on = i === 0 ? 1 : ease(u, -0.35, 0.1);
      const near = on > 0.001 && cover < 1;
      s.el.classList.toggle('near', near);
      s.el.style.opacity = near ? on : 0;
      s.el.style.zIndex = i;
      if (!near) { s.app?.classList.remove('up'); return; }
      const up = s.app ? ease(u, 0.95, 1.6) : 0;
      const push = i === 0 ? ease(u, 0.1, s.len + 0.1) * 1.1 : clamp((u + 0.35) / (s.len + 0.35)) * 0.2;
      const gone = s.app ? ease(u, s.len - 0.55, s.len - 0.25) : 0;
      s.cam.style.setProperty('--z', soft ? 1 : 1 + push);
      s.cam.style.setProperty('--dim', 1 - up * (1 - gone) * 0.72);
      const out = i === 0 ? ease(u, 0.35, 0.95) : s.app ? ease(u, 0.75, 1.15) : 0;
      s.ttl.style.opacity = 1 - out;
      s.ttl.style.transform = soft ? 'none' : `translateY(${(1 - on) * 60 - out * 70}px)`;
      if (s.app) {
        s.app.classList.toggle('up', up > 0.001 && gone < 1);
        s.app.style.opacity = clamp(up * 1.6) * (1 - gone);
        s.scr.style.transform = soft ? 'none' : `translateY(${(1 - up) * 46}%) rotateX(${(1 - up) * 46}deg) scale(${0.82 + up * 0.18})`;
      }
    });
    let i = shots.findLastIndex((s) => y >= s.at); if (i < 0) i = 0;
    const v = y - shots[i].at, len = shots[i].len, [from, to] = hours[i], next = hours[i + 1];
    const m = Math.round((from + (to - from) * clamp(v / (len - 0.35)) + (next ? (next[0] - to) * ease(v, len - 0.35, len) : 0)) / 5) * 5;
    const h = Math.floor(m / 60), label = `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
    if (label !== shown) clock.textContent = shown = label;
  };
  let q = false;
  const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; draw(); }); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', size); calm.addEventListener('change', draw);
  // Tabbing to a link brings its shot into view.
  reel.addEventListener('focusin', (e) => { const s = shots.find((x) => x.el.contains(e.target)); if (s && e.target.matches(':focus-visible')) { const to = s.at + (s.app?.contains(e.target) ? 1.8 : 0.25); if (Math.abs(-reel.getBoundingClientRect().top / vh - to) > 0.8) scrollTo(0, scrollY + reel.getBoundingClientRect().top + to * vh); } });
  size();
  if (location.hash === '#products') reel.querySelector('.jump').scrollIntoView();
}
