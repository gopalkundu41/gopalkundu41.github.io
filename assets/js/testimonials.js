// Testimonials: duplicate the cards once so the right-to-left scroll loops seamlessly
(function () {
  const track = document.getElementById('tmTrack');
  if (!track) return;
  const cards = [...track.children];
  cards.forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; track.appendChild(k); });
  track.style.setProperty('--tm-dur', Math.max(40, cards.length * 9) + 's');
})();
