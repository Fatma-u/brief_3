// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====


// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
// Les éléments à faire apparaître
const elements = document.querySelectorAll(
  ".etapes div, .resultat, .catalogue_fosse figure, .images-carto img, .liste-carto li, .sol > *, video"
);

// Le surveillant : il prévient quand un élément entre dans l'écran
const observer = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {                 // l'élément est visible
      entree.target.classList.add("visible");    // on l'affiche
      observer.unobserve(entree.target);         // on arrête de le surveiller
    }
  });
});

elements.forEach((el) => {
  el.classList.add("cache");                     // on le cache au départ

  // Déjà visible au chargement de la page ? On l'affiche tout de suite
  if (el.getBoundingClientRect().top < window.innerHeight) {
    el.classList.add("visible");
  } else {
    observer.observe(el);                        // sinon on attend le scroll
  }
});
  

