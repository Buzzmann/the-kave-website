// Cinematic intro - fades out after logo shows
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('intro')?.classList.add('hide');
  }, 1400);
});

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.textContent = isOpen ? 'CLOSE' : 'MENU';
});

// Close menu when a link is clicked
nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    if (menuBtn) menuBtn.textContent = 'MENU';
  });
});

// Reveal sections as you scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Auto year in footer if you add <span id="year"></span>
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
