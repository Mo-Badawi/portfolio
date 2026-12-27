{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const store = {
  get(k, d) { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
};
const rand = (a, b) => a + Math.random() * (b - a);
let caught = new Set(store.get('bugs', '').split(',').filter(id => BUGS.some(b => b.id === id)));
let say = SAY.en, noCount = 0, broken = null;

/* ---------- Language ---------- */
const EN = { title: document.title };
$$('[data-t]').forEach(e => EN[e.dataset.t] ??= e.innerHTML);
$$('[data-label]').forEach(e => EN[e.dataset.label] ??= e.getAttribute('aria-label'));

function setLang(l) {
  const dict = l === 'ar' ? AR : EN;
  root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr'; say = SAY[l];
  $$('[data-t]').forEach(e => { e.innerHTML = dict[e.dataset.t] ?? EN[e.dataset.t]; });
  $$('[data-label]').forEach(e => { e.setAttribute('aria-label', dict[e.dataset.label]); e.title = dict[e.dataset.label]; });
  document.title = dict.title;
  $('#toast').classList.remove('show');
  $('#lang').textContent = l === 'ar' ? 'English' : 'العربية';
  $('#lang').lang = l === 'ar' ? 'en' : 'ar';
  $('#no').textContent = say.no[Math.min(noCount, say.no.length - 1)];
  $$('.book').forEach(b => b.setAttribute('aria-pressed', false));
  drawCabinet();
}
$('#lang').onclick = () => {
  const l = root.lang === 'ar' ? 'en' : 'ar';
  store.set('lang', l);
  const url = new URL(location); url.searchParams.delete('lang'); history.replaceState(null, '', url);
  setLang(l);
};

/* ---------- Theme ---------- */
const night = matchMedia('(prefers-color-scheme: dark)');
function markTheme() {
  const t = root.dataset.theme || 'system';
  $$('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === t));
  $('meta[name=theme-color]').content = getComputedStyle($('.bar')).backgroundColor;
}
function setTheme(t, x = innerWidth / 2, y = 0) {
  const apply = () => { t === 'system' ? delete root.dataset.theme : root.dataset.theme = t; markTheme(); };
  store.set('theme', t);
  if (calm.matches || !document.startViewTransition) return apply();
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
}
$$('[data-set]').forEach(b => b.onclick = () => {
  const r = b.getBoundingClientRect(); setTheme(b.dataset.set, r.x + r.width / 2, r.y + r.height / 2);
});
night.addEventListener('change', markTheme);

/* ---------- Menu ---------- */
const openMenu = on => { $('#menu').classList.toggle('open', on); $('#burger').setAttribute('aria-expanded', on); };
$('#burger').onclick = () => openMenu(!$('#menu').classList.contains('open'));
$('#menu nav').onclick = e => { if (e.target.closest('a')) openMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu').classList.contains('open')) { openMenu(false); $('#burger').focus(); } });

/* ---------- Test results: one square per test ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('go'); seen.unobserve(e.target); }
}), { threshold: .2 });
$$('.run').forEach(run => {
  const { pass, total } = run.dataset;
  run.querySelector('.cells').innerHTML = Array.from({ length: +total }, (_, i) => `<i style="--i:${i}"${i >= pass ? ' class="x"' : ''}></i>`).join('');
  seen.observe(run);
});

/* ---------- Drawing a small bug ---------- */
function bugSvg(b) {
  const { w, h, c, m, p } = b, cy = 36, id = `c${b.id}${Math.random().toString(36).slice(2, 7)}`;
  const mark = {
    spots: [[-.5, -.35], [.5, -.35], [-.45, .25], [.45, .25], [0, .65], [0, -.65]].map(([x, y]) => `<circle cx="${32 + x * w}" cy="${cy + y * h}" r="${w * .19}"/>`).join(''),
    bands: `<path d="M0 ${cy - h * .4}h64v${h * .3}H0zM0 ${cy + h * .25}h64v${h * .3}H0z"/>`,
    stripe: `<path d="M${32 - w * .3} 0h${w * .6}v64h-${w * .6}z"/>`,
    split: `<path d="M32 0h32v64H32z"/>`,
    hollow: `<ellipse cx="32" cy="${cy}" rx="${w * .55}" ry="${h * .6}"/>`,
    rings: `<path d="M32 ${cy}m-${w * .75} 0a${w * .75} ${w * .75} 0 1 0 ${w * 1.5} 0a${w * .75} ${w * .75} 0 1 0-${w * 1.5} 0m${w * .3} 0a${w * .45} ${w * .45} 0 1 1 ${w * .9} 0a${w * .45} ${w * .45} 0 1 1-${w * .9} 0" fill-rule="evenodd"/>`,
    ghost: `<path d="M0 ${cy + h * .3}l10-7 11 7 11-7 11 7 11-7 10 7v30H0z"/>`
  }[p];
  const leg = (y, dy) => `<path d="M${32 - w + 3} ${y}L${32 - w - 8} ${y + dy}l-3 ${dy * .9 || 6}M${32 + w - 3} ${y}L${32 + w + 8} ${y + dy}l3 ${dy * .9 || 6}"/>`;
  return `<svg viewBox="-6 0 76 66" class="bug${p === 'ghost' ? ' ghost' : ''}" aria-hidden="true"><clipPath id="${id}"><ellipse cx="32" cy="${cy}" rx="${w}" ry="${h}"/></clipPath>
  <g class="lg"><g>${leg(cy - 9, -7)}${leg(cy + 11, 7)}</g><g>${leg(cy + 1, 1)}</g><path d="M28 12Q25 4 19 3M36 12q3-8 9-9"/></g>
  <circle class="hd" cx="32" cy="${cy - h}" r="${w * .5 + 1}"/><ellipse cx="32" cy="${cy}" rx="${w}" ry="${h}" fill="${c}"/>
  <g clip-path="url(#${id})"><g fill="${m}">${mark}</g><path d="M${32 + w * .5} 0Q${32 + w * .9} ${cy} 32 64H64V0z" fill="#000" opacity=".16"/><path d="M32 ${cy - h}V64" stroke="#000" stroke-opacity=".45" stroke-width="1.500"/></g>
  <g fill="#fff"><circle cx="${32 - w * .3}" cy="${cy - h - 2}" r="3.400"/><circle cx="${32 + w * .3}" cy="${cy - h - 2}" r="3.400"/></g><g fill="#111"><circle cx="${32 - w * .3}" cy="${cy - h - 3}" r="1.600"/><circle cx="${32 + w * .3}" cy="${cy - h - 3}" r="1.600"/></g></svg>`;
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(title, text, svg = '') {
  $('#toast').innerHTML = `${svg}<p><b>${title}</b>${text}</p>`;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 5500);
}

/* ---------- Collection ---------- */
function drawCabinet() {
  const l = root.lang === 'ar' ? 'ar' : 'en', n = BUGS.length - caught.size;
  $('#count').textContent = `${caught.size}/${BUGS.length}`;
  $('#cab-p').textContent = n ? say.left(n) : say.all;
  $('#tray').innerHTML = BUGS.map(b => caught.has(b.id)
    ? `<li>${bugSvg(b)}<b>${b[l][0]}</b><span>${b[l][1]}</span></li>`
    : `<li class="unknown">${bugSvg(b)}<b>???</b></li>`).join('');
  $('[data-set=knafeh]').hidden = n > 0;
  $('#free').hidden = !caught.size;
}
$('#jar').onclick = () => { openMenu(false); $('#cabinet').showModal(); };
$('[data-close]').onclick = () => $('#cabinet').close();
$('#cabinet').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
$('#free').onclick = () => {
  caught.clear(); store.set('bugs', '');
  if (root.dataset.theme === 'knafeh') setTheme('system');
  drawCabinet(); $('[data-close]').focus();
};

/* ---------- Roaming bugs: one on screen at a time ---------- */
let bug = null, nextTimer, raf;
const roaming = () => $('#roam').checked;
function schedule(ms) { clearTimeout(nextTimer); if (roaming()) nextTimer = setTimeout(spawn, ms); }
function removeBug() { cancelAnimationFrame(raf); bug?.el.remove(); bug = null; }
function spawn() {
  if (bug || !roaming()) return;
  if (document.hidden || broken || document.querySelector('dialog[open]')) return schedule(3000);
  const pool = BUGS.filter(b => !caught.has(b.id)), kind = (pool.length ? pool : BUGS)[Math.floor(rand(0, pool.length || BUGS.length))];
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'roamer'; el.setAttribute('aria-label', say.catchIt); el.innerHTML = bugSvg(kind);
  document.body.append(el);
  const left = Math.random() < .5;
  bug = { el, kind, x: left ? -64 : innerWidth, y: rand(innerHeight * .3, innerHeight * .8), a: left ? 0 : Math.PI, t: 0, seenIn: false };
  el.onclick = () => catchBug();
  if (calm.matches) {
    el.style.transform = `translate(${innerWidth - 84}px,${innerHeight - 84}px)`;
    return;
  }
  let last = performance.now();
  const step = now => {
    if (!bug) return;
    const dt = Math.min(now - last, 50) / 1000; last = now;
    const still = document.hidden || document.activeElement === el || document.querySelector('dialog[open]');
    if (!still) {
      bug.t += dt;
      const speed = kind.fast ? 190 : 85;
      bug.a += Math.sin(bug.t * 1.7) * dt * .9 + (kind.spin && bug.t > 2 && bug.t < 9 ? dt * 1.8 : 0);
      bug.x += Math.cos(bug.a) * speed * dt; bug.y += Math.sin(bug.a) * speed * dt;
      if (bug.y < 80) bug.a = Math.abs(Math.sin(bug.a)) ? Math.atan2(Math.abs(Math.sin(bug.a)), Math.cos(bug.a)) : .3;
      if (bug.y > innerHeight - 70) bug.a = Math.atan2(-Math.abs(Math.sin(bug.a)) - .05, Math.cos(bug.a));
      if (bug.x < -70 || bug.x > innerWidth + 10) { removeBug(); return schedule(rand(4000, 9000)); }
    }
    el.style.transform = `translate(${bug.x}px,${bug.y}px) rotate(${bug.a + Math.PI / 2}rad)`;
    raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}
function catchBug() {
  const { kind, el } = bug, l = root.lang === 'ar' ? 'ar' : 'en', fresh = !caught.has(kind.id), hadFocus = el === document.activeElement && el.matches(':focus-visible');
  removeBug(); caught.add(kind.id); store.set('bugs', [...caught].join(',')); drawCabinet();
  $('#jar').classList.remove('bump'); void $('#jar').offsetWidth; $('#jar').classList.add('bump');
  if (hadFocus) $('#jar').focus();
  if (fresh && caught.size === BUGS.length) {
    toast(say.unlocked, say.unlockedP, bugSvg(kind)); setTheme('knafeh'); confetti();
  } else toast(`${say.caught}: ${kind[l][0]}`, kind[l][1], bugSvg(kind));
  schedule(rand(4000, 8000));
}
$('#roam').checked = store.get('roam', '1') === '1';
$('#roam').onchange = () => { store.set('roam', roaming() ? '1' : '0'); roaming() ? schedule(1500) : (clearTimeout(nextTimer), removeBug()); };

function confetti() {
  if (calm.matches) return;
  const colors = ['#f28c1e', '#ffd257', '#6a9a2b', '#fff3d1'];
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('i'); s.className = 'crumb'; s.style.background = colors[i % 4]; s.style.left = rand(0, 100) + 'vw';
    document.body.append(s);
    s.animate({ transform: ['translateY(-20px)', `translate(${rand(-120, 120)}px,${innerHeight + 40}px) rotate(${rand(300, 1200)}deg)`] },
      { duration: rand(1800, 3800), delay: rand(0, 700), easing: 'cubic-bezier(.3,.1,.7,1)', fill: 'both' }).onfinish = () => s.remove();
  }
}

/* ---------- The big beetle ---------- */
const pupils = $('.pupils');
addEventListener('pointermove', e => {
  const r = $('#beetle').getBoundingClientRect();
  if (r.bottom < 0) return;
  const dx = e.clientX - (r.x + r.width / 2), dy = e.clientY - (r.y + r.height * .2), d = Math.hypot(dx, dy) || 1, k = Math.min(15, d / 12);
  const tilt = -(parseFloat(getComputedStyle($('#beetle')).rotate) || 0) * Math.PI / 180, a = Math.atan2(dy, dx) + tilt;
  pupils.setAttribute('transform', `translate(${Math.cos(a) * k} ${Math.sin(a) * k})`);
}, { passive: true });
let pokes = 0, shut;
$('#poke').onclick = () => {
  $('#bubble').textContent = say.lines[pokes++ % say.lines.length];
  $('#beetle').classList.add('fly'); clearTimeout(shut);
  shut = setTimeout(() => $('#beetle').classList.remove('fly'), 1300);
};

/* ---------- Break this website ---------- */
$('#break').onclick = () => {
  if (broken) return;
  removeBug(); clearTimeout(nextTimer);
  const split = $$('h1,h2').filter(e => !e.closest('dialog'));
  const inView = e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; };
  const heads = split.filter(inView).map(e => ({ e, html: e.innerHTML }));
  heads.forEach(({ e }) => { e.innerHTML = e.textContent.split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '); });
  const parts = $$('.w,.bar .logo,.bar nav a,.bar .themes,.bar>button,.hero .status,.hero .lede,.hero .btn,.hero .label,.bubble,#poke,.head p').filter(inView);
  const bodies = parts.map(e => {
    const r = e.getBoundingClientRect(), big = e.id === 'poke';
    return { e, y: 0, x: 0, a: 0, vy: rand(-420, 0), vx: rand(-130, 130), va: big ? 25 : rand(-170, 170), wait: rand(0, .55), floor: innerHeight - r.bottom - rand(0, big ? 0 : 46) };
  });
  broken = { heads, parts }; root.classList.add('broken');
  const put = b => { b.e.style.translate = `${b.x}px ${b.y}px`; b.e.style.rotate = `${b.a}deg`; };
  const showTicket = () => $('#ticket').showModal();
  if (calm.matches) { bodies.forEach(b => { b.a = rand(-12, 12); put(b); }); return showTicket(); }
  let last = performance.now(), t = 0;
  const fall = now => {
    const dt = Math.min(now - last, 32) / 1000; last = now; t += dt;
    for (const b of bodies) {
      if (t < b.wait) continue;
      b.vy += 2300 * dt; b.y += b.vy * dt; b.x += b.vx * dt; b.a += b.va * dt;
      if (b.y > b.floor) { b.y = b.floor; b.vy *= -.38; b.vx *= .6; b.va *= .45; if (Math.abs(b.vy) < 60) b.vy = b.vx = b.va = 0; }
      put(b);
    }
    t < 2.6 ? requestAnimationFrame(fall) : showTicket();
  };
  requestAnimationFrame(fall);
};
$('#fix').onclick = () => $('#ticket').close();
$('#ticket').addEventListener('close', () => {
  const { heads, parts } = broken;
  root.classList.add('fixing');
  parts.forEach(e => { e.style.translate = '0px 0px'; e.style.rotate = '0deg'; });
  setTimeout(() => {
    parts.forEach(e => { e.style.translate = e.style.rotate = ''; });
    heads.forEach(({ e, html }) => { e.innerHTML = html; });
    root.classList.remove('broken', 'fixing'); broken = null;
    toast(say.fixed, say.fixedP); schedule(6000);
  }, calm.matches ? 0 : 800);
});

/* ---------- The button that does not want to be pressed ---------- */
const no = $('#no');
function dodge() {
  const max = say.no.length - 1;
  if (noCount >= max) return;
  no.textContent = say.no[++noCount];
  if (noCount === max || calm.matches) { no.style.translate = ''; return; }
  const area = $('#contact').getBoundingClientRect(), now = no.getBoundingClientRect();
  const cur = (no.style.translate || '0px 0px').split(' ').map(parseFloat), homeX = now.x - cur[0], homeY = now.y - (cur[1] || 0);
  const loY = Math.max(area.top + 10, 80), hiY = Math.max(loY, Math.min(area.bottom, innerHeight) - now.height - 16);
  let x, y, tries = 0;
  do { x = rand(16, Math.max(16, innerWidth - now.width - 40)); y = rand(loY, hiY); }
  while (Math.hypot(x - now.x, y - now.y) < 170 && ++tries < 20);
  no.style.translate = `${x - homeX}px ${y - homeY}px`;
}
no.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') dodge(); });
no.onclick = () => { noCount >= say.no.length - 1 ? toast(say.no.at(-1), say.noEnd) : dodge(); };

/* ---------- The bookshelf ---------- */
const books = $$('.book');
function openBook(i) {
  books.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('#blurb').textContent = i < 0 ? (root.lang === 'ar' ? AR : EN)['wild.pick'] : say.books[i];
}
books.forEach((b, i) => b.onclick = () => openBook(b.getAttribute('aria-pressed') === 'true' ? -1 : i));
$('#worm').onclick = () => toast(say.worm, say.wormP);

/* ---------- Small touches ---------- */
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? say.away : (root.lang === 'ar' ? AR : EN).title; });
console.log('%cLooking for bugs in here?\n%cGood instinct. Mohammad does this for a living: https://www.linkedin.com/in/badawi-mohammad/', 'font:700 20px sans-serif;color:#ff5a36', 'font:14px sans-serif');

setLang(root.lang === 'ar' ? 'ar' : 'en');
if (root.dataset.theme === 'knafeh' && caught.size < BUGS.length) delete root.dataset.theme;
markTheme();
schedule(3500);
}
