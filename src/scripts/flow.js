const $ = (id) => document.getElementById(id);
const say = (t) => { $('flow-say').textContent = t; };
const vals = [...document.querySelectorAll('#flow [data-v]')];
const weight = () => Number($('lbs').value.replace(/,/g, ''));
let done = false;
$('send').addEventListener('click', () => {
  if (done) { // start over
    done = false; vals.forEach((d) => { d.textContent = 'Waiting'; d.classList.remove('in'); });
    $('lbs').value = ''; $('lbs').disabled = true; $('approve').disabled = true; $('flow').className = 'flow';
    $('send').textContent = 'Send to Tai'; $('ts-text').textContent = 'The load is ready to post here once it’s approved in Tai.';
    say('Press “Send to Tai” to run it again.'); return;
  }
  vals.forEach((d) => { d.textContent = d.dataset.v; d.classList.add('in'); });
  $('flow').classList.add('sent'); $('send').disabled = true;
  $('lbs').disabled = false; $('lbs').focus({ preventScroll: true });
  say('The email didn’t give a weight, so your broker adds it. Type any weight.');
});
$('lbs').addEventListener('input', () => { $('approve').disabled = !(weight() > 0); });
$('approve').addEventListener('click', () => {
  done = true; $('flow').classList.add('ok');
  $('lbs').disabled = true; $('approve').disabled = true;
  $('send').disabled = false; $('send').textContent = 'Start over';
  $('ts-text').textContent = 'Atlanta to Charlotte is ready. Your broker posts it from inside Tai, the same way as today.';
  say('Load approved. Nobody retyped it.');
});
