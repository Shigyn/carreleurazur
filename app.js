(() => {
  const form = document.getElementById('devis');
  if (!form) return;
  const retour = form.querySelector('.retour');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!form.nom.value.trim() || !form.tel.value.trim()) { retour.textContent = 'Indiquez votre nom et votre téléphone pour que je vous rappelle.'; return; }
    retour.textContent = 'C’est un aperçu : sur le vrai site, votre demande arrivera directement sur mon téléphone et je vous rappelle.';
    form.reset();
  });
})();
(function () {
  var grille = document.querySelector('.g-grille'); if (!grille) return;
  var items = [].slice.call(grille.querySelectorAll('.g-item'));
  var boite = document.querySelector('.g-boite'), img = boite.querySelector('img'), i = 0;
  function visibles() { return items.filter(function (a) { return !a.hidden; }); }
  function montre(n) { var v = visibles(); i = (n + v.length) % v.length; img.src = v[i].href; img.alt = v[i].querySelector('img').alt; }
  items.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); montre(visibles().indexOf(a)); boite.showModal(); }); });
  boite.querySelector('.g-fermer').onclick = function () { boite.close(); };
  boite.querySelector('.g-prec').onclick = function () { montre(i - 1); };
  boite.querySelector('.g-suiv').onclick = function () { montre(i + 1); };
  boite.addEventListener('click', function (e) { if (e.target === boite) boite.close(); });
  document.addEventListener('keydown', function (e) { if (!boite.open) return; if (e.key === 'ArrowLeft') montre(i - 1); if (e.key === 'ArrowRight') montre(i + 1); });
  [].forEach.call(document.querySelectorAll('.g-filtre'), function (b) {
    b.addEventListener('click', function () {
      [].forEach.call(document.querySelectorAll('.g-filtre'), function (x) { x.classList.toggle('actif', x === b); });
      items.forEach(function (a) { a.hidden = b.dataset.cat !== 'Tout' && a.dataset.cat !== b.dataset.cat; });
    });
  });
})();
