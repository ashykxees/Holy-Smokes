// ============================================================
//  TIP-OFF — edit these values to update the /tipoff page.
//  start / end: ISO date-time with the Eastern offset (-05:00).
//  logo: path to the tournament logo (e.g. "/assets/tipoff-logo.png"),
//        or "" to show the built-in basketball graphic.
// ============================================================
const TIPOFF = {
  start: "2026-12-11T15:30:00-05:00",
  end: "2026-12-12T19:00:00-05:00",
  logo: "",
  days: [
    {
      day: "Friday",
      date: "December 11",
      time: "Tip-off at 3:30 PM",
      description: "Opening round. We fire up the smoker the moment the first ball goes up.",
    },
    {
      day: "Saturday",
      date: "December 12",
      time: "All day until around 7:00 PM",
      description: "Championship Saturday. Grab a plate between games and stay for the finals.",
    },
  ],
};
// ============================================================

(function initTipoff() {
  const start = new Date(TIPOFF.start).getTime();
  const end = new Date(TIPOFF.end).getTime();

  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  if (TIPOFF.logo) {
    const logo = document.getElementById('tipoff-logo');
    const ball = document.getElementById('tipoff-ball');
    logo.src = TIPOFF.logo;
    logo.classList.remove('hidden');
    ball.classList.add('hidden');
  }

  const days = document.getElementById('tipoff-days');
  days.innerHTML = TIPOFF.days.map((d, i) => `
    <div class="day-card">
      <div class="day-card-number">${String(i + 1).padStart(2, '0')}</div>
      <p class="uppercase tracking-[0.2em] text-xs font-bold text-hoop mb-2">Day ${i + 1}</p>
      <h3 class="font-display text-3xl md:text-4xl mb-1">${esc(d.day)}</h3>
      <p class="font-semibold text-hs-green mb-4">${esc(d.date)} &bull; ${esc(d.time)}</p>
      <p class="text-gray-700 leading-relaxed">${esc(d.description)}</p>
    </div>`).join('');

  const els = {
    countdown: document.getElementById('countdown'),
    live: document.getElementById('countdown-live'),
    over: document.getElementById('countdown-over'),
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };

  const pad = n => String(n).padStart(2, '0');

  function showOnly(el) {
    [els.countdown, els.live, els.over].forEach(x => x.classList.toggle('hidden', x !== el));
  }

  let timer = null;

  function tick() {
    const now = Date.now();

    if (now >= end) {
      showOnly(els.over);
      clearInterval(timer);
      return;
    }

    if (now >= start) {
      showOnly(els.live);
      return;
    }

    showOnly(els.countdown);
    const total = Math.floor((start - now) / 1000);
    els.days.textContent = pad(Math.floor(total / 86400));
    els.hours.textContent = pad(Math.floor((total % 86400) / 3600));
    els.minutes.textContent = pad(Math.floor((total % 3600) / 60));
    els.seconds.textContent = pad(total % 60);
  }

  tick();
  timer = setInterval(tick, 1000);
})();
