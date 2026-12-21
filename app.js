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
