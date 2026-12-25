const stage = document.getElementById('stage');
const flip = document.getElementById('flip');
const picks = [...stage.querySelectorAll('[data-pick]')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
const set = (state) => {
  stage.dataset.state = state;
  flip.textContent = state === 'one' ? 'Show all the screens' : 'Make it one screen';
};
const play = () => {
  clearTimeout(timer);
  if (calm) return set('one');
  set('many');
  timer = setTimeout(() => set('one'), 2200);
};
flip.addEventListener('click', () => {
  clearTimeout(timer);
  set(stage.dataset.state === 'one' ? 'many' : 'one');
});
picks.forEach((b) => b.addEventListener('click', () => {
  picks.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  stage.querySelectorAll('.scene').forEach((s) => { s.hidden = s.dataset.scene !== b.dataset.pick; });
  play();
}));
// Wait until the scene is on screen, so phone visitors see it happen.
if (!calm) set('many');
const seen = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { seen.disconnect(); if (stage.dataset.state === 'many') play(); }
}, { threshold: 0.35 });
seen.observe(stage);
