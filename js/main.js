/* L'Escapade de Pousse — interactions et animations (GSAP + ScrollTrigger). */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fr = (v, d = 0) => Number(v).toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: d });
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasG = !!(window.gsap && window.ScrollTrigger);
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };


function leafBurst(el) {
  if (!hasG || reduce || !el) return;
  const box = $('#leafs'), r = el.getBoundingClientRect();
  for (let i = 0; i < 22; i++) {
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), s = gsap.utils.random(16, 30);
    l.setAttribute('viewBox', '-70 -220 140 230'); l.setAttribute('width', s); l.setAttribute('height', s * 1.64);
    l.style.position = 'absolute'; l.style.left = r.left + r.width / 2 + 'px'; l.style.top = r.top + 'px';
    l.innerHTML = i % 2 ? LEAF('#3A5C48', '#AEC5A2') : LEAF('#AEC5A2', '#25392E'); box.appendChild(l);
    const x = gsap.utils.random(-240, 240), y = gsap.utils.random(-280, -90);
    gsap.timeline({ onComplete: () => l.remove() })
      .fromTo(l, { scale: .3, rotate: gsap.utils.random(-60, 60) }, { x, y, scale: 1, rotate: gsap.utils.random(-200, 200), duration: .7, ease: 'power2.out' })
      .to(l, { y: y + 160, x: x + gsap.utils.random(-40, 40), rotate: '+=' + gsap.utils.random(-120, 120), opacity: 0, duration: .9, ease: 'sine.in' });
  }
}
/* ---------- rendu ---------- */
$('#ties').innerHTML = '<i></i>'.repeat(73);
/* rails du train de nuit : même dessin que le grand test */
{ const nt = $('#ntrain'); if (nt) { nt.setAttribute('viewBox', '40 40 2050 284'); const r = nt.querySelector('path[d="M30 322H2080"]'); if (r) r.remove(); nt.insertAdjacentHTML('beforebegin', '<div class="nrail" aria-hidden="true"></div>'); } }
$('#crowd').innerHTML = Array.from({ length: 49 }, (_, k) => { const i = k + 1, x = 20 + (i % 10) * 28, y = 30 + Math.floor(i / 10) * 38; return `<g class="pp" transform="translate(${x} ${y})"><circle r="7" cy="-6" fill="#DFE6D5" stroke="#B3BDAA" stroke-width="2"/><path d="M-8 12q8-14 16 0" fill="#DFE6D5" stroke="#B3BDAA" stroke-width="2"/></g>`; }).join('') + '<g id="giant" transform="translate(20 30)"><circle r="7" cy="-6" fill="#3A5C48" stroke="#25392E" stroke-width="2.6"/><path d="M-8 12q8-14 16 0" fill="#3A5C48" stroke="#25392E" stroke-width="2.6"/></g>';
const deck = $('#deck');
const PHOTO = ["rustrel","lispach","etretat","queuille","salagou"];
deck.innerHTML = cards.map(([dream, n, d, g, km], i) => `<article class="pc"><img src="assets/photos/${PHOTO[i]}.webp" alt="${n}" draggable="false" loading="lazy"><h3>Envie ${dream} ?</h3><p><strong>${n}</strong> · ${d}</p><p class="info">${km} km de la gare de ${g}</p></article>`).join('');
$('#pcDots').innerHTML = '<i></i>'.repeat(cards.length);
$('#polls').innerHTML = polls.map((t, i) => `<div class="poll panel"><p>${t}</p><div class="row"><button class="btn" data-i="${i}" data-v="1" aria-pressed="false">Oui</button><button class="btn" data-i="${i}" data-v="0" aria-pressed="false">Pas encore</button></div><svg class="pin" viewBox="-40 -6 90 96" aria-hidden="true"><g transform="rotate(35 0 80)"><path d="M-3 44 L0 80 L3 44Z" fill="#E3D6B8" stroke="#25392E" stroke-width="2.5" stroke-linejoin="round"/><g class="pinHead"><ellipse cx="3" cy="47" rx="22" ry="7.5" fill="#25392E"/><ellipse cx="0" cy="44" rx="22" ry="7.5" fill="#3A5C48" stroke="#25392E" stroke-width="3.4"/><path d="M-9 42 Q-13 28 -8 18 H8 Q13 28 9 42 Z" fill="#3A5C48" stroke="#25392E" stroke-width="3.4" stroke-linejoin="round"/><path d="M-17 13 Q-17 2 0 2 Q17 2 17 13 Q17 23 0 23 Q-17 23 -17 13Z" fill="#3A5C48" stroke="#25392E" stroke-width="3.4" stroke-linejoin="round"/><path d="M-10 9 Q-6 5 1 5" stroke="#F7F0E1" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-5 24 Q-7 30 -5 37" stroke="#AEC5A2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-15 44 Q-10 48 -2 49" stroke="#AEC5A2" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g></svg><svg class="ok" viewBox="-50 -50 100 100" aria-hidden="true"><g transform="rotate(-12)"><circle cx="3" cy="3" r="40" fill="#25392E"/><circle r="40" fill="#AEC5A2" stroke="#25392E" stroke-width="3.4"/><circle r="31" fill="none" stroke="#3A5C48" stroke-width="2.5" stroke-dasharray="5 5"/><path d="M-17 1 L-5 13 L18 -12" fill="none" stroke="#25392E" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 1 L-5 13 L18 -12" fill="none" stroke="#F7F0E1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-28 -16 Q-22 -27 -10 -31" stroke="#F7F0E1" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg></div>`).join('');
$('#items').innerHTML = items.map(([n, , , , d], i) => `<button class="item" data-i="${i}" aria-pressed="false" aria-label="${n}" title="${n}"><svg viewBox="0 0 200 200" aria-hidden="true">${d}</svg></button>`).join('');
const sky = $('#sky'); for (let i = 0; i < 70; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 65 + '%'; s.style.opacity = .4 + Math.random() * .6; sky.appendChild(s); }
const flows = [['M-40 60 Q120 60 262 140', 1], ['M560 40 Q400 60 262 140', 1], ['M560 470 Q500 420 372 390', 1], ['M-30 420 Q60 360 156 330', 1], ['M262 140 Q330 220 396 290', 0], ['M262 140 Q190 250 156 330', 0], ['M262 140 Q360 260 372 390', 0]];
$('#flows').innerHTML = flows.map(([d, e]) => `<path d="${d}" data-e="${e}" stroke="${e ? '#2F5D46' : '#FBF6EA'}"/>`).join('');

/* ---------- traits qui frémissent ---------- */
/* un seul filtre change de graine ; on le fige pendant le scroll et quand l'onglet est caché */
if (!reduce) {
  const ts = $$('.bt'); let k = 1, scrolling = 0;
  addEventListener('scroll', () => { clearTimeout(scrolling); scrolling = setTimeout(() => { scrolling = 0; }, 160); }, { passive: true });
  setInterval(() => { if (scrolling || document.hidden) return; k = k % 4 + 1; ts.forEach((t, i) => t.setAttribute('seed', k + i * 7)); }, 140);
}
/* boucles infinies : elles ne tournent que quand leur zone est à l'écran */
const whileVisible = (el, run) => { if (!el) return; let on = false; new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v !== on) { on = v; run(v); } }, { rootMargin: '80px' }).observe(el); };
const pauseOffscreen = (el, tweens) => whileVisible(el, (v) => tweens.forEach((t) => (v ? t.resume() : t.pause())));

/* ---------- mascotte ---------- */
const bubble = $('#bubble');
let curEmo = '';
function emo(k) { if (!k || k === curEmo || !EMO[k]) return; curEmo = k; const [e, m, x] = EMO[k]; $('#eyes').innerHTML = e; if (hasG) gsap.set('#eyes', { scaleY: 1 }); $('#mouth').innerHTML = m; $('#emoX').innerHTML = x; if (hasG && !reduce) { gsap.fromTo('#emoX', { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: .35 }); hop(); } }

/* avion qui tourne autour de la planète en suivant l'anneau */
{
  const gw = $('.globe'), sv = gw && gw.querySelector('svg'), orb = $('#orbit'), pl = $('#heroPlane');
  if (gw && sv && pl) {
    const VB = [25, 83, 549.5, 393.5], TH = -9 * Math.PI / 180, T = 5000;
    let prevG = null;
    const place = (now) => {
      const W = gw.clientWidth, H = gw.clientHeight, s = Math.min(W / VB[2], H / VB[3]);
      const ox = (W - VB[2] * s) / 2, oy = (H - VB[3] * s) / 2;
      const fy = (window.gsap ? gsap.getProperty('#gl', 'y') : 0) || 0;
      const a = (now % T) / T * Math.PI * 2, X = 262 * Math.cos(a), Y = 62 * Math.sin(a);
      const x = 300 + X * Math.cos(TH) - Y * Math.sin(TH), y = 290 - 22 + X * Math.sin(TH) + Y * Math.cos(TH) + fy;
      const dX = -262 * Math.sin(a), dY = 62 * Math.cos(a), dx = dX * Math.cos(TH) - dY * Math.sin(TH), dy = dX * Math.sin(TH) + dY * Math.cos(TH);
      let g = Math.atan2(dy, dx) * 180 / Math.PI; const flip = dx < 0 ? -1 : 1; if (flip < 0) g -= 180;
      const f = 0.78 + 0.22 * Math.sin(a), pw = pl.offsetWidth, ph = pl.offsetHeight;
      pl.style.transform = `translate(${ox + (x - VB[0]) * s - pw / 2}px, ${oy + (y - VB[1]) * s - ph / 2}px) rotate(${g}deg) scale(${flip * f}, ${f})`;
      orb.classList.toggle('front', Math.sin(a) >= 0);
    };
    if (reduce) place(T / 4); else { let raf = 0; const loop = (t) => { place(t); raf = requestAnimationFrame(loop); }; whileVisible(gw, (v) => { cancelAnimationFrame(raf); if (v) raf = requestAnimationFrame(loop); }); }
  }
}
/* indice « Descends » de l'accueil */
{ const cue = $('.cue'); if (cue) { const f = () => cue.classList.toggle('off', scrollY > 60); addEventListener('scroll', f, { passive: true }); f(); } }

/* ---------- Pousse : la mascotte qui suit le scroll ---------- */
function sayNow() {
  const line = innerHeight * .45; let cur = null;
  for (const s of document.querySelectorAll('section[data-say]')) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) cur = s; }
  if (cur) { say(cur.dataset.say); emo(cur.dataset.emo); }
}
{ let t = false; addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(() => { t = false; sayNow(); }); } }, { passive: true }); addEventListener('resize', sayNow); addEventListener('load', sayNow); }

/* la bulle s'ouvre à chaque nouvelle phrase puis se range, pour ne pas cacher le texte */
let fitBubble = () => {}, hop = () => {}, bubbleTimer;
const BUBBLE_MS = 5200;
function showBubble() {
  clearTimeout(bubbleTimer); fitBubble();
  if (!hasG || reduce) return;
  gsap.fromTo(bubble, { scale: .6, opacity: 0, y: 6 }, { scale: 1, opacity: 1, y: 0, duration: .4, ease: 'back.out(2.5)', overwrite: true });
  bubbleTimer = setTimeout(() => gsap.to(bubble, { scale: .7, opacity: 0, y: 6, duration: .3, ease: 'power2.in', overwrite: true }), BUBBLE_MS + bubble.textContent.length * 25);
}
function say(t) { if (bubble.textContent === t) return; bubble.textContent = t; showBubble(); }

if (hasG && !reduce) {
  const mW = $('#mWrap'), mSvg = $('#mSvg'), flip = $('#mFlip'), shadow = $('.shadow', mW);
  const legL = $('#legL'), legR = $('#legR'), armL = $('#armL'), body = $('#mBody');
  let x = 0, target = 0, face = 1, phase = 0, amt = 0, still = 0, hopping = false;
  const progress = () => { const max = document.documentElement.scrollHeight - innerHeight; return max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0; };
  /* garde la bulle entière à l'écran ; la pointe reste au-dessus de Pousse */
  fitBubble = () => {
    const w = bubble.offsetWidth, right = bubble.classList.contains('r');
    const shift = right ? Math.max(0, 8 - (target + 54 - w)) : Math.min(0, innerWidth - 8 - (target + 46 + w));
    bubble.style.translate = shift + 'px 0'; bubble.style.setProperty('--ax', -shift + 'px');
  };
  const aim = () => { const p = progress(); target = Math.round(p * (innerWidth - 100)); const r = p > .7; if (bubble.classList.contains('r') !== r) bubble.classList.toggle('r', r); fitBubble(); };
  addEventListener('scroll', aim, { passive: true }); addEventListener('resize', aim); aim(); x = target;

  /* marche pilotée par le déplacement réel : les pieds avancent au rythme du corps, sans glisser */
  gsap.ticker.add((time, dt) => {
    const k = 1 - Math.exp(-dt / 140), maxStep = .9 * dt, dx = Math.max(-maxStep, Math.min(maxStep, (target - x) * k));
    x += dx; if (Math.abs(target - x) < .3) x = target;
    const speed = Math.abs(dx) / Math.max(dt, 1);
    amt += ((speed > .02 ? Math.min(1, speed / .25 + .35) : 0) - amt) * Math.min(1, dt / 90);
    if (Math.abs(dx) > .15) { const f = dx > 0 ? 1 : -1; if (f !== face) { face = f; gsap.to(flip, { scaleX: face, duration: .22, ease: 'power2.out', transformOrigin: '40px 56px' }); } }
    phase += Math.min(Math.abs(dx) * .085, .5);
    still = amt < .05 ? still + dt : 0;
    const s = Math.sin(phase), breathe = still > 900 ? Math.sin(time * 2.4) * .018 : 0;
    gsap.set(mW, { x: Math.round(x) });
    gsap.set(legL, { rotate: s * 28 * amt }); gsap.set(legR, { rotate: -s * 28 * amt }); gsap.set(armL, { rotate: -s * 20 * amt });
    gsap.set(body, { y: -Math.abs(s) * 3 * amt, scaleY: 1 + breathe, scaleX: 1 - breathe * .6, transformOrigin: '40px 95px', rotate: amt * 3 });
  });

  /* petit saut de joie quand l'humeur change ou quand on touche Pousse */
  hop = () => {
    if (hopping) return; hopping = true;
    gsap.timeline({ onComplete: () => { hopping = false; } })
      .to(mSvg, { scaleY: .88, scaleX: 1.08, duration: .09, transformOrigin: '50% 100%', ease: 'power1.out' })
      .to(mSvg, { y: -22, scaleY: 1.06, scaleX: .96, duration: .22, ease: 'power2.out' })
      .to(shadow, { scale: .6, opacity: .5, duration: .22, ease: 'power2.out' }, '<')
      .to(mSvg, { y: 0, scaleY: 1, scaleX: 1, duration: .32, ease: 'bounce.out' })
      .to(shadow, { scale: 1, opacity: 1, duration: .32, ease: 'bounce.out' }, '<');
  };
  mSvg.addEventListener('click', () => { hop(); showBubble(); });

  gsap.set('#eyes', { scaleY: 1, transformOrigin: '40px 62px' });
  gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: 2 }).to('#eyes', { scaleY: .1, duration: .07, ease: 'none' }).to('#eyes', { scaleY: 1, duration: .07, ease: 'none' });
  gsap.to('#leafR', { rotate: 7, duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
}

/* ---------- record : essaim d'avions sur canvas ---------- */
{
  const cv = $('#swarm'), ctx = cv.getContext('2d'), img = new Image(); img.src = 'assets/avion.svg';
  let W = 0, H = 0, planes = [], on = false, raf;
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const spawn = (fresh) => { const s = 16 + Math.random() * 32, v = .6 + Math.random() * 1.6; if (fresh) return { x: Math.random() * W * 1.1 - 40, y: Math.random() * H * 1.1, s, v }; return Math.random() < .45 ? { x: -60 - Math.random() * 120, y: Math.random() * H * 1.15, s, v } : { x: Math.random() * W * 1.05 - 60, y: H + 30 + Math.random() * 120, s, v }; };
  const draw = () => { ctx.clearRect(0, 0, W, H); for (const p of planes) { p.x += p.v * 2; p.y -= p.v * .9; if (p.x > W + 60 || p.y < -40) Object.assign(p, spawn(false)); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(-.38); ctx.globalAlpha = .55 + p.s / 100; ctx.drawImage(spr, -p.s, -p.s / 2, p.s * 2, p.s); ctx.restore(); } raf = requestAnimationFrame(draw); };
  let spr = img; const bake = () => { const c = document.createElement('canvas'); c.width = 192; c.height = 96; c.getContext('2d').drawImage(img, 0, 0, 192, 96); spr = c; };
  const start = () => { if (on) return; on = true; size(); if (!planes.length) planes = Array.from({ length: Math.max(120, Math.min(240, Math.round(W * H / 3600))) }, () => spawn(true)); if (reduce) { ctx.clearRect(0, 0, W, H); for (const p of planes) ctx.drawImage(img, p.x, p.y, p.s * 2, p.s); return; } draw(); };
  const stop = () => { on = false; cancelAnimationFrame(raf); };
  img.onload = () => { bake(); new IntersectionObserver((e) => (e[0].isIntersecting ? start() : stop()), { threshold: .05 }).observe(cv); };
  addEventListener('resize', () => { if (on) size(); });
}

/* ---------- carte de France ---------- */
const who = { etr: ['102 M', 'de visiteurs étrangers en 2025. Ils pèsent 34 % de l’empreinte carbone du tourisme en France.'], fr: ['66 %', 'de l’empreinte carbone du tourisme en France vient des touristes résidents : 49 millions de tonnes de CO2e en 2023.'] };
function setWho(k, anim) {
  $$('[data-who]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.who === k)));
  $('#whoNum').textContent = who[k][0]; $('#whoTxt').textContent = who[k][1];
  $$('#flows path').forEach((p) => { const show = (p.dataset.e === '1') === (k === 'etr'); p.style.opacity = show ? 1 : .12; });
  if (anim && hasG && !reduce) gsap.fromTo('#whoNum', { scale: .7, opacity: 0 }, { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)' });
}
$$('[data-who]').forEach((b) => b.addEventListener('click', () => setWho(b.dataset.who, true)));
setWho('etr', false);
const tip = $('#tip'), map = $('#frMap');
const hots = $$('.hot'), hsN = $('#hsN'), hsHint = $('#hsHint'), tipB = tip.querySelector('b'), tipS = tip.querySelector('span');
let pinned = null;
const markSeen = (g) => {
  if (g.classList.contains('seen')) return; g.classList.add('seen');
  const n = $$('.hot.seen').length; hsN.textContent = n + '/' + hots.length;
  if (hasG && !reduce) gsap.fromTo(hsN, { scale: 1.5 }, { scale: 1, duration: .45, ease: 'back.out(3)', overwrite: true });
  if (n === hots.length) { hsHint.classList.add('done'); hsHint.firstElementChild.textContent = '✓'; hsHint.children[1].textContent = 'Bravo, tout est découvert !'; }
};
const showTip = (g) => {
  const [t, d] = g.dataset.t.split('|'); tipB.textContent = t; tipS.textContent = d;
  tip.classList.remove('on', 'up'); void tip.offsetWidth;
  const c = g.querySelector('circle.c').getBoundingClientRect(), m = map.getBoundingClientRect();
  const cx = c.left + c.width / 2 - m.left, cy = c.top + c.height / 2 - m.top, w = tip.offsetWidth, h = tip.offsetHeight;
  const left = Math.max(0, Math.min(m.width - w, cx - w / 2)), up = cy + 22 + h > m.height && cy - 22 - h > 0;
  tip.style.left = left + 'px'; tip.style.top = (up ? cy - 22 - h : cy + 22) + 'px';
  tip.style.setProperty('--ax', Math.max(18, Math.min(w - 18, cx - left)) + 'px');
  tip.classList.toggle('up', up); tip.classList.add('on'); say(t + ' : regarde !');
};
const closeTip = () => { pinned = null; tip.classList.remove('on'); };
const pin = (g) => { if (pinned === g) { closeTip(); return; } pinned = g; showTip(g); markSeen(g); };
hots.forEach((g) => {
  g.addEventListener('mouseenter', () => { if (!pinned) showTip(g); });
  g.addEventListener('mouseleave', () => { if (!pinned) tip.classList.remove('on'); });
  g.addEventListener('click', (e) => { e.stopPropagation(); pin(g); });
  g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pin(g); } if (e.key === 'Escape') closeTip(); });
  g.addEventListener('blur', () => { if (pinned === g) closeTip(); });
});
document.addEventListener('click', () => { if (pinned) closeTip(); });

/* ---------- paradoxe ---------- */
const split = $('.split'), slide = $('#slide');
let introSlide = null; const stopIntro = () => { if (introSlide) { introSlide.kill(); introSlide = null; } };
['pointerdown', 'keydown'].forEach((ev) => split.addEventListener(ev, stopIntro));
const setX = (v) => split.style.setProperty('--x', v + '%');
slide.addEventListener('input', () => setX(slide.value));

/* poignée : clic = glisse toute seule d'un côté puis de l'autre, glisser marche toujours */
{
  const hs = $('.handle span'); let cur = 50, goRight = true, anim = null;
  const go = (to, ms = 900) => { cancelAnimationFrame(anim); const from = cur, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; cur = from + (to - from) * e; setX(cur); slide.value = cur; if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step); };
  slide.addEventListener('input', () => { cur = +slide.value; });
  if (hs) {
    hs.setAttribute('role', 'button'); hs.setAttribute('tabindex', '0'); hs.setAttribute('aria-label', 'Faire glisser automatiquement vers l\'autre côté');
    let down = null, moved = false;
    hs.addEventListener('pointerdown', (e) => { down = e.clientX; moved = false; hs.setPointerCapture(e.pointerId); cancelAnimationFrame(anim); });
    hs.addEventListener('pointermove', (e) => { if (down === null) return; if (Math.abs(e.clientX - down) > 4) moved = true; if (moved) { const r = split.getBoundingClientRect(); cur = Math.max(2, Math.min(98, (e.clientX - r.left) / r.width * 100)); setX(cur); slide.value = cur; } });
    const toggle = () => { const pad = Math.max(2, (hs.offsetWidth / 2 + 8) / split.clientWidth * 100); const to = goRight ? 100 - pad : pad; goRight = !goRight; go(to); };
    const sh = $('#shint'), used = () => sh && sh.classList.add('off');
    hs.addEventListener('pointerup', () => { used(); if (down !== null && !moved) toggle(); else goRight = cur < 50; down = null; });
    hs.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); used(); toggle(); } });
    slide.addEventListener('input', used);
  }
}


/* ---------- 1 km = ? ---------- */
let revealed = false;
addEventListener('resize', () => { if (revealed && hasG) gsap.set('#train1', { xPercent: 0, x: $('.rails').clientWidth - $('#train1').getBoundingClientRect().width }); });
function reveal() {
  if (revealed) return; revealed = true; if (hasG) gsap.killTweensOf('#qm'); $('#reveal').textContent = '73 km en train !';
  say('73 km en train pour le même CO2. Pas mal, non ?');
  if (!hasG || reduce) { $('#qm').style.opacity = 0; $('#rv').style.opacity = 1; $$('#ties i').forEach((t) => t.classList.add('on')); $('#train1').style.transform = 'none'; return; }
  gsap.timeline().to('#qm', { rotate: 540, scale: 0, duration: .6, ease: 'back.in(2)' })
    .fromTo('#rv', { scale: .2, opacity: 0 }, { scale: 1, opacity: 1, duration: .9, ease: 'elastic.out(1,.5)' })
    .fromTo('#train1', { xPercent: -110, x: 0 }, { xPercent: 0, x: () => $('.rails').clientWidth - $('#train1').getBoundingClientRect().width, duration: 2.2, ease: 'power2.inOut' }, '-=.4')
    .add(() => $$('#ties i').forEach((t, i) => setTimeout(() => t.classList.add('on'), i * 28)), '<');
}
$('#reveal').addEventListener('click', reveal); $('#ans').addEventListener('click', reveal);
if (hasG && !reduce) pauseOffscreen($('#qm'), [gsap.to('#qm', { scale: 1.15, rotate: 8, duration: .6, yoyo: true, repeat: -1, ease: 'sine.inOut' })]);

/* ---------- balance ---------- */
const bal = { d: 1, eq: 'mars' };
function tokens(n, kind) {
  const g = $('#tokens'); g.innerHTML = '';
  const NS = 'http://www.w3.org/2000/svg', shown = 1; /* une seule icône lisible : le nombre exact est écrit sous le plateau */
  const ar = kind === 'mars' ? .5 : kind === 'heat' ? .964 : .566, cols = shown <= 3 ? shown : 3;
  const w = kind === 'heat' ? 46 : 70, h = w * ar, gap = 3, x0 = 410 - (cols * w + (cols - 1) * gap) / 2;
  for (let i = 0; i < shown; i++) {
    const el = document.createElementNS(NS, kind === 'mars' ? 'image' : 'use');
    const x = x0 + (i % cols) * (w + gap), y = 131 - (Math.floor(i / cols) + 1) * (h + gap);
    if (kind === 'mars') el.setAttribute('href', 'assets/avion.svg'); else el.setAttribute('href', kind === 'heat' ? '#house' : '#car');
    el.setAttribute('x', x); el.setAttribute('y', y); el.setAttribute('width', w); el.setAttribute('height', h); el.setAttribute('class', 'tk'); g.appendChild(el);
  }
}
let balTl = null;
function setBal(anim) {
  const [name, t, km] = dests[bal.d];
  $('#destKm').textContent = fr(km); $('#destT').textContent = t < .5 ? fr(t * 1000) + ' kg' : (t === 1 ? '' : '≈ ') + fr(t, t === 1 ? 0 : 1) + ' t';
  $('#lblL').textContent = 'Paris–' + name;
  const v = { mars: t / .077, heat: t, car: t / .00022 }[bal.eq];
  const txt = { mars: '= ' + fr(v) + (Math.round(v) > 1 ? ' allers-retours' : ' aller-retour') + ' Paris–Marseille en avion', heat: '= ' + (v < 1 ? 'environ ' + fr(v * 12) + ' mois' : fr(v, Math.abs(v - Math.round(v)) < .05 ? 0 : 1) + ' an' + (v >= 2 ? 's' : '')) + ' de chauffage d’un petit appartement', car: '≈ ' + fr(Math.round(v / 50) * 50) + ' km en voiture thermique' }[bal.eq];
  $('#eqOut').textContent = txt; $('#lblR').textContent = bal.eq === 'car' ? fr(Math.round(v / 50) * 50) + ' km' : bal.eq === 'heat' ? (v < 1 ? fr(v * 12) + ' mois' : fr(v, Math.abs(v - Math.round(v)) < .05 ? 0 : 1) + ' an') : '× ' + fr(v);
  tokens(bal.eq === 'mars' ? Math.max(1, Math.round(v)) : bal.eq === 'heat' ? Math.max(1, Math.round(v * 12)) : Math.max(1, Math.round(v / 500)), bal.eq);
  if (!hasG || reduce || !anim) return;
  const tilt = -6 - t * 6;
  if (balTl) balTl.kill();
  balTl = gsap.timeline().fromTo('#bigPlane', { y: -160, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'bounce.out' })
    .to('#beam', { rotate: tilt, duration: .35 }, '-=.2').to('#panL, #panR', { rotate: -tilt, duration: .35 }, '<')
    .from('.tk', { y: -200, opacity: 0, stagger: { amount: .8 }, duration: .5, ease: 'bounce.out' })
    .to('#beam', { rotate: 0, duration: .8, ease: 'elastic.out(1,.5)' }, '-=.2').to('#panL, #panR', { rotate: 0, duration: .8, ease: 'elastic.out(1,.5)' }, '<');
  say(name === 'Tokyo' ? 'Tokyo… ça pèse encore plus lourd !' : name === 'Marseille' ? 'Marseille en avion ? Le train y va très bien !' : 'Une tonne pour New York, oui oui.');
}
$$('[data-d]').forEach((b) => b.addEventListener('click', () => { bal.d = +b.dataset.d; $$('[data-d]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); setBal(true); }));
$$('[data-eq]').forEach((b) => b.addEventListener('click', () => { bal.eq = b.dataset.eq; $$('[data-eq]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); setBal(true); }));
setBal(false);

/* interrupteurs groupés : une pastille glisse sous le choix actif */
$$('.seg').forEach((g) => {
  const ind = document.createElement('i'); ind.className = 'seg-ind'; ind.setAttribute('aria-hidden', 'true'); g.prepend(ind);
  const move = () => {
    const b = g.querySelector('[aria-pressed="true"]');
    if (!b || !b.offsetWidth) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1; ind.style.width = b.offsetWidth + 'px'; ind.style.height = b.offsetHeight + 'px';
    ind.style.transform = 'translate(' + b.offsetLeft + 'px,' + b.offsetTop + 'px)';
  };
  new MutationObserver(move).observe(g, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
  addEventListener('resize', move); move();
  if (document.fonts) document.fonts.ready.then(move);
  requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('ready')));
});

/* curseurs dessinés : la partie remplie suit la valeur */
const fillRng = (r) => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
const fillAll = () => $$('.rng').forEach(fillRng);
$$('.rng').forEach((r) => r.addEventListener('input', () => fillRng(r)));

/* ---------- kérosène ---------- */
const destBtns = $$('#kDest [data-km]');
function pickDest(b, focus) {
  destBtns.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
  if (focus) b.focus();
  if (!reduce) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  kero(true);
}
destBtns.forEach((b, i) => {
  b.addEventListener('click', () => pickDest(b));
  b.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d) { e.preventDefault(); pickDest(destBtns[(i + d + destBtns.length) % destBtns.length], true); }
  });
});
const kShown = { L: 0, e: 0 };
function kero(anim) {
  fillAll();
  const km = +($('#kDest [aria-checked="true"]') || destBtns[2]).dataset.km * 2, c = +$('#kCons').value, tx = +$('#kTax').value;
  $('#kConsV').textContent = fr(c, 1) + ' L / 100 km'; $('#kTaxV').textContent = fr(tx, 2) + ' € / L';
  const L = km * c / 100, eur = L * tx, h = Math.min(96, eur / 600 * 96);
  const o = kShown, paint = () => { $('#kL').textContent = fr(o.L) + ' L'; $('#kEur').textContent = '+ ' + fr(o.e) + ' €'; };
  if (hasG && !reduce && anim) { gsap.to(o, { L, e: eur, duration: .9, ease: 'power2.out', onUpdate: paint, overwrite: true }); gsap.to('#gauge', { attr: { y: 210 - h, height: h }, duration: .9, ease: 'power2.out', overwrite: true }); }
  else { o.L = L; o.e = eur; paint(); $('#gauge').setAttribute('y', 210 - h); $('#gauge').setAttribute('height', h); }
}
['#kCons', '#kTax'].forEach((s) => $(s).addEventListener('input', () => kero(true)));
kero(false);

/* ---------- carrousel de cartes postales ---------- */
let order = $$('.pc', deck), busy = false;
function restack(anim) {
  order.forEach((c, i) => { c.style.zIndex = order.length - i; c.setAttribute('aria-hidden', i ? 'true' : 'false'); const r = [-3, 2, -1.5, 3, -2][i % 5], y = Math.min(i, 3) * 6;
    if (hasG && anim && !reduce) gsap.to(c, { x: 0, y, rotate: r, scale: 1 - Math.min(i, 3) * .03, duration: .35, ease: 'power2.out' }); else if (hasG) gsap.set(c, { x: 0, y, rotate: r, scale: 1 - Math.min(i, 3) * .03 }); else c.style.transform = `translateY(${y}px) rotate(${r}deg)`; });
  const idx = cards.findIndex((cd) => order[0].querySelector('h3').textContent.includes(cd[0]));
  $$('#pcDots i').forEach((d, i) => d.classList.toggle('on', i === idx));
}
function next(dir = 1) {
  if (busy) return; busy = true;
  const fin = () => { busy = false; say(order[0].querySelector('h3').textContent.replace('Envie', 'Toi aussi, envie')); };
  if (dir > 0) {
    const top = order[0];
    if (!hasG || reduce) { order.push(order.shift()); restack(false); return fin(); }
    gsap.to(top, { x: deck.clientWidth + 200, rotate: 24, duration: .4, ease: 'power2.in', onComplete: () => { order.push(order.shift()); restack(true); fin(); } });
  } else {
    const last = order.pop(); order.unshift(last); restack(false);
    if (!hasG || reduce) return fin();
    gsap.fromTo(last, { x: -(deck.clientWidth + 200), rotate: -24 }, { x: 0, rotate: -3, duration: .45, ease: 'power2.out', onComplete: () => { restack(true); fin(); } });
  }
}
restack(false);
$('#nextPc').addEventListener('click', () => next(1)); $('#prevPc').addEventListener('click', () => next(-1));
let drag = null;
deck.addEventListener('pointerdown', (e) => { const c = e.target.closest('.pc'); if (!c || c !== order[0] || busy) return; drag = { c, x0: e.clientX, dx: 0, id: e.pointerId }; c.classList.add('drag'); c.setPointerCapture(e.pointerId); if (hasG) gsap.killTweensOf(c); });
deck.addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; drag.dx = e.clientX - drag.x0; if (hasG) gsap.set(drag.c, { x: drag.dx, rotate: drag.dx / 14 }); else drag.c.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx / 14}deg)`; });
const endDrag = () => { if (!drag) return; const { c, dx } = drag; drag = null; c.classList.remove('drag'); if (dx > 90) next(1); else if (dx < -90) { if (hasG) gsap.to(c, { x: -(deck.clientWidth + 200), rotate: -24, duration: .35, ease: 'power2.in', onComplete: () => { order.push(order.shift()); restack(true); say(order[0].querySelector('h3').textContent.replace('Envie', 'Toi aussi, envie')); } }); else next(1); } else restack(true); };
deck.addEventListener('pointerup', endDrag); deck.addEventListener('pointercancel', endDrag);
let deckVisible = false; new IntersectionObserver((e) => { deckVisible = e[0].isIntersecting; }, { threshold: .4 }).observe(deck);
addEventListener('keydown', (e) => {
  if (!deckVisible || e.altKey || e.ctrlKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const k = e.code;
  if (k === 'ArrowRight' || k === 'Numpad6') { e.preventDefault(); next(1); }
  else if (k === 'ArrowLeft' || k === 'Numpad4') { e.preventDefault(); next(-1); }
});

/* ---------- flygskam → tågskryt ---------- */
function scramble(el, target, done) {
  const abc = 'abcdefghijklmnopqrstuvwxyzåäö'; let f = 0;
  const id = setInterval(() => { el.textContent = target.split('').map((ch, i) => (i < f / 3 ? ch : abc[Math.floor(Math.random() * abc.length)])).join(''); if (++f > target.length * 3) { clearInterval(id); el.textContent = target; done && done(); } }, 45);
}

/* ---------- valise ---------- */
const bag = new Set();
function paintBag(i, added) {
  const kg = [...bag].reduce((s, k) => s + items[k][1], 0), good = [...bag].filter((k) => items[k][2]).length, bad = bag.size - good;
  $('#kg').textContent = fr(kg, 2) + ' kg'; $('#good').textContent = good;
  const m = $('#meter'); m.style.width = Math.min(100, kg / 6 * 100) + '%'; m.style.background = bad ? '#D6BF93' : '#6E9F6B';
  if (i != null) { const it = items[i]; $('#fb').textContent = (added ? (it[2] ? 'Bien joué ! ' : 'Hmm… ') : 'Retiré. ') + it[0] + ' : ' + it[3].charAt(0).toLowerCase() + it[3].slice(1); say(added ? (it[2] ? 'Bon réflexe !' : 'Tu es sûr·e de celui-là ?') : 'Valise plus légère !'); }
  const g = $('#packed'); g.innerHTML = bag.size ? [...bag].map((k) => `<button class="chip${items[k][2] ? '' : ' bad'}" data-i="${k}" title="${items[k][0]}" aria-label="Retirer ${items[k][0]} de la valise"><svg viewBox="0 0 200 200" aria-hidden="true">${items[k][4]}</svg><b aria-hidden="true">×</b></button>`).join('') : '<p class="empty">Ta valise est vide</p>';
}
let lidTl; const lidO = { o: 0 };
const setLid = () => { const o = lidO.o, l = document.getElementById('lid'); if (!l) return; if (o <= 0.001) { l.removeAttribute('transform'); return; } l.setAttribute('transform', `translate(0 ${(-44 * o).toFixed(2)}) translate(0 230) scale(1 ${(1 - .5 * o).toFixed(3)}) translate(0 -230)`); };
function lidAnim(add) {
  if (!hasG || reduce) return;
  if (lidTl) lidTl.kill();
  gsap.set('#caseSvg', { clearProps: 'transform' });
  lidTl = gsap.timeline({ onComplete: () => { lidO.o = 0; setLid(); gsap.set('#caseSvg', { clearProps: 'transform' }); } })
    .to(lidO, { o: 1, duration: .25, ease: 'power2.out', onUpdate: setLid })
    .to(lidO, { o: 0, duration: .45, ease: 'bounce.out', onUpdate: setLid }, add ? .55 : .5)
    .to('#caseSvg', add
      ? { keyframes: [{ scaleY: .95, scaleX: 1.03, duration: .1 }, { scaleY: 1, scaleX: 1, duration: .25, ease: 'back.out(3)' }], transformOrigin: '50% 100%' }
      : { keyframes: [{ y: -14, duration: .14, ease: 'power2.out' }, { y: 0, duration: .3, ease: 'bounce.out' }] }, add ? .8 : .75);
}
function popOut(i, c, side, done) {
  c.style.pointerEvents = 'none'; lidAnim(false);
  const s = $('#caseSvg').getBoundingClientRect(), g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  g.setAttribute('viewBox', '0 0 200 200'); g.setAttribute('class', 'fly'); g.innerHTML = items[i][4];
  g.style.left = s.left + s.width / 2 - 32 + 'px'; g.style.top = s.top + s.height * .28 - 32 + 'px'; g.style.opacity = 0; document.body.appendChild(g);
  gsap.timeline({ onComplete: () => g.remove() })
    .set(g, { scale: .45, opacity: 1 }, .2)
    .to(g, { y: -120, x: side * 70, scale: 1, rotate: side * 180, duration: .35, ease: 'power2.out' }, .2)
    .to(g, { y: 140, x: side * 150, rotate: side * 360, opacity: 0, duration: .4, ease: 'power2.in' });
  gsap.to(c, { scale: 0, opacity: 0, duration: .25, ease: 'back.in(2)', onComplete: done });
}
function toggleItem(i, fromBag) {
  const add = !bag.has(i), b = $(`.item[data-i="${i}"]`);
  if (!add && !fromBag && hasG && !reduce) { const c = $(`#packed .chip[data-i="${i}"]`); if (c) { popOut(i, c, 1, () => toggleItem(i, true)); return; } }
  add ? bag.add(i) : bag.delete(i); b.setAttribute('aria-pressed', String(add)); paintBag(i, add);
  if (!fromBag) lidAnim(add);
  if (!hasG || reduce) return;
  gsap.fromTo(b, { rotate: add ? -6 : 6 }, { rotate: 0, duration: .5, ease: 'elastic.out(1,.4)', clearProps: 'transform' });
  if (add) { const c = $(`#packed .chip[data-i="${i}"]`); const s = $('#caseSvg').getBoundingClientRect(), f = b.getBoundingClientRect(), g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    g.setAttribute('viewBox', '0 0 200 200'); g.setAttribute('class', 'fly'); g.innerHTML = items[i][4]; g.style.left = f.left + f.width / 2 - 32 + 'px'; g.style.top = f.top + f.height / 2 - 32 + 'px'; document.body.appendChild(g);
    const dx = s.left + s.width / 2 - (f.left + f.width / 2), dy = s.top + s.height * .28 - (f.top + f.height / 2);
    gsap.timeline({ onComplete: () => g.remove() })
      .to(g, { x: dx * .55, y: dy - 90, rotate: 160, duration: .3, ease: 'power1.out' })
      .to(g, { x: dx, y: dy, rotate: 360, scale: .45, duration: .25, ease: 'power2.in' })
      .to(g, { opacity: 0, duration: .08 });
    if (c) gsap.from(c, { scale: 0, opacity: 0, duration: .4, delay: .5, ease: 'back.out(2.5)', clearProps: 'transform,opacity' }); }
  if (fromBag) $('#packed').focus?.();
}
$('#items').addEventListener('click', (e) => { const b = e.target.closest('.item'); if (b) toggleItem(+b.dataset.i, false); });
$('#packed').addEventListener('click', (e) => {
  const c = e.target.closest('.chip'); if (!c) return; const i = +c.dataset.i;
  if (hasG && !reduce) popOut(i, c, -1, () => toggleItem(i, true)); else toggleItem(i, true);
});
paintBag(null);

/* ---------- photos : compteur, balance, galerie Cloud ---------- */
const PH = { photoMo: 4, videoMoMin: 350, gGo: 49.4, gTgv: 3.5, ref: 429 * 3.5 / 1000, net: '4g' };
function photos(anim) {
  fillAll(); const n = +$('#phN').value, v = +$('#phV').value, d = +$('#phD').value;
  const go = d * (n * PH.photoMo + v * PH.videoMoMin) / 1000, kg = go * PH.gGo / (PH.net === 'wifi' ? 3 : 1) / 1000, km = kg * 1000 / PH.gTgv;
  $('#phNetT').textContent = PH.net === 'wifi' ? 'Wi-Fi' : '4G';
  $('#phNv').textContent = n; $('#phVv').textContent = v + ' min'; $('#phDv').textContent = d + (d > 1 ? ' jours' : ' jour');
  $('#phGo').textContent = fr(go, go < 10 ? 1 : 0) + ' Go'; $('#phKg').textContent = fr(kg, kg < 10 ? 2 : 1) + ' kg'; $('#balL').textContent = fr(kg, kg < 10 ? 2 : 1) + ' kg';
  /* répartition photos / vidéos et conseil du moment */
  const gP = d * n * PH.photoMo / 1000, sP = go > 0 ? gP / go : 0, pct = (x) => Math.round(x * 100) + ' %';
  $('#mixP').style.width = sP * 100 + '%'; $('#mixV').style.width = (go > 0 ? (1 - sP) * 100 : 0) + '%';
  $('#mixV').classList.toggle('solo', sP === 0); $('#mixPv').textContent = go > 0 ? pct(sP) : '–'; $('#mixVv').textContent = go > 0 ? pct(1 - sP) : '–';
  $('#phTip').textContent = go === 0 ? 'Rien envoyé : ton forfait respire, la planète aussi.'
    : sP < .5 && v > 0 ? '1 minute de vidéo 4K pèse autant que ' + fr(PH.videoMoMin / PH.photoMo) + ' photos. Les vidéos font l’essentiel du poids.'
    : PH.net === '4g' ? 'Astuce : attends le Wi-Fi de l’hébergement pour envoyer, c’est environ 3 fois moins d’énergie.'
    : 'Bien joué : en Wi-Fi, le même séjour pèse environ 3 fois moins.';
  $('#phTrain').textContent = km < 1 ? 'Presque rien : bravo pour la sobriété !' : 'Tes envois pèsent autant que ' + fr(km) + ' km en TGV.';
  const fill = Math.min(1, go / 60), h = 150 * fill, ang = Math.max(-16, Math.min(16, (kg - PH.ref) / PH.ref * 14));
  if (hasG && !reduce && anim) {
    gsap.to('#phFill', { attr: { y: 180 - h, height: h }, duration: .5, ease: 'power2.out', overwrite: true });
    gsap.to('#phBeam', { rotation: -ang, svgOrigin: '220 70', duration: .9, ease: 'elastic.out(1,.5)', overwrite: true }); gsap.to(['#phPanL', '#phPanR'], { rotate: ang, duration: .9, ease: 'elastic.out(1,.5)', transformOrigin: '50% 0%', overwrite: true });
    if (fill >= 1 && !gsap.isTweening('#phCam')) gsap.fromTo('#phCam', { x: -3 }, { x: 3, duration: .06, repeat: 5, yoyo: true, clearProps: 'x' });
  } else {
    $('#phFill').setAttribute('y', 180 - h); $('#phFill').setAttribute('height', h);
    $('#phBeam').setAttribute('transform', `rotate(${-ang} 220 70)`); $('#phPanL').setAttribute('transform', `rotate(${ang} 60 70)`); $('#phPanR').setAttribute('transform', `rotate(${ang} 380 70)`);
  }
  return kg;
}
let phSaid = 0;
['#phN', '#phV', '#phD'].forEach((q) => $(q).addEventListener('input', () => { const kg = photos(true); const t = Date.now(); if (t - phSaid > 1500) { phSaid = t; say(kg > PH.ref ? 'Ta pellicule pèse plus lourd qu’un Paris–Lyon en TGV !' : 'Plus léger que le train, joli !'); } }));
photos(false);

$$('[data-net]').forEach((b) => b.addEventListener('click', () => { PH.net = b.dataset.net; $$('[data-net]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); photos(true); say(PH.net === 'wifi' ? 'En Wi-Fi, c’est environ 3 fois moins !' : 'En 4G, ça pèse plus lourd.'); }));

const tag = { doublon: 'Doublon', flou: 'Floue', noir: 'Photo de poche' };
/* 5 souvenirs uniques + 7 albums inutiles : après le ménage, plus aucune photo en double */
const SN = [['rustrel', ''], ['rustrel', 'doublon'], ['salagou', ''], ['lispach', 'flou'], ['lispach', ''], ['etretat', 'noir'], ['etretat', ''], ['etretat', 'doublon'], ['queuille', 'flou'], ['queuille', ''], ['salagou', 'doublon'], ['rustrel', 'noir']], ALB = 200;
$('#cloud').innerHTML = SN.map(([f, b]) => `<button class="snap ${b}" data-bad="${b ? 1 : 0}" title="${b ? tag[b] + ' : clique pour supprimer' : 'Souvenir à garder'}" aria-label="${b ? 'Supprimer cet album : ' + tag[b].toLowerCase() : 'Souvenir à garder'}"><img src="assets/photos/${f}.webp" alt="" draggable="false" decoding="async">${b ? '<em>' + tag[b] + '</em><span class="del" aria-hidden="true">×</span>' : ''}</button>`).join('');
const cloudBad = () => $$('#cloud .snap[data-bad="1"]:not(.gone)');
function cloudPaint() {
  const kept = $$('#cloud .snap:not(.gone)').length, freed = (SN.length - kept) * ALB, clean = !cloudBad().length;
  $('#cloudUse').textContent = fr(kept * ALB / 1000, 1) + ' Go'; $('#cloudBar').style.width = kept / SN.length * 100 + '%';
  $('#cleanRes').textContent = freed ? fr(freed / 1000, 1) + ' Go libéré' + (freed >= 2000 ? 's' : '') + ' !' : '';
  $('#cleanBtn').textContent = clean ? 'Tout restaurer' : 'Nettoyer mes souvenirs inutiles';
  $('#cleanMsg').textContent = clean ? 'Plus aucun doublon ni photo ratée : il reste 5 souvenirs, tous différents. Moins de fichiers à sauvegarder et à resynchroniser, c’est un bon réflexe. Mais le plus gros levier est ailleurs : garder ton téléphone plus longtemps. En France, les appareils pèsent environ la moitié de l’empreinte du numérique, surtout à cause de leur fabrication.' : '';
  return clean;
}
const zap = (els, done) => { if (hasG && !reduce) gsap.to(els, { y: 80, rotate: () => gsap.utils.random(-30, 30), scale: .2, opacity: 0, stagger: .08, duration: .45, ease: 'power2.in', onComplete: () => { gsap.set(els, { clearProps: 'all' }); els.forEach((s) => s.classList.add('gone')); done(); } }); else { els.forEach((s) => s.classList.add('gone')); done(); } };
const cloudDone = () => { say('Ménage fait ! Et je garde mon téléphone longtemps.'); if (hasG && !reduce) leafBurst($('#cleanBtn')); };
let zapping = false;
$('#cloud').addEventListener('click', (e) => {
  const s = e.target.closest('.snap'); if (!s || zapping) return;
  if (s.dataset.bad !== '1') { say('Celle-là, on la garde !'); if (hasG && !reduce) gsap.fromTo(s, { rotate: -4 }, { rotate: 0, duration: .5, ease: 'elastic.out(1,.3)', clearProps: 'transform' }); return; }
  zapping = true;
  zap([s], () => { zapping = false; if (cloudPaint()) cloudDone(); else say('Hop, à la corbeille !'); let n = s.nextElementSibling; while (n && n.classList.contains('gone')) n = n.nextElementSibling; (n || $('#cleanBtn')).focus({ preventScroll: true }); });
});
$('#cleanBtn').addEventListener('click', () => {
  if (zapping) return;
  const bad = cloudBad();
  if (!bad.length) { const back = $$('#cloud .snap.gone'); back.forEach((s) => s.classList.remove('gone')); if (hasG && !reduce) gsap.fromTo(back, { scale: .3, opacity: 0 }, { scale: 1, opacity: 1, stagger: .05, duration: .4, ease: 'back.out(2)', clearProps: 'all' }); cloudPaint(); return; }
  zapping = true; zap(bad, () => { zapping = false; cloudPaint(); cloudDone(); });
});
cloudPaint();

/* ---------- carnet de voyage ---------- */
let votes = store.get('pousse-carnet', [null, null, null]);
function paintPolls(animate) {
  $$('#polls .poll').forEach((p, i) => { $$('button', p).forEach((b) => b.setAttribute('aria-pressed', String(votes[i] === +b.dataset.v))); p.classList.toggle('yes', votes[i] === 1); const ok = p.querySelector('.ok'); if (animate === i && hasG && !reduce) gsap.fromTo(ok, { scale: 2.4, rotate: -30, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: .45, delay: .2, ease: 'back.out(2.2)', clearProps: 'transform,opacity' }); });
  const n = votes.filter((v) => v === 1).length; $('#score').textContent = n === 3 ? 'Carnet complet : 3 tampons sur 3 !' : n + (n > 1 ? ' tampons' : ' tampon') + ' sur 3';
  return n;
}
$('#polls').addEventListener('click', (e) => {
  const pb = e.target.closest('button[data-v]');
  if (pb && hasG && !reduce) { const card = pb.closest('.poll'), pin = card.querySelector('.pin'), yesNow = pb.dataset.v === '1', wasYes = card.classList.contains('yes');
    if (yesNow && !wasYes) gsap.fromTo(pin, { y: 0, x: 0, rotate: 0, opacity: 1, visibility: 'visible' }, { y: -70, x: 30, rotate: 40, opacity: 0, duration: .3, ease: 'power2.out', clearProps: 'all' });
    if (!yesNow && wasYes) gsap.fromTo(pin, { y: -46, x: 22, rotate: 18, opacity: 0 }, { y: 0, x: 0, rotate: 0, opacity: 1, duration: .3, delay: .05, ease: 'power3.in', clearProps: 'all' });
  } const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i, v = +b.dataset.v, was = votes[i]; votes[i] = v; store.set('pousse-carnet', votes); const n = paintPolls(v === 1 && was !== 1 ? i : -1);
  if (n === 3 && v === 1 && was !== 1) { /* carnet complet : on fête ça */
    say('Carnet complet ! Tu es prêt·e pour des vacances au top.'); emo('ravie');
    const c = $('.carnet'); c.classList.remove('full'); void c.offsetWidth; c.classList.add('full');
    setTimeout(() => leafBurst($('#score')), 350);
  } else say(v === 1 ? 'Tampon ! Mon carnet se remplit.' : 'Pas de souci, ça viendra peut-être.'); });
paintPolls(-1);

/* ---------- animations au scroll ---------- */
if (hasG) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());

  if (!reduce) {
    const h = $('#heroT'); h.innerHTML = h.textContent.split(' ').map((w) => `<span style="display:inline-block;white-space:nowrap">${[...w].map((c) => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
    gsap.from('#heroT .ch', { y: -80, rotate: () => gsap.utils.random(-40, 40), opacity: 0, duration: .9, ease: 'bounce.out', stagger: .035, delay: .2 });
    pauseOffscreen($('.globe'), [gsap.to('#gl', { y: 8, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' })]);
    $$('.band h2, .band .lead').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

    $('#rnum').textContent = '0';
    const rn = { v: 0 }; gsap.to(rn, { v: 230409, duration: 2.4, ease: 'power3.out', scrollTrigger: { trigger: '#rnum', start: 'top 85%' }, onUpdate: () => { $('#rnum').textContent = fr(rn.v); } });

    const cs = $$('.card'); cs.forEach((c, i) => { if (i < cs.length - 1) gsap.to(c, { scale: .92, '--dim': .5, ease: 'none', scrollTrigger: { trigger: cs[i + 1], start: 'top 85%', end: 'top 20%', scrub: true } }); });
    $$('[data-count]').forEach((el) => { const o = { v: 0 }, to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || ''; el.textContent = pre + '0' + suf; gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => { el.textContent = pre + fr(o.v) + suf; } }); });
    const pie = { a: 0 }; gsap.to(pie, { a: 11, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: '#pie', start: 'top 85%' }, onUpdate: () => { const r = pie.a / 100 * 2 * Math.PI, x = 110 + 90 * Math.sin(r), y = 110 - 90 * Math.cos(r); $('#pie').setAttribute('d', `M110 110 L110 20 A90 90 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`); } });
    gsap.timeline({ scrollTrigger: { trigger: '#crowd', start: 'top 80%' } }).from('#crowd .pp', { scale: 0, opacity: 0, stagger: .015, duration: .3, transformOrigin: '50% 50%' }).to('#giant', { x: 130, y: 90, scale: 6, transformOrigin: '50% 50%', duration: 1.2, ease: 'back.out(1.6)' }).to('#crowd .pp', { opacity: .35, duration: .6 }, '<');

    pauseOffscreen($('#frMap'), [...$$('#flows path').map((p) => gsap.to(p, { strokeDashoffset: -72, duration: 2, ease: 'none', repeat: -1 })), gsap.to('.ping', { attr: { r: 34 }, opacity: 0, duration: 1.6, repeat: -1, ease: 'power1.out', stagger: .4 })]);
    gsap.from('#flows path', { opacity: 0, stagger: .1, duration: .6, scrollTrigger: { trigger: '#frMap', start: 'top 75%' } });

    const sv = { v: 88 }; introSlide = gsap.to(sv, { v: 50, duration: 2, ease: 'elastic.out(1,.6)', scrollTrigger: { trigger: '.split', start: 'top 60%' }, onUpdate: () => { setX(sv.v); slide.value = sv.v; } });
    $('#price').textContent = '− 0 €'; const pr = { v: 0 }; gsap.to(pr, { v: 350, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: '.ticket', start: 'top 85%' }, onUpdate: () => { $('#price').textContent = '− ' + fr(pr.v) + ' €'; } });
    ScrollTrigger.create({ trigger: '#balance', start: 'top 60%', once: true, onEnter: () => setBal(true) });
    ScrollTrigger.create({ trigger: '#kerosene', start: 'top 60%', once: true, onEnter: () => kero(true) });
    kShown.L = 0; kShown.e = 0; $('#kL').textContent = '0 L'; $('#kEur').textContent = '+ 0 €'; gsap.set('#gauge', { attr: { y: 210, height: 0 } });

    const lE = $('#jEff').getTotalLength(), lM = $('#jEmi').getTotalLength();
    /* l'avion suit la pointe de la courbe des émissions, nez dans la pente */
    const jEmi = $('#jEmi'), jPl = $('#jPlane'), jp = { d: 0 };
    const flyPlane = () => { const L = lM * jp.d, a = jEmi.getPointAtLength(L), b = jEmi.getPointAtLength(Math.min(lM, L + 2)), c = L + 2 > lM ? jEmi.getPointAtLength(L - 2) : a;
      const ang = L + 2 > lM ? Math.atan2(a.y - c.y, a.x - c.x) : Math.atan2(b.y - a.y, b.x - a.x); jPl.setAttribute('transform', 'translate(' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ') rotate(' + (ang * 180 / Math.PI).toFixed(1) + ')'); };
    gsap.set(jPl, { opacity: 0 }); flyPlane();
    gsap.set('#jEff', { strokeDasharray: lE, strokeDashoffset: lE }); gsap.set('#jEmi', { strokeDasharray: lM, strokeDashoffset: lM });
    gsap.timeline({ scrollTrigger: { trigger: '#jevons', start: 'top top', end: '+=150%', scrub: 1, pin: true, invalidateOnRefresh: true, onUpdate: (st) => { const p = st.progress; $('#j1').classList.toggle('on', p > .05); $('#j2').classList.toggle('on', p > .4); $('#j3').classList.toggle('on', p > .7); } } })
      .to('#jEff', { strokeDashoffset: 0, duration: 1 }).from('#tEff', { opacity: 0, duration: .3 }, '-=.3')
      .to({}, { duration: .4 })
      .to('#jEmi', { strokeDashoffset: 0, duration: 1.2 }).to(jp, { d: 1, duration: 1.2, onUpdate: flyPlane }, '<').to('#jPlane', { opacity: 1, duration: .15 }, '<').from('#tEmi', { opacity: 0, duration: .3 }, '-=.3');
    gsap.from('.pc', { y: -300, rotate: () => gsap.utils.random(-30, 30), opacity: 0, stagger: .12, duration: .8, ease: 'back.out(1.4)', scrollTrigger: { trigger: '#deck', start: 'top 75%' }, onComplete: () => restack(true) });

    const nt = gsap.timeline({ scrollTrigger: { trigger: '#night', start: 'top top', end: '+=160%', scrub: 1, pin: true, invalidateOnRefresh: true } });
    nt.to('#night', { backgroundColor: '#1F3A2D', color: '#F5EEDC', ease: 'none', duration: 1 })
      .to('#sky', { opacity: 1, duration: .6 }, .4).to('#moon', { opacity: 1, y: -30, duration: .6 }, .4)
      .fromTo('#ntrain', { xPercent: -105 }, { xPercent: 0, ease: 'power2.out', duration: 1 }, 0)
      .to('#mFade', { opacity: 0, y: -40, duration: .3 }, 1).to('#inTrain', { opacity: 1, duration: .3 }, 1.1)
      .to('#ntrain', { xPercent: () => (innerWidth / $('#ntrain').clientWidth) * 100 + 5, ease: 'power2.in', duration: 1 }, 1.6)
      .to('#mFade', { opacity: 1, y: 0, duration: .3 }, 2.5);
    pauseOffscreen($('#night'), [gsap.to('#wins rect', { opacity: .4, duration: .7, stagger: { each: .14, repeat: -1, yoyo: true } })]);
    ScrollTrigger.create({ trigger: '#flyg', start: 'top 75%', once: true, onEnter: () => scramble($('#flyg'), 'flygskam', () => setTimeout(() => { $('#flygT').textContent = '… mais aujourd’hui on parle surtout de tågskryt : la fierté de prendre le train.'; scramble($('#flyg'), 'tågskryt'); }, 1400)) });
    { /* hier, aujourd'hui : la carte « hier » arrive, la flèche tourne, puis les lignes de nuit s'allument une à une */
      const n = { v: 2 }, nEl = $('#duelN'), narrow = matchMedia('(max-width:760px)').matches; nEl.textContent = '2';
      gsap.timeline({ scrollTrigger: { trigger: '.duel', start: 'top 78%' } })
        .from('.dc.old', { x: narrow ? 0 : -70, y: narrow ? 30 : 0, opacity: 0, rotate: -7, duration: .7, ease: 'back.out(1.4)' })
        .from('.dc.old .tl li', { x: narrow ? 0 : -18, y: narrow ? 10 : 0, opacity: 0, stagger: .1, duration: .4, ease: 'power2.out' }, '-=.35')
        .from('.dc.old .lc i', { scale: 0, stagger: .03, duration: .3, ease: 'back.out(3)' }, '-=.2')
        .from('.vsb', { scale: 0, rotate: '-=200', duration: .6, ease: 'back.out(2)' }, '-=.15')
        .from('.dc.new', { x: narrow ? 0 : 70, y: narrow ? 30 : 0, opacity: 0, rotate: 7, duration: .7, ease: 'back.out(1.4)' }, '-=.25')
        .from('.dc.new .tl li', { x: narrow ? 0 : 18, y: narrow ? 10 : 0, opacity: 0, stagger: .1, duration: .4, ease: 'power2.out' }, '-=.35')
        .from('.dc.new .lc i.on', { scale: 0, opacity: 0, stagger: .07, duration: .35, ease: 'back.out(3)' }, '-=.1')
        .fromTo(n, { v: 2 }, { v: 10, duration: .7, ease: 'none', onUpdate: () => { nEl.textContent = Math.round(n.v); } }, '<');
    }
    ScrollTrigger.create({ trigger: '#items', start: 'top 90%', once: true, onEnter: () => gsap.fromTo('.item', { scale: .4, opacity: 0, rotate: () => gsap.utils.random(-20, 20) }, { scale: 1, opacity: 1, rotate: 0, stagger: .05, duration: .5, ease: 'back.out(2)', clearProps: 'transform,opacity' }) });
    ScrollTrigger.create({ trigger: '#photos .ph', start: 'top 70%', once: true, onEnter: () => photos(true) });
    gsap.from('#cloud .snap', { y: 24, opacity: 0, stagger: .04, duration: .45, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '#cloud', start: 'top 90%', once: true } });
    gsap.from('.poll', { y: 60, opacity: 0, rotate: () => gsap.utils.random(-4, 4), stagger: .12, duration: .8, ease: 'back.out(1.6)', scrollTrigger: { trigger: '#polls', start: 'top 85%' } });
  } else {
    $('#night').style.background = '#1F3A2D'; $('#night').style.color = '#F5EEDC'; sky.style.opacity = 1; $('#moon').style.opacity = 1; $('#inTrain').setAttribute('opacity', 1);
    $('#j1').classList.add('on'); $('#j2').classList.add('on'); $('#j3').classList.add('on');
  }
} else { ['#j1', '#j2', '#j3'].forEach((s) => $(s).classList.add('on')); }
})();
