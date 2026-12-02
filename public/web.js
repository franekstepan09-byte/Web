const menu = document.querySelector('.menu');
const nav = document.getElementById('hlavni-menu');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Zavřít nabídku' : 'Otevřít nabídku';
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const gallery = document.querySelector('.gallery');
if (gallery) {
  const filters = [...gallery.querySelectorAll('[data-filter]')];
  const cards = gallery.querySelectorAll('[data-category]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    cards.forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    });
  }));
  const dialog = gallery.querySelector('dialog');
  const photo = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const count = dialog.querySelector('[aria-live]');
  let photos = [];
  let index = 0;
  let startX = null;
  let trigger;
  function show(offset) {
    index = (index + offset + photos.length) % photos.length;
    photo.src = photos[index].url;
    photo.alt = photos[index].alt;
    caption.textContent = photos[index].alt;
    count.textContent = (index + 1).toLocaleString('cs-CZ') + ' z ' + photos.length.toLocaleString('cs-CZ');
  }
  gallery.querySelectorAll('[data-photo-index]').forEach(button => button.addEventListener('click', () => {
    photos = JSON.parse(button.closest('[data-photos]').dataset.photos);
    trigger = button;
    index = Number(button.dataset.photoIndex);
    show(0);
    dialog.showModal();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev]').addEventListener('click', () => show(-1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(1));
  dialog.addEventListener('close', () => trigger?.focus());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  photo.addEventListener('touchstart', event => { startX = event.changedTouches[0].clientX; }, {passive:true});
  photo.addEventListener('touchend', event => {
    if (startX === null) return;
    const distance = event.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(distance) > 48) show(distance > 0 ? -1 : 1);
  }, {passive:true});
  photo.addEventListener('touchcancel', () => { startX = null; });
}

document.querySelectorAll('.map').forEach(map => map.addEventListener('toggle', () => {
  const template = map.querySelector('template');
  if (map.open && template) template.replaceWith(template.content.cloneNode(true));
}));

const form = document.querySelector('form');
form?.addEventListener('submit', async event => {
  event.preventDefault();
  const status = form.querySelector('[role=status]');
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Odesíláme poptávku…';
  try {
    const response = await fetch(form.action, {method:'POST', headers:{Accept:'application/json'}, body:new URLSearchParams(new FormData(form))});
    const result = await response.json();
    status.textContent = result.message;
    if (response.ok) form.reset();
  } catch {
    status.textContent = 'Poptávku se nepodařilo odeslat. Zkuste to znovu nebo nám zavolejte.';
  } finally {
    button.disabled = false;
    status.focus();
  }
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (!reducedMotion.matches) entry.target.classList.add('rise-in');
    });
  }, {threshold:0.14});
  document.querySelectorAll('.section > h2, .cards article, .steps li, .project-copy, .feature > div, .faq > div').forEach(element => {
    if (element.getBoundingClientRect().top > innerHeight + 20) observer.observe(element);
  });
}
