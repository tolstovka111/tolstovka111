/* ===================================================================
   nysha4real.com — 2010s interactions
   =================================================================== */

/* ---------- 1. Dodging header title ---------- */
(function () {
  const header = document.querySelector('header');
  const dodge = document.getElementById('dodge');
  if (!header || !dodge) return;

  document.addEventListener('mousemove', (e) => {
    const r = dodge.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    // only react while the cursor is near the header row
    if (Math.hypot(dx, dy) < r.width / 2 + 80) {
      const hb = header.getBoundingClientRect();
      const maxShift = Math.max(0, (hb.width - r.width) / 2 - 12);
      const dir = dx > 0 ? -1 : 1;               // flee away from the cursor
      let tx = dir * maxShift * (0.55 + Math.random() * 0.45);
      tx = Math.max(-maxShift, Math.min(maxShift, tx));
      dodge.style.transform = `translateX(${tx}px) rotate(${dir * 3}deg)`;
    }
  });
  // reset toward center when the cursor leaves the header
  header.addEventListener('mouseleave', () => {
    dodge.style.transform = 'translateX(0)';
  });
})();

/* ---------- 2. Floating meme decor ---------- */
(function () {
  const layer = document.getElementById('floaters');
  if (!layer) return;
  const memes = [
    'epicface.png', 'trollface.png', 'lolface.png', 'dealwithit.png',
    'creeper.png', 'dirtblock.png', 'awesome-shades.png', 'pixeltex.png',
    'scared.png', 'chibi-troll.png', 'soundcloud-icon.png'
  ];
  const N = 16;
  for (let i = 0; i < N; i++) {
    const img = document.createElement('img');
    img.className = 'floater';
    img.src = 'assets/img/' + memes[i % memes.length];
    img.alt = '';
    const size = 50 + Math.random() * 90;
    img.style.width = size + 'px';
    img.style.left = Math.random() * 96 + 'vw';
    img.style.top = Math.random() * 92 + 'vh';
    img.style.animationDuration = (5 + Math.random() * 9) + 's';
    img.style.animationDelay = (-Math.random() * 8) + 's';
    img.style.opacity = 0.55 + Math.random() * 0.4;
    layer.appendChild(img);
  }
})();

/* ---------- 3. Sparkle cursor trail ---------- */
(function () {
  const chars = ['✦', '★', '✧', '♥', '☆', '✿'];
  const colors = ['#ff00e6', '#00ffff', '#39ff14', '#fff600', '#7a00ff'];
  let last = 0;
  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - last < 45) return;      // throttle
    last = now;
    const s = document.createElement('span');
    s.textContent = chars[(Math.random() * chars.length) | 0];
    s.style.cssText =
      `position:fixed;left:${e.clientX}px;top:${e.clientY}px;z-index:9999;` +
      `pointer-events:none;font-size:${12 + Math.random() * 14}px;` +
      `color:${colors[(Math.random() * colors.length) | 0]};` +
      `text-shadow:0 0 4px #000;transition:all .8s ease-out;transform:translate(-50%,-50%)`;
    document.body.appendChild(s);
    requestAnimationFrame(() => {
      s.style.top = (e.clientY + 40) + 'px';
      s.style.opacity = '0';
      s.style.fontSize = '4px';
    });
    setTimeout(() => s.remove(), 850);
  });
})();

/* ---------- 4. Visitor counter (fake, persisted) ---------- */
(function () {
  const el = document.getElementById('counter');
  if (!el) return;
  let n = parseInt(localStorage.getItem('n4r_hits') || '', 10);
  if (!n) n = 420690 + ((Math.random() * 5000) | 0);
  n += 1;
  localStorage.setItem('n4r_hits', String(n));
  el.textContent = String(n).padStart(7, '0');
})();

/* ---------- 5. Music toggle (drop assets/audio/bg.mp3 to enable) ---------- */
(function () {
  const btn = document.getElementById('music-btn');
  if (!btn) return;
  const audio = new Audio('assets/audio/bg.mp3');
  audio.loop = true;
  let on = false;
  btn.addEventListener('click', () => {
    on = !on;
    if (on) {
      audio.play().catch(() => {});
      btn.textContent = '♪ MUSIC: ON';
    } else {
      audio.pause();
      btn.textContent = '♪ MUSIC: OFF';
    }
  });
})();
