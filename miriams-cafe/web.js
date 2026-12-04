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

const filters = document.querySelector('.gallery-filters');
if (filters) {
  const cards = document.querySelectorAll('.archive-grid figure');
  const buttons = filters.querySelectorAll('button');
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const active = event.target.closest('button');
    if (!active) return;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
    const { filter } = active.dataset;
    for (const card of cards) card.hidden = filter !== 'vse' && card.dataset.category !== filter;
  });
}
