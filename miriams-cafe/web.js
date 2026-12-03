const menu = document.querySelector('.mobile-menu');
menu.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.open = false;
  }
});
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const map = document.querySelector('.map');
const mapLink = document.querySelector('#zobrazit-mapu');
mapLink?.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || map.querySelector('iframe')) return;
  event.preventDefault();
  const frame = document.createElement('iframe');
  frame.title = 'Mapa pracovní adresy Miriam’s Café';
  frame.src = map.dataset.mapSrc;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  map.append(frame);
  mapLink.textContent = 'Otevřít v Google Maps';
});
