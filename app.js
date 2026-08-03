const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
// Full motion is the default for this cinematic promo. Heavy visuals can still
// be disabled explicitly with the Visual Effects toggle.
const reduceMotion = false;
const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
const state = { effects: true, review: 0, selected: null };
document.documentElement.classList.add('motion-force');
localStorage.setItem('kage-effects', 'on');

function initPerformanceGovernor() {
  const root = document.documentElement;
  const hardwareLite = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4 || matchMedia('(update:slow)').matches;
  const enableLite = () => { if (root.classList.contains('perf-lite')) return; root.classList.add('perf-lite'); dispatchEvent(new Event('kage:perf-lite')); };
  if (hardwareLite) enableLite();
  let previous = 0; let frames = 0; let total = 0;
  const measure = time => {
    if (previous) { const delta = Math.min(time - previous, 100); total += delta; frames += 1; }
    previous = time;
    if (frames < 75) requestAnimationFrame(measure); else if (total / frames > 24) enableLite();
  };
  setTimeout(() => requestAnimationFrame(measure), 4100);
}

function initViewportPerformance() {
  const zones = $$('.hero,.section,.payments,.final-cta,footer');
  zones.forEach(zone => zone.classList.add('motion-zone'));
  if (!('IntersectionObserver' in window)) { zones.forEach(zone => zone.classList.add('is-nearby')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-nearby', entry.isIntersecting)), { rootMargin: '260px 0px' });
  zones.forEach(zone => observer.observe(zone));
}

const packages = [
  { id: 1, amount: 475, price: 449, label: 'STARTER', bonus: '', featured: false, rank: 'silver', rankName: 'SILVER' },
  { id: 2, amount: 1000, price: 849, label: 'STRIKE', bonus: '+ 50 BONUS', featured: false, rank: 'gold', rankName: 'GOLD' },
  { id: 3, amount: 2050, price: 1590, label: 'POPULAR', bonus: '+ 150 BONUS', featured: true, rank: 'platinum', rankName: 'PLATINUM' },
  { id: 4, amount: 3650, price: 2690, label: 'ELITE', bonus: '+ 300 BONUS', featured: false, rank: 'diamond', rankName: 'DIAMOND' },
  { id: 5, amount: 5350, price: 3790, label: 'MASTER', bonus: '+ 550 BONUS', featured: false, rank: 'ascendant', rankName: 'ASCENDANT' },
  { id: 6, amount: 11000, price: 7490, label: 'LEGEND', bonus: '+ 1200 BONUS', featured: true, rank: 'immortal', rankName: 'IMMORTAL' }
];

const sketchfabModels = [
  { id: '73ae18bf62f249f9ba6a3824201ce8b0', slug: 'katana', name: 'VALORANT KATANA', variant: 'DRAFT', author: 'gkari', license: 'CC BY', polys: '90.7K TRI', accent: '#ff4960', fit: 'katana' },
  { id: '46e6e410115441c182efab311d557532', slug: 'gaia', name: 'GAIA VANDAL', variant: 'ORANGE', author: 'ILilMitch', license: 'CC BY', polys: '5.2K TRI', accent: '#ff9f43', fit: 'rifle' },
  { id: '53259a078e6e4521b1e116e6723f0011', slug: 'rgx-yellow', name: 'RGX VANDAL', variant: 'YELLOW', author: 'ILilMitch', license: 'CC BY', polys: '14.1K TRI', accent: '#ffe84a', fit: 'rifle' },
  { id: '1a558dacecb74b7e936c9931a236c430', slug: 'oni', name: 'ONI VANDAL', variant: 'DEFAULT', author: 'ILilMitch', license: 'CREATOR', polys: '12.2K TRI', accent: '#ff586d', fit: 'rifle' }
];

const reviews = [
  { quote: 'Код пришёл быстрее, чем я успел вернуться в клиент. Интерфейс понятный, цена сразу финальная — именно так и должно работать.', name: 'NEON_RONIN', rank: 'Ascendant · Москва', initials: 'NR' },
  { quote: 'Покупал ночью, поддержка ответила почти моментально. Регион проверили до оплаты и помогли не ошибиться с пакетом.', name: 'SAKURA.EXE', rank: 'Immortal · Казань', initials: 'SE' },
  { quote: 'Очень сильная подача и при этом без лишних шагов. Выбрал, оплатил, активировал — меньше двух минут на всё.', name: 'VOIDWALKER', rank: 'Diamond · Алматы', initials: 'VW' },
  { quote: 'Беру второй раз. Нравится прозрачность: никакой комиссии в последний момент, а код всегда приходит сразу.', name: 'KITSUNE_7', rank: 'Platinum · Минск', initials: 'K7' },
  { quote: 'Мобильная версия отличная. Оформил прямо по дороге, код скопировал из письма и активировал дома.', name: 'AKAI.ZERO', rank: 'Ascendant · Тбилиси', initials: 'AZ' }
];

function money(value) { return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`; }

let introTimer;
function playIntro() {
  const current = $('#intro');
  if (!current) return;
  const intro = current.cloneNode(true);
  current.replaceWith(intro);
  intro.classList.remove('is-done', 'reveal-site');
  document.body.classList.add('intro-lock');
  void intro.offsetWidth;
  requestAnimationFrame(() => intro.classList.add('reveal-site'));
  const finish = () => {
    if (intro.classList.contains('is-done')) return;
    intro.classList.add('is-done'); document.body.classList.remove('intro-lock');
  };
  $('#introSkip')?.addEventListener('click', finish);
  clearTimeout(introTimer);
  introTimer = setTimeout(finish, 3700);
}

function initIntro() {
  playIntro();
  $('#replayIntro')?.addEventListener('click', playIntro);
  $('#replayIntroDock')?.addEventListener('click', playIntro);
}

function renderPackages() {
  $('#vpGrid').innerHTML = packages.map((item, index) => `
    <article class="vp-card reveal tilt-card ${item.featured ? 'featured' : ''}" style="transition-delay:${index * 55}ms">
      ${item.featured ? '<span class="vp-badge">ВЫБОР ИГРОКОВ</span>' : ''}
      <small>${item.label} // VP PACK</small>
      <div class="vp-amount">${new Intl.NumberFormat('ru-RU').format(item.amount)} <span>VP</span></div>
      <div class="vp-rank" aria-label="Ранг ${item.rankName}"><img src="assets/ranks/${item.rank}.png" alt="" loading="lazy" decoding="async" width="96" height="96"><span>${item.rankName}</span></div>
      <span class="vp-bonus">${item.bonus || 'БЕЗ БОНУСА'}</span>
      <div class="vp-card-footer"><strong class="vp-price">${money(item.price)}</strong><button class="buy-button magnetic" type="button" data-buy="${item.id}" aria-label="Купить ${item.amount} VP">↗</button></div>
    </article>`).join('');
}

function renderSketchfabModels() {
  const grid = $('#sketchfabGrid');
  if (!grid) return;
  grid.innerHTML = sketchfabModels.map((item, index) => `
    <article class="sketchfab-card real-model reveal" data-model-card="${item.id}" style="--model-accent:${item.accent};--skin-delay:${index * 55}ms">
      <div class="model-shell" data-model-stage>
        <img class="model-poster" src="assets/showcase/${item.slug}.jpg" alt="${item.name}" loading="lazy" decoding="async" width="640" height="360">
        <iframe class="sketchfab-frame" title="Интерактивная 3D-модель ${item.name}" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen tabindex="-1"></iframe>
        <div class="model-grid"></div><div class="model-glow"></div><div class="model-sweep"></div>
        <span class="model-index">MODEL // ${String(index + 1).padStart(2, '0')}</span><span class="model-performance">${item.polys}</span>
        <span class="hover-hint">MOVE CURSOR // ORBIT</span><div class="model-loading"><i></i><strong>LOADING 3D</strong></div>
        <div class="model-vfx" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      </div>
      <div class="model-info"><div><small>${item.variant} · ${item.license}</small><h3>${item.name}</h3></div><a href="https://sketchfab.com/models/${item.id}" target="_blank" rel="noopener">BY ${item.author} ↗</a></div>
    </article>`).join('');
}

function initHoverModels() {
  const cards = $$('.real-model');
  if (!cards.length || typeof Sketchfab === 'undefined') return;
  const queue = []; let loading = false;
  const loadNext = () => {
    if (loading || !queue.length) return;
    loading = true;
    const card = queue.shift(); const stage = $('[data-model-stage]', card); const frame = $('.sketchfab-frame', card);
    const client = new Sketchfab('1.12.1', frame);
    client.init(card.dataset.modelCard, {
      autostart:1,camera:0,scrollwheel:0,dnt:1,preload:0,ui_controls:0,ui_infos:0,ui_help:0,ui_settings:0,ui_annotations:0,ui_inspector:0,ui_vr:0,ui_stop:0,
      success(api) {
        api.start(); api.addEventListener('viewerready', () => {
          card.classList.add('is-loaded'); api.setBackground({color:[.025,.025,.038]}); api.setUserInteraction(false);
          api.getCameraLookAt((error,camera) => {
            if(error||!camera)return;
            const base=camera.position.slice(),target=camera.target.slice(),dx=base[0]-target[0],dy=base[1]-target[1],dz=base[2]-target[2];
            const radius=Math.hypot(dx,dy,dz),yaw0=Math.atan2(dy,dx),pitch0=Math.asin(dz/radius); let x=0,y=0,tx=0,ty=0,raf=0,active=false;
            const draw=()=>{x+=(tx-x)*.12;y+=(ty-y)*.12;const yaw=yaw0+x*.95,pitch=pitch0-y*.42,cp=Math.cos(pitch);api.setCameraLookAt([target[0]+radius*cp*Math.cos(yaw),target[1]+radius*cp*Math.sin(yaw),target[2]+radius*Math.sin(pitch)],target,0);stage.style.setProperty('--light-x',`${(x+.5)*100}%`);stage.style.setProperty('--light-y',`${(y+.5)*100}%`);if(active||Math.abs(tx-x)>.002||Math.abs(ty-y)>.002)raf=requestAnimationFrame(draw);else raf=0};
            stage.addEventListener('pointerenter',()=>{active=true;if(!raf)raf=requestAnimationFrame(draw)});
            stage.addEventListener('pointermove',event=>{const r=stage.getBoundingClientRect();tx=(event.clientX-r.left)/r.width-.5;ty=(event.clientY-r.top)/r.height-.5;if(!raf)raf=requestAnimationFrame(draw)},{passive:true});
            stage.addEventListener('pointerleave',()=>{active=false;tx=0;ty=0;if(!raf)raf=requestAnimationFrame(draw)});
          });
          loading=false;loadNext();
        });
      },error(){card.classList.add('model-error');loading=false;loadNext()}
    });
  };
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting||entry.target.dataset.queued)return;entry.target.dataset.queued='1';queue.push(entry.target);loadNext();observer.unobserve(entry.target)}),{rootMargin:'450px 0px'});
  cards.forEach(card=>observer.observe(card));
}

function initHeroVideo() {
  const frame = $('#heroVideo');
  const hero = $('#heroCinematic');
  const label = $('#heroVideoLabel');
  if (!frame || !hero) return;
  if (label) label.textContent = 'VALORANT // AGENT ARRIVAL';
  const number = $('#sceneNumber');
  if (number) number.textContent = '01';
  frame.addEventListener('canplay', () => hero.classList.add('video-ready'), { once: true });
  frame.play().catch(() => {});
}

function initReveal() {
  const items = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    if (entry.target.closest('.timeline')) $('.timeline')?.classList.add('is-visible');
    observer.unobserve(entry.target);
  }), { threshold: .12, rootMargin: '0px 0px -7% 0px' });
  items.forEach(el => observer.observe(el));
}

function initTilt() {
  if (!finePointer || reduceMotion) return;
  $$('.tilt-card').forEach(card => {
    let frame;
    card.addEventListener('pointermove', event => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width;
        const y = (event.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${x * 100}%`); card.style.setProperty('--my', `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 4}deg) rotateY(${(x - 0.5) * 4}deg) translateY(-6px)`;
      });
    });
    card.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); card.style.transform = ''; });
  });
}

function initMagnetic() {
  if (!finePointer || reduceMotion) return;
  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .12}px,${(e.clientY - r.top - r.height / 2) * .12}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

function initEffects() {
  const toggle = $('#effectsToggle');
  const sync = () => {
    document.documentElement.classList.toggle('effects-off', !state.effects);
    toggle.setAttribute('aria-pressed', String(state.effects));
    toggle.setAttribute('aria-label', state.effects ? 'Выключить визуальные эффекты' : 'Включить визуальные эффекты');
    $('small', toggle).textContent = state.effects ? 'ON' : 'OFF';
  };
  toggle.addEventListener('click', () => { state.effects = !state.effects; localStorage.setItem('kage-effects', state.effects ? 'on' : 'off'); sync(); });
  sync();
}

function initCanvas() {
  const canvas = $('#particleCanvas');
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  let w = 0, h = 0, particles = [], raf, last = 0;
  const lowPower = matchMedia('(max-width: 900px)').matches || (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4;
  const isLite = () => lowPower || document.documentElement.classList.contains('perf-lite');
  const dpr = Math.min(devicePixelRatio, lowPower ? 1 : 1.25);
  const resize = () => { w = canvas.width = innerWidth * dpr; h = canvas.height = innerHeight * dpr; canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`; };
  const make = () => ({ x: Math.random() * w, y: Math.random() * h, vx: (-.3 + Math.random() * .6) * devicePixelRatio, vy: (.18 + Math.random() * .5) * devicePixelRatio, size: (1 + Math.random() * 3.2) * devicePixelRatio, alpha: .22 + Math.random() * .58, red: Math.random() > .28 });
  const reset = () => { particles = Array.from({ length: isLite() ? 18 : 42 }, make); };
  const draw = time => {
    raf = requestAnimationFrame(draw);
    if (!state.effects || document.hidden || time - last < (isLite() ? 66 : 42)) return;
    last = time; ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; } if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(time * .0002 + p.x); ctx.fillStyle = p.red ? `rgba(255,71,91,${p.alpha})` : `rgba(255,255,255,${p.alpha * .45})`; ctx.fillRect(-p.size * 1.8, -p.size / 2, p.size * 3.6, p.size); ctx.restore(); });
  };
  addEventListener('resize', () => { resize(); reset(); }, { passive: true }); addEventListener('kage:perf-lite', reset); resize(); reset(); draw(0);
}

function initCursor() {
  const aura = $('#cursorAura');
  if (!aura || !finePointer || reduceMotion) return;
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  const loop = () => { x += (tx - x) * .12; y += (ty - y) * .12; aura.style.transform = `translate(${x - 160}px,${y - 160}px)`; requestAnimationFrame(loop); }; loop();
}

function initHeader() {
  const header = $('#siteHeader'); const menu = $('#mobileNav'); const button = $('#menuToggle');
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 35), { passive: true });
  button.addEventListener('click', () => { const open = menu.classList.toggle('open'); button.setAttribute('aria-expanded', String(open)); button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню'); });
  menu.addEventListener('click', e => { if (e.target.matches('a')) { menu.classList.remove('open'); button.setAttribute('aria-expanded', 'false'); } });
}

function initPurchase() {
  const modal = $('#purchaseModal'); const selected = $('#selectedProduct'); const form = $('#purchaseForm');
  document.addEventListener('click', e => {
    const button = e.target.closest('[data-buy]'); if (!button) return;
    state.selected = packages.find(p => p.id === Number(button.dataset.buy));
    selected.innerHTML = `<strong>${new Intl.NumberFormat('ru-RU').format(state.selected.amount)} VP</strong><span>${money(state.selected.price)}</span>`;
    modal.showModal();
  });
  $('#modalClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.innerHTML = `<div class="success-view"><div class="success-icon">✓</div><p class="eyebrow"><span>SUCCESS</span> ДЕМО-ЗАКАЗ СОЗДАН</p><h2>КОД ПОЧТИ<br>У ВАС</h2><p>В реальном магазине здесь началась бы обработка платежа. В этой версии никаких данных и денег не передаётся.</p><button class="btn btn-primary full" type="button" id="successClose"><span>Вернуться на сайт</span><b>↗</b></button></div>`;
    $('#successClose').addEventListener('click', () => modal.close());
  });
}

function renderReviews() {
  const indexes = [state.review - 1, state.review, state.review + 1].map(i => (i + reviews.length) % reviews.length);
  $('#reviewStage').innerHTML = indexes.map((index, position) => { const item = reviews[index]; return `<article class="review-card ${position === 1 ? 'active' : ''}"><div class="stars">★★★★★</div><blockquote>“${item.quote}”</blockquote><div class="review-author"><div class="avatar">${item.initials}</div><span>${item.name}<small>${item.rank}</small></span></div></article>`; }).join('');
}

function initReviews() {
  renderReviews();
  const change = delta => { state.review = (state.review + delta + reviews.length) % reviews.length; renderReviews(); };
  $('#reviewPrev').addEventListener('click', () => change(-1)); $('#reviewNext').addEventListener('click', () => change(1));
  $('#reviewStage').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') change(-1); if (e.key === 'ArrowRight') change(1); });
}

function initAccordion() {
  $$('#accordion details').forEach(detail => detail.addEventListener('toggle', () => { if (!detail.open) return; $$('#accordion details').forEach(other => { if (other !== detail) other.open = false; }); }));
}

function initRegionSwitch() {
  $$('.region-switch button').forEach(button => button.addEventListener('click', () => { $$('.region-switch button').forEach(b => b.classList.toggle('active', b === button)); showToast(`Регион изменён: ${button.textContent}`); }));
}

let toastTimer; function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }

renderPackages(); renderSketchfabModels();
initPerformanceGovernor(); initViewportPerformance(); initIntro(); initEffects(); initHeader(); initReveal(); initTilt(); initMagnetic(); initCanvas(); initCursor(); initPurchase(); initReviews(); initAccordion(); initRegionSwitch(); initHoverModels(); initHeroVideo();

