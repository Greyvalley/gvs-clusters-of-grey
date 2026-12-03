/* Clusters of Grey - site scripts (no dependencies) */

/* ---------- Mobile menu ---------- */
(() => {
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  const set = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close ✕' : 'Menu ☰'; };
  btn.addEventListener('click', () => set(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  window.addEventListener('resize', () => { if (window.innerWidth >= 760) set(false); });
})();

/* ---------- Juke Box ---------- */
(() => {
  // KAI: To add/remove/reorder songs, edit this list. Put the MP3 in assets/audio/.
  // `secs` is a fallback length shown before the file loads; the real length is read from the file.
  const TRACKS = [
    { title: 'One Last Sea of Orange',       src: 'assets/audio/one-last-sea-of-orange.mp3',    secs: 67.5, spotify: 'https://open.spotify.com/track/3YN00iEcteXZdOZ9awJTVY' },
    { title: 'Thunder Under Stone',          src: 'assets/audio/thunder-under-stone.mp3',       secs: 39.9, spotify: 'https://open.spotify.com/track/15AQiczxFVzZ9eaalplgvD' },
    { title: 'Where the Light Finds You',    src: 'assets/audio/where-the-light-finds-you.mp3', secs: 58, spotify: 'https://open.spotify.com/track/5bPYmIYoK6RIUHgTBOV56C' },
    { title: 'Taste of Life',                src: 'assets/audio/taste-of-life.mp3',             secs: 65 },
    { title: 'Mule Kick Moon (Hoodoo Hood)', src: 'assets/audio/mule-kick-moon.mp3',            secs: 34.3 },
  ];
  const BARS = 48;
  const $ = id => document.getElementById(id);
  const fmt = s => { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const pad = n => String(n).padStart(2, '0');

  const audio = new Audio();
  audio.preload = 'metadata';
  let i = 0, playing = false;

  // Build bars
  const barsEl = $('bars');
  const bars = Array.from({ length: BARS }, (_, k) => {
    const h = 0.25 + 0.75 * Math.abs(Math.sin(k * 1.7) * Math.cos(k * 0.45));
    const wrap = document.createElement('div'); wrap.className = 'bar-wrap';
    const b = document.createElement('div'); b.className = 'bar';
    b.style.height = Math.round(h * 100) + '%';
    b.style.setProperty('--d', (0.8 + (k % 5) * 0.15) + 's');
    b.style.setProperty('--dl', ((k % 7) * 0.08) + 's');
    wrap.appendChild(b); barsEl.appendChild(wrap);
    return b;
  });

  // Build track list
  const list = $('trackList');
  const rows = TRACKS.map((t, k) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'track-btn';
    btn.innerHTML = `<span class="num"></span><span class="ttl"></span><span class="len"></span>`;
    btn.querySelector('.ttl').textContent = t.title;
    btn.querySelector('.len').textContent = fmt(t.secs);
    btn.addEventListener('click', () => k === i ? toggle() : load(k, true));
    li.appendChild(btn); list.appendChild(li);
    // read real duration of each file for the list
    const probe = new Audio(); probe.preload = 'metadata'; probe.src = t.src;
    probe.addEventListener('loadedmetadata', () => { t.secs = probe.duration; btn.querySelector('.len').textContent = fmt(t.secs); if (k === i) $('length').textContent = fmt(t.secs); });
    return btn;
  });

  function render() {
    const t = TRACKS[i];
    $('status').textContent = playing ? '● Now playing' : 'Paused';
    $('counter').textContent = `${pad(i + 1)} / ${pad(TRACKS.length)}`;
    $('nowTitle').textContent = t.title;
    const sp = $('spotifyLink');
    if (t.spotify) { sp.href = t.spotify; sp.hidden = false; } else { sp.hidden = true; }
    $('length').textContent = fmt(t.secs);
    $('playBtn').textContent = playing ? '❚❚ Pause' : '▶ Play';
    barsEl.classList.toggle('playing', playing);
    rows.forEach((r, k) => {
      r.classList.toggle('active', k === i);
      r.querySelector('.num').textContent = k === i && playing ? '▶' : pad(k + 1);
    });
    progress();
  }
  function progress() {
    const pct = audio.currentTime / (TRACKS[i].secs || 1);
    $('elapsed').textContent = fmt(audio.currentTime || 0);
    bars.forEach((b, k) => b.classList.toggle('on', k / BARS < pct));
  }
  function load(k, play) {
    i = k; audio.src = TRACKS[k].src;
    if (play) audio.play().then(() => { playing = true; render(); }).catch(() => { playing = false; render(); });
    else { audio.pause(); playing = false; }
    render();
  }
  function go(d, auto) {
    const n = (i + d + TRACKS.length) % TRACKS.length;
    if (auto && n === 0) return load(0, false); // stop after the last track
    load(n, auto ? true : playing);
  }
  function toggle() {
    if (playing) { audio.pause(); playing = false; render(); }
    else audio.play().then(() => { playing = true; render(); }).catch(() => {});
  }

  audio.addEventListener('timeupdate', progress);
  audio.addEventListener('ended', () => go(1, true));
  $('playBtn').addEventListener('click', toggle);
  $('prevBtn').addEventListener('click', () => go(-1));
  $('nextBtn').addEventListener('click', () => go(1));
  load(0, false);
})();

/* ---------- SUBSCRIBE ---------- */
(() => {
  // KAI: Uses FormSubmit (https://formsubmit.co) - free, no account. Each signup is emailed to the address below.
  // It ONLY works on the live site (not when opening index.html from your computer).
  // TODO after the site is live:
  //   1) Submit one test signup on the live site.
  //   2) Open the "Activate Form" email from FormSubmit at sgmfarook@gmail.com (check spam) and click the link.
  //   3) FormSubmit then gives a random alias (e.g. https://formsubmit.co/ajax/abc123...). Replace FORM_ENDPOINT
  //      below with it so the real email address isn't visible in the page source.
  //   4) Submit another test - it should arrive as "New Clusters of Grey subscriber".
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/sgmfarook@gmail.com';

  const form = document.getElementById('subForm');
  const thanks = document.getElementById('subThanks');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('subEmail').value;
    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, _subject: 'New Clusters of Grey subscriber', _template: 'table' }),
    }).catch(() => {});
    form.hidden = true; thanks.hidden = false;
  });
})();
