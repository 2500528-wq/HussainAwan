// Swap local images for online Unsplash when available
(function() {
  const online = navigator.onLine;
  if (!online) return;
  // Hero wallpaper
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.backgroundImage = "url('https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=2000&auto=format&fit=crop')";
  }
  // Subject images
  document.querySelectorAll('img[data-online]').forEach(img => {
    const src = img.getAttribute('data-online');
    if (src) img.src = src;
  });
})();

// Global live search across subject cards
(function() {
  const input = document.getElementById('globalSearch');
  if (!input) return;
  const cards = Array.from(document.querySelectorAll('.subject-card'));

  function normalize(s){ return (s||'').toLowerCase(); }
  function filter() {
    const q = normalize(input.value);
    cards.forEach(card => {
      const text = normalize(card.innerText + ' ' + (card.dataset.tags || ''));
      const isMatch = text.indexOf(q) !== -1;
      card.classList.toggle('match', !!q && isMatch);
      card.classList.toggle('hide', !!q && !isMatch);
    });
  }
  input.addEventListener('input', filter);
})();
