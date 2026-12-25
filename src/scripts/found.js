const box = document.getElementById('found');
const btns = [...box.querySelectorAll('[data-set]')];
btns.forEach((b) => b.addEventListener('click', () => {
  box.dataset.site = b.dataset.set;
  btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  box.querySelector('.no').setAttribute('aria-hidden', String(b.dataset.set !== 'no'));
  box.querySelector('.yes').setAttribute('aria-hidden', String(b.dataset.set !== 'yes'));
}));
