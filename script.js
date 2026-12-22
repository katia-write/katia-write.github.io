// ===== Двери «Мира книги» =====
// Чтобы добавить материал: допиши строку [название, что внутри, картинка или '', ссылка или ''].
const doors = [
  ['Путеводитель', 'Карта и\u00a0путеводитель', 'img/art/door-bg.jpg', 'guide.html'],
  ['Музыка', 'Плейлисты к\u00a0главам', 'img/art/music-bg.jpg', 'music.html'],
  ['Газеты', 'Подшивка газет', 'img/art/door-bg.jpg', 'newspapers.html']
];
// Картинка: путь вида 'img/...' или значок-эмодзи
// Пластинка в двери «Музыка»: по нажатию игла опускается и открывается окошко с плейлистом
const VINYL = `<span class="vinyl" role="button" tabindex="0" aria-label="Включить плейлист"><img class="disc" src="img/art/record.webp" alt="" draggable="false"><svg class="arm" viewBox="0 0 100 100" aria-hidden="true"><g class="armg"><path d="M92 -3 L90 6 L74 42" fill="none" stroke="#d9ad62" stroke-width="1.5" stroke-linecap="round"/><rect x="70.5" y="39.5" width="7" height="5" rx="1" transform="rotate(25 74 42)" fill="#c08a3e"/></g><circle cx="92" cy="-3" r="4.2" fill="#1a2744" stroke="#d9ad62" stroke-width=".7"/><circle cx="92" cy="-3" r="1.3" fill="#d9ad62"/></svg><b class="vhint">нажми на пластинку</b></span>`;
// Рисунки дверей «Путеводитель» и «Газеты» — золотые линии, оживают при открытии
const G = 'fill="none" stroke="#d9ad62" stroke-linecap="round" stroke-linejoin="round"';
const MAPART = `<span class="dart dmap" aria-hidden="true"><svg viewBox="0 0 100 100" overflow="visible">
 <g class="mp1"><path d="M10 28 L37 20 L37 80 L10 88z" fill="#0d1628" ${G} stroke-width="1"/><path d="M14 70 C20 62 24 66 30 58 S34 46 37 44" ${G} stroke-width=".7" stroke-dasharray="2 2"/><path d="M13 40h8M13 46h12M13 52h6" ${G} stroke-width=".5" stroke-opacity=".6"/></g>
 <g class="mp2"><path d="M37 20 L63 28 L63 88 L37 80z" fill="#101b31" ${G} stroke-width="1"/><path d="M37 44 C44 42 46 52 52 50 S60 56 63 54" ${G} stroke-width="1.4" stroke="#7fa6c9" stroke-opacity=".8"/><path d="M42 30l4 1M41 64l7 2M44 72l9 3" ${G} stroke-width=".5" stroke-opacity=".6"/></g>
 <g class="mp3"><path d="M63 28 L90 20 L90 80 L63 88z" fill="#0d1628" ${G} stroke-width="1"/><path d="M63 54 C70 52 74 60 80 56 S86 48 90 46" ${G} stroke-width="1.4" stroke="#7fa6c9" stroke-opacity=".8"/><path d="M68 70h12M68 76h8" ${G} stroke-width=".5" stroke-opacity=".6"/></g>
 <g class="pins"><g class="pin1"><path d="M24 50 c-3-4-3-8 0-8 s3 4 0 8z" fill="#f4c77a" stroke="#0a1120" stroke-width=".4"/></g><g class="pin2"><path d="M50 40 c-3-4-3-8 0-8 s3 4 0 8z" fill="#8fd6b1" stroke="#0a1120" stroke-width=".4"/></g><g class="pin3"><path d="M76 66 c-3-4-3-8 0-8 s3 4 0 8z" fill="#c9a2e8" stroke="#0a1120" stroke-width=".4"/></g></g>
 <g class="cmp" transform="translate(84 10)"><circle r="7" fill="#0a1120" ${G} stroke-width=".8"/><path d="M0 -6 L1.6 0 L0 6 L-1.6 0z" fill="#d9ad62"/><path d="M-6 0 L0 1.2 L6 0 L0 -1.2z" fill="#d9ad62" opacity=".5"/></g>
 <g class="deco2"><path d="M4 5 L4.84 7.16 L7 8 L4.84 8.84 L4 11 L3.16 8.84 L1 8 L3.16 7.16z" fill="#d9ad62" opacity="0.75"/><path d="M14 101.6 L14.672 103.328 L16.4 104 L14.672 104.672 L14 106.4 L13.328 104.672 L11.6 104 L13.328 103.328z" fill="#d9ad62" opacity="0.55"/><path d="M96 95 L96.84 97.16 L99 98 L96.84 98.84 L96 101 L95.16 98.84 L93 98 L95.16 97.16z" fill="#d9ad62" opacity="0.7"/></g></svg></span>`;
const NEWSART = `<span class="dart dnews" aria-hidden="true"><svg viewBox="0 0 100 100" overflow="visible">
 <g class="np2"><rect x="22" y="16" width="58" height="72" fill="#0d1628" ${G} stroke-width="1"/><text x="51" y="27.5" text-anchor="middle" font-family="Kelly Slab,Georgia,serif" font-size="8.5" letter-spacing=".3" fill="#f4dca6">Сплетник</text><path d="M27 32h48M27 36h48" ${G} stroke-width=".5"/><path d="M27 42h22M27 46h22M27 50h18M54 42h21M54 46h21M54 50h14" ${G} stroke-width=".5" stroke-opacity=".55"/></g>
 <g class="deco2" fill="none" stroke="#d9ad62" stroke-linecap="round"><g opacity=".75" transform="translate(-8 106) rotate(-30)"><path d="M0 0 C4 -10 12 -16 22 -18 C18 -10 10 -4 2 -1z" fill="#d9ad62" fill-opacity=".25" stroke-width=".8"/><path d="M0 0 L16 -13" stroke-width=".6"/></g><g opacity=".65" transform="translate(93 104)"><path d="M-4 0h8l-1 -5h-6z" fill="#d9ad62" fill-opacity=".25" stroke-width=".7"/><path d="M-2.5 -5v-1.5h5v1.5" stroke-width=".6"/></g><circle cx="98" cy="6" r="1.2" fill="#d9ad62" stroke="none" opacity=".6"/><circle cx="94" cy="10" r=".8" fill="#d9ad62" stroke="none" opacity=".5"/></g>
 <g class="np1"><rect x="18" y="20" width="62" height="74" fill="#101b31" ${G} stroke-width="1.1"/>
  <text x="49" y="33" text-anchor="middle" font-family="Playfair Display SC,Georgia,serif" font-weight="900" font-size="9" letter-spacing="1.4" fill="#f4dca6">Вестник</text>
  <path d="M23 37h52M23 39.5h52" ${G} stroke-width=".6"/><text x="49" y="45" text-anchor="middle" font-family="PT Mono,monospace" font-size="3" fill="#d9ad62" opacity=".8">САН-МЭДИСОН · 1925</text>
  <rect x="23" y="49" width="24" height="18" ${G} stroke-width=".6"/><path d="M26 64 L32 56 L36 60 L40 54 L45 64" ${G} stroke-width=".5" stroke-opacity=".7"/>
  <path d="M51 50h24M51 54h24M51 58h24M51 62h18M23 72h52M23 76h52M23 80h40M23 86h24M51 86h24" ${G} stroke-width=".5" stroke-opacity=".55"/></g></svg></span>`;
let musicWin = null, musicPoll = 0, dock = null;
const musicDoor = () => document.querySelector('.door .vinyl')?.closest('.door');
function vinylStop() { const d = musicDoor(); if (d) d.classList.remove('armed', 'playing'); clearInterval(musicPoll); }
function openPopup() {
  musicWin = window.open('music-mini.html?autoplay=1', 'smmusic', 'width=360,height=600,left=' + (screen.availWidth - 390) + ',top=60');
  if (!musicWin) return false;
  clearInterval(musicPoll);
  musicPoll = setInterval(() => { if (musicWin.closed) vinylStop(); }, 800);
  return true;
}
// плеер, закреплённый в углу страницы (на компьютере)
function openDock() {
  dock = document.createElement('div');
  dock.className = 'spdock';
  dock.innerHTML = `<div class="sd-bar"><i class="sd-disc"></i><b>Пластинки Сан-Мэдисона</b><button type="button" data-a="min" title="Свернуть">–</button><button type="button" data-a="win" title="Открыть отдельным окном (музыка не прервётся при переходе на другие страницы)">⧉</button><button type="button" data-a="x" title="Закрыть">×</button></div><iframe src="music-mini.html?dock=1&autoplay=1${innerWidth < 720 ? '&h=152' : ''}" title="Плейлист" allow="autoplay; encrypted-media; clipboard-write"></iframe>`;
  document.body.appendChild(dock);
  dock.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'min' || (!a && dock.classList.contains('min'))) dock.classList.toggle('min');
    if (a === 'x') closeDock();
    if (a === 'win') { closeDock(); if (!openPopup()) location.href = 'music.html'; else musicDoor()?.classList.add('armed'); }
  });
}
function closeDock() { if (dock) { dock.remove(); dock = null; } vinylStop(); }
function vinylPlay(d) {
  // плеер уже открыт: пластинка на двери = пульт (играть/пауза)
  if (dock) { dock.querySelector('iframe').contentWindow.postMessage('sm-toggle', '*'); dock.classList.remove('min'); return; }
  if (musicWin && !musicWin.closed) { musicWin.postMessage('sm-toggle', '*'); return; }
  d.classList.add('armed');
  window.postMessage('gph-pause', '*');
  openDock();
}
// окошко сообщает, играет ли музыка: пластинка на двери крутится синхронно
addEventListener('message', e => {
  if (!e.data || typeof e.data !== 'object' || !('smPlay' in e.data)) return;
  const d = musicDoor(); if (!d) return;
  if (e.data.smClosed) { setTimeout(() => { if (!dock && (!musicWin || musicWin.closed)) vinylStop(); }, 300); return; }
  if (dock) dock.classList.toggle('on', e.data.smPlay);
  d.classList.toggle('armed', e.data.smPlay); d.classList.toggle('playing', e.data.smPlay);
});
const box = document.getElementById('doors');
box.innerHTML = doors.map(([title, text, pic, link]) => `
  <button class="door" type="button" aria-expanded="false" aria-label="${title}" data-link="${link}">
    <span class="frame">
      <span class="behind${pic.startsWith('img') ? ' pic' : ''}"${pic.startsWith('img') ? ` style="background-image:url('${pic}')"` : ''}>${pic.startsWith('img') ? '' : `<i>${pic}</i>`}${title === 'Музыка' ? VINYL : title === 'Путеводитель' ? MAPART : title === 'Газеты' ? NEWSART : ''}<span>${text}</span><em>${link ? 'войти →' : 'скоро'}</em></span>
      <span class="leaf"><i class="panel"></i><b class="plate">${title}</b></span>
    </span>
  </button>`).join('');
box.addEventListener('keydown', e => { const v = e.target.closest('.vinyl'); if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); vinylPlay(v.closest('.door')); } });
box.addEventListener('click', e => {
  const d = e.target.closest('.door');
  if (!d) return;
  if (d.classList.contains('open') && e.target.closest('.vinyl')) { vinylPlay(d); return; }
  if (d.classList.contains('open') && e.target.closest('.listen')) { const w = window.open('music-mini.html', 'smmusic', 'width=360,height=600,left=' + (screen.availWidth - 390) + ',top=60'); if (!w) location.href = 'music-mini.html'; return; }
  if (d.classList.contains('open') && d.dataset.link) { location.href = d.dataset.link; return; }
  d.classList.add('knock');
  setTimeout(() => {
    d.classList.remove('knock');
    const open = d.classList.toggle('open');
    d.setAttribute('aria-expanded', open);
  }, 300);
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== Декор плывёт при прокрутке, шапка прячется при листании вниз =====
const deco = [...document.querySelectorAll('.deco')];
const bar = document.getElementById('bar');
let lastY = 0, ticking = false;
addEventListener('resize', () => deco.forEach(d => { if (getComputedStyle(d).position === 'fixed') d.style.transform = ''; }));
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY;
    if (false) for (const d of deco) if (getComputedStyle(d).position !== 'fixed') d.style.transform = `translateY(${y * d.dataset.s}px) rotate(${y * d.dataset.s * .08}deg)`;
    bar.classList.toggle('up', y > lastY && y > 200);
    lastY = y;
    ticking = false;
  });
}, { passive: true });

// ===== Блоки мягко появляются при прокрутке =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Обложка чуть поворачивается за пальцем / мышкой =====
const cover = document.getElementById('cover');
if (cover && !calm) {
  cover.addEventListener('pointermove', e => {
    const r = cover.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    cover.style.transform = `perspective(600px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  cover.addEventListener('pointerleave', () => cover.style.transform = '');
}

// ===== Зажечь фонари: по ходу листания у разделов загораются фонари разного цвета =====
const lamp = document.getElementById('lamp');
const lighter = document.getElementById('lighter');
const lampColors = ['#f6d27a', '#e8e07a', '#9fd88a', '#7fc6d6', '#7f9be0', '#b08ce0', '#f3eee2'];
const headSvg = `<svg viewBox="0 0 40 60" aria-hidden="true"><g fill="currentColor"><circle cx="20" cy="3" r="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M19 5h2v4h-2z"/><path d="M6 18h28l-6-9H12z"/><path d="M4 18h32v2.5H4z"/><path d="M11 44h18l-3 5H14z"/><path d="M17 49h6l-1 6h-4z"/><circle cx="20" cy="57.5" r="1.8"/></g><path class="fl" d="M8 20.5h24l-3 23.5H11z"/><path d="M8 20.5h24l-3 23.5H11zM20 20.5V44M14 20.5l1 23.5M26 20.5l-1 23.5" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>`;
let k = 0;
const rnd = (a, b) => a + Math.random() * (b - a);
// Фонари разбросаны по всей длине страницы
const layer = document.createElement('div');
layer.className = 'lamps-layer';
layer.setAttribute('aria-hidden', 'true');
document.body.prepend(layer);
// Фонари расставляются один раз (каждый заход по-новому) и при прокрутке не прыгают.
// extend — только дорисовать ниже, если страница стала длиннее (догрузились картинки)
let lampY = 0;
const placeLamps = (extend) => {
  const narrow = innerWidth < 720, H = document.documentElement.scrollHeight;
  if (!extend) { layer.innerHTML = ''; lampY = rnd(60, 160); }
  // заголовки разделов: фонари ставим только в пустые места между ними
  const busy = [...document.querySelectorAll('h2, .sub, .kicker, .hero .inner')].map(e => {
    const r = e.getBoundingClientRect(); return [r.top + scrollY - 70, r.bottom + scrollY + 40];
  });
  while (lampY < H - 80) {
    const hit = busy.find(([a, b]) => lampY > a && lampY < b);
    if (hit && (narrow || hit[1] - hit[0] < 400)) { lampY = hit[1] + rnd(10, 60); continue; }
    const y = lampY;
    lampY += rnd(narrow ? 150 : 200, narrow ? 260 : 340);
    const el = document.createElement('span');
    el.className = 'glowlamp';
    el.style.setProperty('--c', lampColors[Math.floor(Math.random() * lampColors.length)]);
    const side = Math.random() < .5;
    el.style.left = (side ? rnd(0.5, narrow ? 4 : 20) : rnd(narrow ? 87 : 78, narrow ? 91 : 95)).toFixed(1) + '%';
    el.style.top = y.toFixed(0) + 'px';
    el.style.setProperty('--k', rnd(.6, 1.25).toFixed(2));
    el.style.setProperty('--sw', rnd(4, 8).toFixed(1) + 's');
    el.innerHTML = headSvg;
    layer.append(el);
    if (document.body.classList.contains('lit')) streetsObs().observe(el);
  }
  gapLamps();
};
// Фонари в пустых промежутках между разделами (и на телефоне, и на компьютере).
// Пересчитываются после загрузки картинок, чтобы промежутки были настоящими.
function gapLamps() {
  layer.querySelectorAll('.gaplamp').forEach(e => e.remove());
  const narrow = innerWidth < 720;
  const blocks = [...document.querySelectorAll('section.block, .block')].filter((b, i, a) => a.indexOf(b) === i);
  for (let i = 0; i + 1 < blocks.length; i++) {
    const kids = [...blocks[i].children].filter(k => !k.classList.contains('glowlamp') && getComputedStyle(k).position !== 'absolute' && getComputedStyle(k).position !== 'fixed');
    if (!kids.length) continue;
    const bottom = Math.max(...kids.map(k => k.getBoundingClientRect().bottom)) + scrollY;
    const head = blocks[i + 1].querySelector('h2') || blocks[i + 1];
    const top = head.getBoundingClientRect().top + scrollY - 85;
    const gap = top - bottom;
    if (gap < 46) continue;
    const n = narrow ? (gap > 240 ? 2 : 1) : (gap > 160 ? 3 : gap > 90 ? 2 : 1);
    for (let k = 0; k < n; k++) {
      const el = document.createElement('span');
      el.className = 'glowlamp gaplamp';
      el.style.setProperty('--c', lampColors[Math.floor(Math.random() * lampColors.length)]);
      const slot = 100 / n;
      el.style.left = (slot * k + slot * rnd(.3, .7)).toFixed(1) + '%';
      el.style.top = (bottom + 6 + Math.random() * Math.max(0, gap - 46)).toFixed(0) + 'px';
      el.style.setProperty('--k', rnd(narrow ? .45 : .55, narrow ? .7 : .95).toFixed(2));
      el.style.setProperty('--sw', rnd(4, 8).toFixed(1) + 's');
      el.innerHTML = headSvg;
      layer.append(el);
      if (document.body.classList.contains('lit')) streetsObs().observe(el);
    }
  }
}
let _so; const streetsObs = () => _so || (_so = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && document.body.classList.contains('lit')) { e.target.classList.add('on'); _so.unobserve(e.target); }
}), { threshold: .5 }));
// Сияющие шарики по всему экрану
const motes = document.createElement('div');
motes.className = 'motes';
motes.setAttribute('aria-hidden', 'true');
for (let i = 0; i < 34; i++) {
  const m = document.createElement('i');
  m.style.cssText = `left:${rnd(0, 100).toFixed(1)}%;top:${rnd(0, 100).toFixed(1)}%;--c:${lampColors[i % lampColors.length]};--s:${rnd(3, 7).toFixed(1)}px;--t:${rnd(9, 18).toFixed(1)}s;--d:${rnd(-18, 0).toFixed(1)}s;--dx:${rnd(-40, 40).toFixed(0)}px;--dy:${rnd(-120, -40).toFixed(0)}px`;
  motes.append(m);
}
document.body.append(motes);
const streets = streetsObs();
const lightUp = on => {
  document.body.classList.toggle('lit', on);
  [lamp, lighter].forEach(b => { if (b) { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Погасить фонари' : 'Зажечь фонари'); } });
  document.querySelectorAll('.glowlamp').forEach(el => { el.classList.remove('on'); if (on) streets.observe(el); });
};
[lamp, lighter].forEach(b => b && b.addEventListener('click', () => lightUp(!document.body.classList.contains('lit'))));
placeLamps();
addEventListener('load', () => { placeLamps(true); gapLamps(); if (document.body.classList.contains('lit')) document.querySelectorAll('.glowlamp').forEach(el => streets.observe(el)); });
// На телефоне при прокрутке меняется высота экрана (адресная строка) — это не повод переставлять фонари
let _rt, _lw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - _lw) < 40) return; _lw = innerWidth; clearTimeout(_rt); _rt = setTimeout(() => placeLamps(false), 400); });
try { localStorage.removeItem('lit'); } catch (e) {}

// ===== Плашка «Фонарщик зажигает фонари…» (один раз) =====
const toast = document.getElementById('toast');
let seen = false;
try { seen = localStorage.getItem('toast') === '1'; } catch (e) {}
if (!seen) setTimeout(() => toast.classList.remove('hide'), 1500);
document.getElementById('ok').addEventListener('click', () => {
  toast.classList.add('hide');
  try { localStorage.setItem('toast', '1'); } catch (e) {}
});

// ===== Просмотр картинок на весь экран, со стрелками и свайпом =====
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbCount = lb.querySelector('.count');
let group = [], idx = 0;
const show = i => {
  idx = (i + group.length) % group.length;
  const c = group[idx];
  lbImg.src = c.dataset.full;
  lbImg.alt = c.querySelector('img').alt;
  lbCount.textContent = `${idx + 1} / ${group.length}`;
};
document.addEventListener('click', e => {
  const c = e.target.closest('.card[data-full]');
  if (!c) return;
  group = [...c.parentElement.querySelectorAll('.card[data-full]')];
  show(group.indexOf(c));
  lb.showModal();
});
lb.addEventListener('click', e => {
  if (e.target.closest('.prev')) show(idx - 1);
  else if (e.target.closest('.next')) show(idx + 1);
  else if (e.target !== lbImg) lb.close();
});
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});
let tx = null;
lb.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
lb.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
  tx = null;
});

// ===== Стрелки у лент (появляются, только если лента не помещается) =====
document.querySelectorAll('.strip').forEach(strip => {
  const wrap = document.createElement('div');
  wrap.className = 'strip-wrap';
  strip.before(wrap);
  wrap.append(strip);
  const mk = (cls, label, sign) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'arrow ' + cls; b.setAttribute('aria-label', label);
    b.textContent = sign > 0 ? '›' : '‹';
    b.addEventListener('click', () => strip.scrollBy({ left: sign * strip.clientWidth * .8, behavior: 'smooth' }));
    wrap.append(b);
    return b;
  };
  const l = mk('left', 'Листать назад', -1), r = mk('right', 'Листать вперёд', 1);
  const upd = () => {
    const max = strip.scrollWidth - strip.clientWidth - 4;
    l.hidden = strip.scrollLeft <= 4;
    r.hidden = strip.scrollLeft >= max;
  };
  strip.addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  addEventListener('load', upd);
  upd();
});

// ===== Лента героев слегка «дышит», подсказывая, что её можно листать =====
const strip = document.getElementById('heroStrip');
if (strip && !calm) {
  const hint = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    hint.disconnect();
    setTimeout(() => { strip.scrollBy({ left: 90, behavior: 'smooth' }); setTimeout(() => strip.scrollBy({ left: -90, behavior: 'smooth' }), 700); }, 600);
  }, { threshold: .6 });
  hint.observe(strip);
}

// ===== Поймать дирижабль: он останавливается и сбрасывает записку =====
const zep = document.getElementById('zeppelin');
const drop = document.getElementById('drop');
if (zep && drop) {
  const close = () => { drop.hidden = true; zep.classList.remove('caught'); };
  zep.addEventListener('click', () => { zep.classList.add('caught'); drop.hidden = false; drop.querySelector('.btn').focus({ preventScroll: true }); });
  document.getElementById('dropX').addEventListener('click', close);
  drop.addEventListener('click', e => { if (e.target === drop) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !drop.hidden) close(); });
}

// ===== Если картинка не загрузилась (плохой интернет), пробуем ещё раз =====
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    const n = +(img.dataset.retry || 0);
    if (n >= 2) return;
    img.dataset.retry = n + 1;
    setTimeout(() => { img.src = img.src.split('?')[0] + '?r=' + Date.now(); }, 800 * (n + 1));
  });
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) img.dispatchEvent(new Event('error'));
});

// ===== Письмо в редакцию: конверт открывается, когда до него долистали =====
const mail = document.getElementById('mail');
// Письмо плавно выезжает из конверта, пока листаем вниз, и так же плавно уезжает обратно при листании вверх
if (mail) {
  const sheet = mail.querySelector('.sheet-l'), env = mail.querySelector('.env');
  let cur = -1, raf = 0;
  const target = () => {
    const vh = innerHeight, top = mail.getBoundingClientRect().top;
    const p = (vh * .95 - top) / (vh * .55);   // 0 — только показался внизу, 1 — поднялся к трети экрана
    return Math.min(1, Math.max(0, p));
  };
  const draw = () => {
    raf = 0;
    const t = target();
    cur = cur < 0 ? t : cur + (t - cur) * .12;          // мягкое догоняние, без рывков
    if (Math.abs(t - cur) < .002) cur = t;
    const hide = Math.max(0, sheet.offsetTop + sheet.offsetHeight - env.offsetTop);
    const d = (sheet.offsetHeight - hide + 14) * (1 - cur);
    sheet.style.transform = `translateY(${d.toFixed(1)}px)`;
    sheet.style.clipPath = `inset(0 0 ${d.toFixed(1)}px 0)`;
    mail.classList.toggle('open', cur > .9);
    if (cur !== t) raf = requestAnimationFrame(draw);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  kick();
}

// Значки на первом экране: первое нажатие — свечение меняет цвет и печатается записка, второе — переход в раздел
const glowColors = ['#5aa9ff', '#5fe0a0', '#b98cff'];
const hots = [...document.querySelectorAll('.deco.hot')];
const typeIn = (el) => {
  const txt = el.dataset.text || '';
  clearInterval(el._ti);
  el.textContent = '';
  let i = 0;
  el._ti = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(el._ti); }, 32);
};
const disarm = h => { h.classList.remove('say'); clearTimeout(h._t); };
hots.forEach(h => h.addEventListener('click', e => {
  const isLink = h.tagName === 'A';
  if (isLink && h.classList.contains('say')) { disarm(h); return; }   // второе нажатие: переходим
  e.preventDefault();
  hots.forEach(o => o !== h && disarm(o));
  h.style.setProperty('--gc', glowColors[Math.floor(Math.random() * glowColors.length)]);
  h.classList.add('say');
  const b = h.querySelector('.bubble');
  if (b) typeIn(b);
  clearTimeout(h._t);
  h._t = setTimeout(() => disarm(h), 6000);
}));
document.addEventListener('click', e => { if (!e.target.closest('.deco.hot')) hots.forEach(disarm); });

// Фонари на ПК: навели мышку — фонарь качается, вспыхивает и рассыпает искры
const pokeLamp = lamp => {
  if (lamp.classList.contains('poke')) return;
  lamp.classList.add('on');
  lamp.classList.add('poke');
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('b');
    b.className = 'burst' + (i % 2 ? ' dot' : '');
    const a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 50;
    b.style.setProperty('--bx', (Math.cos(a) * r).toFixed(0) + 'px');
    b.style.setProperty('--by', (Math.sin(a) * r + 20).toFixed(0) + 'px');
    b.style.animationDelay = (Math.random() * .15).toFixed(2) + 's';
    lamp.append(b);
    setTimeout(() => b.remove(), 1400);
  }
  setTimeout(() => lamp.classList.remove('poke'), 1650);
};
// На телефоне: нажали рядом с фонарём — он качается, вспыхивает и сыплет искры
addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' || !document.body.classList.contains('lit')) return;
  for (const lamp of document.querySelectorAll('.glowlamp')) {
    const r = lamp.querySelector('svg').getBoundingClientRect();
    if (e.clientX > r.left - 18 && e.clientX < r.right + 18 && e.clientY > r.top - 18 && e.clientY < r.bottom + 18) pokeLamp(lamp);
  }
}, { passive: true });
// Фонари лежат под текстом, поэтому ищем их по положению мышки, а не по наведению
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let mx = 0, my = 0, mt = false;
  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (mt || !document.body.classList.contains('lit')) return;
    mt = true;
    requestAnimationFrame(() => {
      mt = false;
      for (const lamp of document.querySelectorAll('.glowlamp')) {
        const r = lamp.querySelector('svg').getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        if (mx > r.left - 10 && mx < r.right + 10 && my > r.top - 10 && my < r.bottom + 10) pokeLamp(lamp);
      }
    });
  }, { passive: true });
}

// Обложка: нажатие открывает полную аннотацию
const annot = document.getElementById('annot'), coverBtn = document.getElementById('coverBtn');
if (annot && coverBtn) {
  coverBtn.addEventListener('click', () => { annot.showModal(); annot.querySelector('.annot-page').scrollTop = 0; });
  annot.querySelector('.annot-close').addEventListener('click', () => annot.close());
  annot.addEventListener('click', e => { if (e.target === annot) annot.close(); });
}
