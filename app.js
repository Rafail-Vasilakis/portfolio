(() => {
  const buttons = Array.from(document.querySelectorAll('.groove-btn[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.case-card[data-category]'));
  const countEl = document.getElementById('visible-count');

  if (!buttons.length || !cards.length) return;

  function applyFilter(filter) {
    let shown = 0;
    for (const btn of buttons) {
      btn.setAttribute('aria-pressed', btn.dataset.filter === filter ? 'true' : 'false');
    }
    for (const card of cards) {
      const categories = (card.dataset.category || '').split(' ');
      const match = filter === 'all' || categories.includes(filter);
      card.hidden = !match;
      if (match) shown += 1;
    }
    if (countEl) {
      countEl.textContent = `${shown} of ${cards.length} shown`;
    }
  }

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  }
})();
