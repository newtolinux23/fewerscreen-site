const card = document.getElementById('lead-card');
const btn = document.getElementById('lead-flip');
btn.addEventListener('click', () => {
  const back = card.classList.toggle('turned');
  card.querySelector('.front').setAttribute('aria-hidden', String(back));
  card.querySelector('.back').setAttribute('aria-hidden', String(!back));
  btn.textContent = back ? 'Turn it back to the lead' : 'Turn it over to see the pitch';
});
