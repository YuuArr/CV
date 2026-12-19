document.documentElement.classList.add('js');

// Mobile menu
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Buka menu' : 'Tutup menu');
  menu.classList.toggle('is-open', !open);
});
menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
    menu.classList.remove('is-open');
  }
});

// Nav border on scroll
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Highlight the current section in the menu
const links = [...menu.querySelectorAll('a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => spy.observe(s));

// Reveal on scroll
const reveal = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      obs.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

// Project filter
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filters.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    cards.forEach((card) => {
      card.hidden = !(cat === 'semua' || card.dataset.cat === cat);
      if (!card.hidden) card.classList.add('is-in');
    });
  });
});

// Copy email
const toast = document.querySelector('.toast');
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
}
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast('Email disalin: ' + value);
    } catch {
      window.location.href = 'mailto:' + value;
    }
  });
});

// Certificate lightbox
const box = document.querySelector('.lightbox');
const boxImg = box.querySelector('img');
const boxTitle = box.querySelector('.lightbox__title');
let lastThumb = null;
document.querySelectorAll('.cert__thumb').forEach((btn) => {
  btn.addEventListener('click', () => {
    lastThumb = btn;
    boxImg.src = btn.dataset.full;
    boxImg.alt = 'Sertifikat ' + btn.dataset.title;
    boxTitle.textContent = btn.dataset.title;
    box.showModal();
  });
});
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
box.addEventListener('close', () => { if (lastThumb) lastThumb.focus(); });
