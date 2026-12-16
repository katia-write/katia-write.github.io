// ===== Двери «Мира книги» =====
// Чтобы добавить материал: допиши строку [название, что внутри, картинка или '', ссылка или ''].
const doors = [
  ['Герои', 'Арты героев', 'img/art/heroes-group.jpg', '#heroes'],
  ['Музыка', 'Плейлисты к главам', '', ''],
  ['Районы', 'Путеводитель по Сан-Мэдисону', 'img/art/san-madison.jpg', '']
];
const box = document.getElementById('doors');
box.innerHTML = doors.map(([title, text, pic, link]) => `
  <button class="door" type="button" aria-expanded="false" data-link="${link}">
    <span class="frame">
      <span class="behind${pic ? ' pic' : ''}"${pic ? ` style="background-image:url('${pic}')"` : ''}>${pic ? '' : '<i>🎷</i>'}<span>${text}</span><em>${link ? 'войти →' : 'скоро'}</em></span>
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
  meta.content = n ? '#141c33' : '#f1e6d2';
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

// ===== Просмотр картинок на весь экран =====
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
document.addEventListener('click', e => {
  const c = e.target.closest('.card[data-full]');
  if (!c) return;
  lbImg.src = c.dataset.full;
  lbImg.alt = c.querySelector('img').alt;
  lb.showModal();
});
lb.addEventListener('click', () => lb.close());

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
