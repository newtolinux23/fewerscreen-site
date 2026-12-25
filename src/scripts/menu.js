const b = document.getElementById('menu-btn');
const n = document.getElementById('nav');
const set = (open) => { b.setAttribute('aria-expanded', String(open)); n.classList.toggle('open', open); };
b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && n.classList.contains('open')) { set(false); b.focus(); }
});
n.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
