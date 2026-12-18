/* Barre de navigation : menu burger, pastille qui suit le lien actif, masquage au scroll. */
(() => {
'use strict';
const nav = document.querySelector('.nav'), burger = document.getElementById('burger'), list = document.getElementById('navLinks'), now = document.getElementById('navNow');
const links = [...list.querySelectorAll('a')], targets = links.map((a) => document.querySelector(a.getAttribute('href')));
const reduceM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const setOpen = (o) => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); };
burger.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
links.forEach((a, i) => a.addEventListener('click', (e) => { const t = targets[i]; if (!t) return; e.preventDefault(); setOpen(false); t.scrollIntoView({ behavior: reduceM ? 'auto' : 'smooth', block: 'start' }); history.replaceState(null, '', a.getAttribute('href')); }));
const toTop = (e) => { e.preventDefault(); setOpen(false); scrollTo({ top: 0, behavior: reduceM ? 'auto' : 'smooth' }); history.replaceState(null, '', '#top'); };
document.querySelectorAll('a[href="#top"]').forEach((a) => a.addEventListener('click', toTop));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); burger.focus(); } });
document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !nav.contains(e.target)) setOpen(false); });
matchMedia('(min-width: 1281px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
let tick = false, lastY = scrollY, last = -2;
const pill = list.querySelector('.pill');
const movePill = (i = last) => {
  const a = links[i];
  if (!a || a.classList.contains('cta') || getComputedStyle(pill).display === 'none') { pill.style.opacity = 0; return; }
  const li = a.parentNode; pill.style.width = a.offsetWidth + 'px'; pill.style.height = a.offsetHeight + 'px';
  pill.style.transform = `translate(${li.offsetLeft}px, ${li.offsetTop}px)`; pill.style.opacity = 1;
};
list.addEventListener('mouseover', (e) => { const a = e.target.closest('a'); if (a) movePill(links.indexOf(a)); });
list.addEventListener('mouseleave', () => movePill());
nav.addEventListener('focusin', () => nav.classList.remove('hide'));
const update = () => {
  tick = false;
  const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  nav.classList.toggle('mini', scrollY > 40);
  const dy = scrollY - lastY; lastY = scrollY;
  if (nav.classList.contains('open') || nav.contains(document.activeElement) || scrollY < 200) nav.classList.remove('hide');
  else if (dy > 6) nav.classList.add('hide'); else if (dy < -6) nav.classList.remove('hide');
  let cur = -1; const line = innerHeight * .35;
  targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= line) cur = i; });
  if (p > .995) cur = targets.length - 1;
  if (cur !== last) {
    last = cur;
    links.forEach((a, i) => (i === cur ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    now.textContent = cur >= 0 ? links[cur].textContent : 'Sommaire';
    if (!list.matches(':hover')) movePill();
  }
};
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
addEventListener('resize', () => { update(); movePill(); }); addEventListener('load', () => { update(); movePill(); });
if (document.fonts) document.fonts.ready.then(() => movePill());
update();
})();
