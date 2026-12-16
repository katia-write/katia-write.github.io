// ===== Двери «Мира книги» =====
// Чтобы добавить материал: допиши строку [название, что внутри, картинка или '', ссылка или ''].
const doors = [
  ['Герои', 'Арты героев', 'img/art/heroes-group.jpg', '#heroes'],
  ['Музыка', 'Плейлисты к главам', '🎷', ''],
  ['Районы', 'Районы Сан-Мэдисона', 'img/art/san-madison.jpg', ''],
  ['Путеводитель', 'Путеводитель по Сан-Мэдисону', '🗺', 'guide.html'],
  ['Газеты', 'Подшивка газет', '📰', 'newspapers.html']
];
// Картинка: путь вида 'img/...' или значок-эмодзи
const box = document.getElementById('doors');
box.innerHTML = doors.map(([title, text, pic, link]) => `
  <button class="door" type="button" aria-expanded="false" data-link="${link}">
    <span class="frame">
      <span class="behind${pic.startsWith('img') ? ' pic' : ''}"${pic.startsWith('img') ? ` style="background-image:url('${pic}')"` : ''}>${pic.startsWith('img') ? '' : `<i>${pic}</i>`}<span>${text}</span><em>${link ? 'войти →' : 'скоро'}</em></span>
      <span class="leaf"></span>
    </span>${title}
  </button>`).join('');
box.addEventListener('click', e => {
  const d = e.target.closest('.door');
  if (!d) return;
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
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY;
    if (!calm) for (const d of deco) d.style.transform = `translateY(${y * d.dataset.s}px) rotate(${y * d.dataset.s * .08}deg)`;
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

// ===== День / ночь: кнопка-фонарь =====
const lamp = document.getElementById('lamp');
const root = document.documentElement;
const meta = document.querySelector('meta[name="theme-color"]');
const paint = () => {
  const n = root.classList.contains('night');
  lamp.setAttribute('aria-pressed', n);
  lamp.setAttribute('aria-label', n ? 'Погасить фонари (дневной режим)' : 'Зажечь фонари (ночной режим)');
  meta.content = n ? '#0a1120' : '#f1e6d2';
};
paint();
lamp.addEventListener('click', () => {
  root.classList.toggle('night');
  try { localStorage.setItem('night', root.classList.contains('night') ? '1' : '0'); } catch (e) {}
  paint();
});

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

// ===== Фонари зажигаются, когда до них долистали =====
const lan = document.getElementById('lanterns');
if (lan) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { lan.classList.add('lit'); o.disconnect(); } }, { threshold: .5 }).observe(lan);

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
