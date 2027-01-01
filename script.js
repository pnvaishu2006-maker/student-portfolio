const menu = document.getElementById('menu');
const menuButton = document.querySelector('.menu-btn');
const links = [...menu.querySelectorAll('a')];
const sections = [...document.querySelectorAll('main section')];

/* Mobile menu */
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? 'Close' : 'Menu';
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* Highlight the section currently on screen */
function highlight() {
  let current = sections[0];
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) current = section;
  });
  // The last section may be too short to reach the line above
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    current = sections[sections.length - 1];
  }
  links.forEach(link => link.classList.toggle('active', link.hash === '#' + current.id));
}
window.addEventListener('scroll', highlight, { passive: true });
highlight();

/* Fade sections in as they appear */
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* Stop placeholder links from jumping to the top */
document.querySelectorAll('[data-placeholder]').forEach(link => {
  if (link.getAttribute('href') === '#') link.addEventListener('click', e => e.preventDefault());
});

/* Keep the copyright year current */
document.getElementById('year').textContent = new Date().getFullYear();
