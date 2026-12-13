/* FewerScreen · fewerscreen.com — small, dependency-free page script */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav: border on scroll + mobile menu ---------- */
  const nav = document.querySelector('.nav');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    const setOpen = (open) => {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  }

  /* ---------- Reveal on scroll (staggered within each group) ---------- */
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el) => {
    const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
    const i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', `${Math.min(i, 5) * 80}ms`);
  });

  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Load Autofill demo ---------- */
  const scenarios = {
    flagged: {
      subject: 'Urgent load: Atlanta, GA to Charlotte, NC',
      from: 'orders@peachtreefoods.example',
      pdf: 'BOL_Draft_774.pdf',
      excerpt: "Need a 53' Reefer (36°F) from our Atlanta warehouse to Charlotte Cold Storage Friday morning. 22 pallets. Exact weight still being scaled on the dock.",
      fields: [
        ['Origin', 'Atlanta, GA 30318'],
        ['Destination', 'Charlotte, NC 28208'],
        ['Equipment', "53' Reefer (36°F)"],
        ['Weight', 'Missing: broker to confirm', true],
        ['Pickup', 'Friday 07:00–10:00'],
        ['Attachment', 'BOL_Draft_774.pdf']
      ],
      summary: '5 fields filled · 1 missing detail flagged'
    },
    complete: {
      subject: 'Tender #4821: Chicago, IL to Dallas, TX (Dry Van)',
      from: 'dispatch@midwestpackaging.example',
      pdf: 'Tender_4821.pdf',
      excerpt: "Pickup tomorrow 08:00–12:00 at 2410 W Fulton St, Chicago IL. Deliver Thu 14:00 at 8800 Stemmons Fwy, Dallas TX. 38,400 lbs palletized cartons. 53' Dry Van. Ref PO-99214.",
      fields: [
        ['Origin', 'Chicago, IL 60612'],
        ['Destination', 'Dallas, TX 75247'],
        ['Equipment', "53' Dry Van"],
        ['Weight', '38,400 lbs'],
        ['Pickup', 'Tomorrow 08:00–12:00'],
        ['Attachment', 'Tender_4821.pdf']
      ],
      summary: 'All 6 fields ready for review'
    },
    multistop: {
      subject: '2-stop flatbed: Columbus, OH → Nashville → Memphis',
      from: 'logistics@buckeyesteel.example',
      pdf: 'RateReq_2091.pdf',
      excerpt: "48' Flatbed with tarps. Load Columbus OH Monday 06:00. Drop 1: Nashville TN Tue 09:00. Final: Memphis TN Tue 16:00. Total 44,200 lbs steel coils.",
      fields: [
        ['Origin', 'Columbus, OH 43228'],
        ['Stops', 'Nashville, TN → Memphis, TN'],
        ['Equipment', "48' Flatbed + tarps"],
        ['Weight', '44,200 lbs'],
        ['Pickup', 'Monday 06:00'],
        ['Attachment', 'RateReq_2091.pdf']
      ],
      summary: 'Both stops mapped · ready for review'
    }
  };

  const stage = document.getElementById('demo-stage');
  const sendBtn = document.getElementById('demo-send');
  const approveBtn = document.getElementById('demo-approve');
  const statusEl = document.getElementById('demo-status');
  const fieldsEl = document.getElementById('mock-fields');
  const tabs = document.querySelectorAll('[data-scenario]');
  const $ = (id) => document.getElementById(id);

  let current = 'flagged';
  let timers = [];
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, reducedMotion ? 0 : ms));

  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusEl.className = 'status' + (kind ? ` is-${kind}` : '');
  }

  function render(key) {
    clearTimers();
    current = key;
    const sc = scenarios[key];

    tabs.forEach((t) => {
      const on = t.dataset.scenario === key;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });

    $('mock-subject').textContent = sc.subject;
    $('mock-from').textContent = sc.from;
    $('mock-excerpt').textContent = sc.excerpt;
    $('mock-pdf').textContent = sc.pdf;

    fieldsEl.replaceChildren(...sc.fields.map(([label, value, missing]) => {
      const row = document.createElement('div');
      row.className = 'field-row' + (missing ? ' is-missing' : '');
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = '—';
      dd.dataset.value = value;
      row.append(dt, dd);
      return row;
    }));

    stage.classList.remove('is-flowing', 'is-filled', 'is-approved');
    sendBtn.disabled = false;
    approveBtn.disabled = true;
    approveBtn.textContent = 'Approve & create in Tai';
    setStatus('Waiting for the broker to click Send to Tai');
  }

  function send() {
    clearTimers();
    const sc = scenarios[current];
    sendBtn.disabled = true;
    stage.classList.remove('is-filled', 'is-approved');
    stage.classList.add('is-flowing');
    setStatus('Reading the email and PDF…', 'busy');

    fieldsEl.querySelectorAll('.field-row').forEach((row, i) => {
      row.classList.remove('is-populated');
      row.querySelector('dd').textContent = '—';
      later(() => {
        row.querySelector('dd').textContent = row.querySelector('dd').dataset.value;
        row.classList.add('is-populated');
      }, 350 + i * 140);
    });

    later(() => {
      stage.classList.remove('is-flowing');
      stage.classList.add('is-filled');
      const hasMissing = sc.fields.some((f) => f[2]);
      setStatus(sc.summary, hasMissing ? 'warn' : 'ready');
      approveBtn.disabled = false;
      sendBtn.disabled = false;
    }, 350 + sc.fields.length * 140 + 200);
  }

  function approve() {
    stage.classList.add('is-approved');
    approveBtn.disabled = true;
    approveBtn.textContent = 'Created in Tai ✓';
    setStatus('Shipment created with PDF attached · ready to post to Truckstop from Tai', 'done');
  }

  if (stage && sendBtn && approveBtn && statusEl && fieldsEl) {
    tabs.forEach((t) => t.addEventListener('click', () => render(t.dataset.scenario)));
    sendBtn.addEventListener('click', send);
    approveBtn.addEventListener('click', approve);
    render(current);

    // Play once automatically the first time the demo scrolls into view
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          setTimeout(() => { if (!stage.classList.contains('is-filled')) send(); }, 600);
        }
      }, { threshold: 0.45 });
      io.observe(stage);
    }
  }

  /* ---------- Hours-saved calculator ---------- */
  const loads = $('calc-loads');
  const mins = $('calc-mins');
  const people = $('calc-brokers');
  const CHECK_MIN = 1;   // a person still checks each filled-in load (matches the proposal)
  const WORKDAYS = 21;

  function paint(input) {
    const p = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty('--p', `${p}%`);
  }

  function recalc() {
    const l = +loads.value, m = +mins.value, n = +people.value;
    $('calc-loads-val').textContent = l;
    $('calc-mins-val').textContent = `${m} min`;
    $('calc-brokers-val').textContent = n;

    const monthly = l * n * WORKDAYS;
    const hours = Math.round((monthly * Math.max(m - CHECK_MIN, 0)) / 60);
    $('calc-hours').textContent = hours.toLocaleString();
    $('calc-days').textContent = (hours / 8).toFixed(1);
    $('calc-entries').textContent = monthly.toLocaleString();
    [loads, mins, people].forEach(paint);
  }

  if (loads && mins && people) {
    [loads, mins, people].forEach((el) => el.addEventListener('input', recalc));
    recalc();
  }

  /* ---------- Contact form → saved to Supabase (table public.fs_leads) ---------- */
  // The publishable key is public by design: row-level security only lets it INSERT into fs_leads.
  const LEADS_URL = 'https://yxpjitdqqodfyqxvwglv.supabase.co/rest/v1/fs_leads';
  const LEADS_KEY = 'sb_publishable_jibRZ8TZlJvnEJGABG_Vbg_GGYHUhcg';

  const form = $('pilot-form');
  const feedback = $('form-feedback');
  if (form && feedback) {
    const button = form.querySelector('button[type="submit"]');
    const SUBMIT_LABEL = 'Request a walkthrough';

    form.addEventListener('input', () => {
      if (button.disabled && button.textContent === 'Request sent ✓') {
        button.disabled = false;
        button.textContent = SUBMIT_LABEL;
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const get = (k) => String(d.get(k) || '').trim();

      // Bots fill the hidden "website" field; people never see it.
      if (get('website')) { form.reset(); feedback.textContent = 'Thanks! We\'ll be in touch within one business day.'; return; }

      const lead = {
        name: get('name').slice(0, 120),
        company: get('company').slice(0, 160) || null,
        email: get('email').slice(0, 254),
        notes: ([get('industry') && `Industry: ${get('industry')}`, get('notes')].filter(Boolean).join('\n')).slice(0, 4000) || null,
        page: location.href.slice(0, 500),
        user_agent: navigator.userAgent.slice(0, 500)
      };

      button.disabled = true;
      button.textContent = 'Sending…';
      feedback.className = 'form-feedback';
      feedback.textContent = '';

      const ctrl = new AbortController();
      const timeoutId = setTimeout(() => ctrl.abort(), 10000);
      try {
        const res = await fetch(LEADS_URL, {
          method: 'POST',
          headers: {
            apikey: LEADS_KEY,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify(lead),
          signal: ctrl.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        form.reset();
        feedback.className = 'form-feedback is-ok';
        feedback.textContent = `Thanks, ${lead.name.split(' ')[0]}! We got your request and will reply within one business day.`;
        button.textContent = 'Request sent ✓';
      } catch (err) {
        feedback.className = 'form-feedback is-error';
        const mailLink = document.createElement('a');
        mailLink.href = 'mailto:hello@fewerscreen.com';
        mailLink.textContent = 'hello@fewerscreen.com';
        feedback.replaceChildren(
          document.createTextNode('Sorry, that didn\'t go through. Please try again, or email us at '),
          mailLink,
          document.createTextNode('.')
        );
        button.disabled = false;
        button.textContent = SUBMIT_LABEL;
      } finally {
        clearTimeout(timeoutId);
      }
    });
  }
})();

/* Jump bar: highlight the offering in view */
(() => {
  const links = [...document.querySelectorAll('.jump')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.flatMap((a) => [[a.getAttribute('href').slice(1), a], ...(a.dataset.also ? a.dataset.also.split(' ').map((id) => [id, a]) : [])]));
  const seen = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
    let best = null, top = 0;
    seen.forEach((r, id) => { if (r > top) { top = r; best = id; } });
    links.forEach((a) => a.classList.toggle('is-active', a === byId.get(best)));
    const act = byId.get(best);
    if (act) { const bar = act.parentElement; const x = act.offsetLeft - bar.clientWidth / 2 + act.clientWidth / 2; bar.scrollTo({ left: Math.max(0, x), behavior: 'smooth' }); }
  }, { rootMargin: '-140px 0px -40% 0px', threshold: [0, .1, .25, .5, .75, 1] });
  byId.forEach((a, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();
