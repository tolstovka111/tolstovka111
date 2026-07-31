/* ================================================================
   www.nysha4real.com — old web build. Без анимаций.
   ================================================================ */

/* ================================================================
   СПИСОК ТРЕКОВ  <-- ЗАПОЛНЯЕТСЯ ЗДЕСЬ, БОЛЬШЕ НИГДЕ НЕ ТРОГАТЬ
   ----------------------------------------------------------------
   title — название трека (как на SoundCloud)
   url   — ссылка на трек на SoundCloud (кнопка [SC])
   file  — mp3 в папке assets/audio/ для проигрывания прямо на сайте.
           Если файла нет — трек всё равно в списке, кнопка [SC] работает.
   ================================================================ */
const TRACKS = [
  { title: "трек 1 — название",  url: "https://soundcloud.com/nysha4real", file: "assets/audio/01.mp3" },
  { title: "трек 2 — название",  url: "https://soundcloud.com/nysha4real", file: "assets/audio/02.mp3" },
  { title: "трек 3 — название",  url: "https://soundcloud.com/nysha4real", file: "assets/audio/03.mp3" },
  { title: "трек 4 — название",  url: "https://soundcloud.com/nysha4real", file: "assets/audio/04.mp3" },
  { title: "трек 5 — название",  url: "https://soundcloud.com/nysha4real", file: "assets/audio/05.mp3" }
];

/* ================================================================
   1. Убегающая надпись в хедере (без плавности — резко, по-старому)
   ================================================================ */
(function () {
  const head = document.querySelector('header.head');
  const dodge = document.getElementById('dodge');
  if (!head || !dodge) return;

  document.addEventListener('mousemove', function (e) {
    const r = dodge.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    if (Math.abs(dy) < r.height / 2 + 60 && Math.abs(dx) < r.width / 2 + 90) {
      const hb = head.getBoundingClientRect();
      const room = Math.max(0, hb.width - r.width);
      const dir = dx > 0 ? -1 : 1;                 // убегаем от курсора
      let tx = dir * room * (0.6 + Math.random() * 0.4);
      tx = Math.max(-room, Math.min(room, tx));
      dodge.style.transform = 'translateX(' + Math.round(tx) + 'px)';
    }
  });

  head.addEventListener('mouseleave', function () {
    dodge.style.transform = 'translateX(0)';
  });
})();

/* ================================================================
   2. Плеер
   ================================================================ */
(function () {
  const listEl = document.getElementById('tracklist');
  if (!listEl) return;

  const titleEl = document.getElementById('np-title');
  const metaEl = document.getElementById('np-meta');
  const timeEl = document.getElementById('np-time');
  const seekEl = document.getElementById('np-seek');
  const volEl = document.getElementById('np-vol');
  const noteEl = document.getElementById('audio-note');

  const audio = new Audio();
  audio.volume = 0.8;
  let current = -1;
  let seeking = false;

  /* ---- построить таблицу ---- */
  TRACKS.forEach(function (t, i) {
    const tr = document.createElement('tr');
    tr.dataset.i = i;

    const num = document.createElement('td');
    num.className = 'num';
    num.textContent = String(i + 1).padStart(2, '0') + '.';

    const title = document.createElement('td');
    title.className = 'title';
    title.textContent = t.title;
    title.addEventListener('click', function () { play(i); });

    const go = document.createElement('td');
    go.className = 'go';
    const a = document.createElement('a');
    a.href = t.url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = '[SC]';
    go.appendChild(a);

    tr.appendChild(num); tr.appendChild(title); tr.appendChild(go);
    listEl.appendChild(tr);
  });

  function mmss(s) {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function mark(i) {
    Array.prototype.forEach.call(listEl.rows, function (row) {
      row.classList.toggle('active', Number(row.dataset.i) === i);
    });
  }

  function play(i) {
    if (i < 0 || i >= TRACKS.length) return;
    current = i;
    const t = TRACKS[i];
    audio.src = t.file;
    audio.play().catch(function () {
      metaEl.textContent = 'файл ' + t.file + ' не найден — жми [SC]';
    });
    titleEl.textContent = t.title;
    metaEl.textContent = 'играет...';
    mark(i);
  }

  document.getElementById('btn-play').addEventListener('click', function () {
    if (current === -1) { play(0); return; }
    if (audio.paused) { audio.play().catch(function () {}); metaEl.textContent = 'играет...'; }
    else { audio.pause(); metaEl.textContent = 'пауза'; }
  });

  document.getElementById('btn-stop').addEventListener('click', function () {
    audio.pause(); audio.currentTime = 0;
    metaEl.textContent = 'стоп';
  });

  document.getElementById('btn-next').addEventListener('click', function () {
    play(current + 1 >= TRACKS.length ? 0 : current + 1);
  });

  document.getElementById('btn-prev').addEventListener('click', function () {
    play(current - 1 < 0 ? TRACKS.length - 1 : current - 1);
  });

  volEl.addEventListener('input', function () { audio.volume = volEl.value / 100; });

  seekEl.addEventListener('input', function () { seeking = true; });
  seekEl.addEventListener('change', function () {
    if (audio.duration) audio.currentTime = (seekEl.value / 1000) * audio.duration;
    seeking = false;
  });

  audio.addEventListener('timeupdate', function () {
    timeEl.textContent = mmss(audio.currentTime) + ' / ' + mmss(audio.duration);
    if (!seeking && audio.duration) {
      seekEl.value = Math.round((audio.currentTime / audio.duration) * 1000);
    }
  });

  audio.addEventListener('ended', function () {
    play(current + 1 >= TRACKS.length ? 0 : current + 1);
  });

  if (noteEl) {
    noteEl.textContent =
      'Треков в списке: ' + TRACKS.length +
      '. Названия и ссылки правятся в начале файла script.js (массив TRACKS).';
  }
})();
