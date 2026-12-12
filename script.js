// Keep fragment navigation native so shared links and browser history still work.
const nav = document.querySelector('nav');
const menu = nav.querySelector('.menu-toggle');
const chapters = nav.querySelector('#chapters');
const links = [...chapters.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const music = nav.querySelector('.music');
const chronicle = document.querySelector('.chronicle');
let activeLink = null;

function updateNavigation() {
  const marker = nav.offsetHeight + 48;
  let current = null;
  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= marker) current = links[index];
  }
  // The last short section can reach the bottom before it reaches the bar.
  if (chronicle.getBoundingClientRect().top <= marker) {
    current = null;
  } else if (window.scrollY > 0 &&
             window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = links[links.length - 1];
  }
  nav.classList.toggle('scrolled', window.scrollY > window.innerHeight / 2);
  if (current === activeLink) return;
  activeLink?.removeAttribute('aria-current');
  current?.setAttribute('aria-current', 'location');
  activeLink = current;
}

function measureNavigation() {
  document.documentElement.style.setProperty('--bar-height', nav.offsetHeight + 'px');
  if (!menu.offsetWidth) setMenu(false);
  updateNavigation();
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

menu.hidden = false;
nav.classList.add('enhanced');
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
chapters.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});

function dismissOutside(event) {
  if (!menu.contains(event.target) && !chapters.contains(event.target)) setMenu(false);
  if (!music.contains(event.target)) music.open = false;
}
document.addEventListener('click', dismissOutside);
document.addEventListener('focusin', dismissOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (music.open) {
    music.open = false;
    music.querySelector('summary').focus();
  } else if (menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

measureNavigation();
if ('ResizeObserver' in window) new ResizeObserver(measureNavigation).observe(nav);
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', measureNavigation);
window.addEventListener('pageshow', measureNavigation);
chronicle.addEventListener('toggle', updateNavigation);

// Use the displayed ID as the single source of truth.
const copy = document.querySelector('.copy');
const statusText = document.querySelector('.copy-status');
const account = document.querySelector('#wechat-id');
let feedbackTimer;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(account.textContent);
      statusText.textContent = 'Copied';
    } catch {
      window.getSelection()?.selectAllChildren(account);
      statusText.textContent = 'Copy manually';
    }
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => { statusText.textContent = ''; }, 2500);
  });
}

// Enhance the original image links only where native modal focus handling is available.
const viewer = document.querySelector('.viewer');
if (typeof viewer.showModal === 'function') {
  const photos = [...document.querySelectorAll('.portraits figure')];
  const image = document.createElement('img');
  viewer.querySelector('figure').prepend(image);
  const caption = viewer.querySelector('figcaption');
  let index = 0;

  function showPhoto(next) {
    index = (next + photos.length) % photos.length;
    const original = photos[index].querySelector('img');
    image.src = original.currentSrc || original.src;
    image.alt = original.alt;
    caption.textContent = photos[index].querySelector('figcaption').textContent;
  }

  photos.forEach((photo, i) => {
    const link = photo.querySelector('a');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(i);
      viewer.showModal();
    });
  });
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.previous').addEventListener('click', () => showPhoto(index - 1));
  viewer.querySelector('.next').addEventListener('click', () => showPhoto(index + 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(index - 1);
    if (event.key === 'ArrowRight') showPhoto(index + 1);
  });

  let start;
  image.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  image.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      showPhoto(dx < 0 ? index + 1 : index - 1);
    }
    start = null;
  }, { passive: true });
}
