/* Navigation et animations légères. Le contenu reste accessible sans JavaScript. */
document.documentElement.classList.add('js');
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.menu-toggle');
const links = [...nav.querySelectorAll('a[href^="#"]')];
const progress = document.querySelector('.reading-progress');
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
links.forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); toggle.focus(); }
});
let pending = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
  const current = sections.filter(s => s.getBoundingClientRect().top <= 130).at(-1) || sections[0];
  links.forEach(a => {
    if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  pending = false;
}
addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateScroll); } }, {passive: true});
addEventListener('resize', updateScroll);
updateScroll();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('reveal-in');
      observer.unobserve(entry.target);
    }
  }, {threshold: .08});
  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}
