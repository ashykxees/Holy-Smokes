// ============================================================
//  TIP-OFF — edit these values to update the /tipoff page.
//  Each day: start = when we start serving (ISO date-time, Eastern -05:00),
//            end = when the page stops saying "serving now" for that day.
//  The countdown always points at the next day's start.
//  logo: path to the tournament logo (e.g. "/assets/tipoff-logo.png"),
//        or "" to show the built-in basketball graphic.
// ============================================================
const TIPOFF = {
  logo: "",
  days: [
    {
      day: "Friday",
      date: "December 11",
      time: "3:00 PM until sellout",
      start: "2026-12-11T15:00:00-05:00",
      end: "2026-12-11T23:59:00-05:00",
      description: "Opening round. We fire up the smoker the moment the first ball goes up.",
    },
    {
      day: "Saturday",
      date: "December 12",
      time: "12:00 PM until sellout",
      start: "2026-12-12T12:00:00-05:00",
      end: "2026-12-12T23:59:00-05:00",
      description: "Championship Saturday. Grab a plate between games and stay for the finals.",
    },
  ],
};
// ============================================================

(function initTipoff() {
  const windows = TIPOFF.days.map(d => ({
    start: new Date(d.start).getTime(),
    end: new Date(d.end).getTime(),
  }));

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
      <p class="font-semibold text-hs-green mb-3">${esc(d.date)} &bull; ${esc(d.time)}</p>
      <span class="stock-pill mb-4">Limited Stock</span>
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

    if (windows.some(w => now >= w.start && now < w.end)) {
      showOnly(els.live);
      return;
    }

    const next = windows.find(w => now < w.start);
    if (!next) {
      showOnly(els.over);
      clearInterval(timer);
      return;
    }

    showOnly(els.countdown);
    const total = Math.floor((next.start - now) / 1000);
    els.days.textContent = pad(Math.floor(total / 86400));
    els.hours.textContent = pad(Math.floor((total % 86400) / 3600));
    els.minutes.textContent = pad(Math.floor((total % 3600) / 60));
    els.seconds.textContent = pad(total % 60);
  }

  tick();
  timer = setInterval(tick, 1000);
})();
