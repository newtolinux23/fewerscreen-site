const form = document.getElementById('cform');
const say = document.getElementById('f-say');
const button = form.querySelector('button');
const need = document.getElementById('f-need');
const about = new URLSearchParams(location.search).get('about');
if (about && [...need.options].some((o) => o.value === about)) need.value = about;
const selected = document.getElementById('selected-product');
const updateInterest = () => {
  const value = need.value;
  selected.hidden = !value || value === 'Not sure yet';
  selected.textContent = selected.hidden ? '' : `Your interest: ${value}`;
};
need.addEventListener('change', updateInterest);
form.addEventListener('reset', () => requestAnimationFrame(updateInterest));
updateInterest();

const tell = (text, tone = '') => { say.textContent = text; say.className = `full say ${tone}`; };

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const v = (k) => String(data.get(k) || '').trim();
  tell('');
  if (!v('name')) { tell('Add your name so I know who to ask for.', 'bad'); document.getElementById('f-name').focus(); return; }
  if (!/^\S+@\S+\.\S+$/.test(v('email'))) { tell('Check the email address. It should look like name@company.com.', 'bad'); document.getElementById('f-email').focus(); return; }
  if (v('website')) { form.reset(); tell('Request sent.'); return; } // spam trap
  if (!/(^|\.)fewerscreen\.com$/.test(location.hostname)) { tell('This is a preview, so nothing was sent. The form sends once the site is live.'); return; }
  button.disabled = true; button.textContent = 'Sending';
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 10000);
  try {
    // Publishable key: it can only add a row to fs_leads.
    const res = await fetch('https://yxpjitdqqodfyqxvwglv.supabase.co/rest/v1/fs_leads', {
      method: 'POST', signal: stop.signal,
      headers: { apikey: 'sb_publishable_jibRZ8TZlJvnEJGABG_Vbg_GGYHUhcg', 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: v('name'), company: v('company') || null, email: v('email'),
        page: location.href.slice(0, 500), user_agent: navigator.userAgent.slice(0, 500),
        notes: [`About: ${v('need')}`, v('phone') && `Phone: ${v('phone')}`, v('notes')].filter(Boolean).join('\n').slice(0, 4000),
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    form.reset(); tell('Request sent. I’ll get back to you within one business day.', 'good');
  } catch {
    tell('The request did not go through. Please email rob@fewerscreen.com.', 'bad');
  } finally {
    clearTimeout(timer); button.disabled = false; button.textContent = 'Request a walkthrough';
  }
});
