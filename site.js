// Store links: paste them here when MiLog is published. Empty = shows "Coming soon".
const STORE_LINKS = {
  play: '',        // e.g. https://play.google.com/store/apps/details?id=ls.milog.milog
  appgallery: '',  // e.g. https://appgallery.huawei.com/app/C000000000
};
document.querySelectorAll('[data-store]').forEach(a => {
  const url = STORE_LINKS[a.dataset.store];
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.classList.remove('soon'); }
  else { a.removeAttribute('href'); a.classList.add('soon'); a.title = 'Coming soon'; }
});
