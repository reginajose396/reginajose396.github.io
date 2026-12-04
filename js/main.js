// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Work filters
const filterButtons = document.querySelectorAll('.filters button');
filterButtons.forEach(btn => btn.addEventListener('click', () => {
  const f = btn.dataset.filter;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('.work-grid .card').forEach(card => {
    card.hidden = f !== 'all' && !card.dataset.cat.split(' ').includes(f);
  });
}));

// Lightbox for gallery images
const galleryImages = document.querySelectorAll('.gallery img');
if (galleryImages.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(dlg);
  const big = dlg.querySelector('img');
  dlg.querySelector('button').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  galleryImages.forEach(img => img.addEventListener('click', () => {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dlg.showModal();
  }));
}

// Footer year
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
