const menu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelector('.mobile-links');
function closeMenu() {
  menu?.setAttribute('aria-expanded', 'false');
  if (mobileLinks) mobileLinks.hidden = true;
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  mobileLinks.hidden = open;
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
  document.querySelectorAll('.nav-group[open]').forEach(group => { group.open = false; group.querySelector('summary').focus(); });
});
document.addEventListener('click', event => {
  document.querySelectorAll('.nav-group[open]').forEach(group => { if (!group.contains(event.target)) group.open = false; });
});
window.matchMedia('(min-width:901px)').addEventListener('change', closeMenu);
document.querySelectorAll('[data-street]').forEach(button => button.addEventListener('click', () => {
  const image = document.querySelector('.street-feature');
  image.src = button.dataset.image;
  image.alt = button.dataset.alt;
  document.querySelector('#street-caption').textContent = `${button.dataset.title} · Dokumentasi KKN Kampung Herbal Berua, 2026`;
  document.querySelectorAll('[data-street]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
}));
const mapDialog = document.querySelector('.map-dialog');
document.querySelectorAll('[data-open-map]').forEach(button => button.addEventListener('click', () => mapDialog.showModal()));
document.querySelector('[data-close-map]')?.addEventListener('click', () => mapDialog.close());
function showMissingImage(image) {
  const fallback = document.createElement('span');
  fallback.className = 'image-unavailable';
  fallback.setAttribute('role', 'img');
  fallback.setAttribute('aria-label', image.alt || 'Gambar tidak tersedia');
  fallback.textContent = 'Gambar tidak tersedia';
  fallback.style.aspectRatio = getComputedStyle(image).aspectRatio === 'auto' ? '4/3' : getComputedStyle(image).aspectRatio;
  image.replaceWith(fallback);
}
document.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement) showMissingImage(event.target);
}, true);
document.querySelectorAll('img').forEach(image => {
  if (image.complete && !image.naturalWidth) showMissingImage(image);
});
