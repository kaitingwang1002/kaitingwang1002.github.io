const nav = document.querySelector('nav');
const links = Array.from(nav.querySelectorAll('a:not(.home)'));
const sections = links.map(link => document.querySelector(link.hash));
const chronicle = document.querySelector('details');
let activeLink = null;

function updateNavigation() {
  const marker = nav.offsetHeight + 48;
  let current = null;
  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= marker) current = links[index];
  }

  // A short last section may reach the bottom before its heading reaches the bar.
  if (chronicle.getBoundingClientRect().top <= marker) {
    current = null;
  } else if (window.scrollY > 0 &&
             window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = links[links.length - 1];
  }
  if (activeLink === current) return;
  activeLink?.removeAttribute('aria-current');
  current?.setAttribute('aria-current', 'location');
  activeLink = current;
}

function measureNavigation() {
  document.documentElement.style.setProperty('--nav-height', nav.offsetHeight + 'px');
  updateNavigation();
}

measureNavigation();
new ResizeObserver(measureNavigation).observe(nav);
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
chronicle.addEventListener('toggle', updateNavigation);
