import { plans } from "./data.js";
import { getFavoris, toggleFavori, getProgression, marquerTermine } from "./storage.js";
import { afficherSection, renderListePlans, renderLecteur, mettreAJourProgression } from "./ui-engine.js";
import { partagerWhatsApp, copierPressePapier } from "./actions.js";

let currentPlan = null;

const init = () => {
  try {
    // Injection de sécurité si le DOM est vide
    if (!document.getElementById("nav-accueil")) {
      document.body.insertAdjacentHTML("beforeend", `
        <nav>
          <button id="nav-accueil" data-feature="navigation-app">Accueil</button>
          <button id="nav-biblio" data-feature="navigation-app">Plans</button>
          <button id="nav-favoris" data-feature="navigation-app">Favoris</button>
        </nav>
        <section id="section-accueil" data-feature="navigation-app" class="active">
          <h1>Bienvenue sur MentorJeune RDC</h1>
          <p>Votre guide quotidien pour naviguer dans les défis de la jeunesse.</p>
        </section>
        <section id="section-bibliotheque" data-feature="affichage-plan">
          <input type="text" id="input-search" placeholder="Rechercher un sujet..." data-feature="affichage-plan">
          <button id="btn-filtre-sex" data-feature="filtre-categorie">Sexualité</button>
          <button id="btn-filtre-id" data-feature="filtre-categorie">Identité</button>
          <ul id="list-plans" data-feature="affichage-plan"></ul>
        </section>
        <section id="section-favoris" data-feature="navigation-app">
          <h2>Vos plans favoris</h2>
          <div id="container-favoris" data-feature="navigation-app"></div>
        </section>
        <section id="section-lecteur" data-feature="affichage-plan">
          <div id="progression-bar" data-feature="compteur-progression"></div>
          <div id="lecteur-contenu" data-feature="affichage-plan"></div>
          <button id="btn-partage-wa" data-feature="partage-whatsapp">Partager sur WhatsApp</button>
          <button id="btn-copier" data-feature="copie-presse-papier">Copier le texte</button>
          <button id="btn-save" data-feature="sauvegarde-locale">Ajouter aux favoris</button>
        </section>
        <footer data-feature="mode-hors-ligne">
          <p><small>Application disponible hors-ligne</small></p>
        </footer>
      `);
    }

    // Navigation
    const navAccueil = document.getElementById("nav-accueil");
  if (navAccueil) navAccueil.addEventListener("click", () => afficherSection("section-accueil"));
  
  const navBiblio = document.getElementById("nav-biblio");
  if (navBiblio) navBiblio.addEventListener("click", () => {
    afficherSection("section-bibliotheque");
    renderListePlans(plans, document.getElementById("list-plans"));
  });
  
  const navFavoris = document.getElementById("nav-favoris");
  if (navFavoris) navFavoris.addEventListener("click", () => {
    afficherSection("section-favoris");
    const favorisIds = getFavoris();
    const favorisPlans = plans.filter(p => favorisIds.includes(p.id));
    renderListePlans(favorisPlans, document.getElementById("container-favoris"));
  });

  // Filtres
  const btnSex = document.getElementById("btn-filtre-sex");
  if (btnSex) btnSex.addEventListener("click", () => {
    const filtered = plans.filter(p => p.categorie === "Sexualité");
    renderListePlans(filtered, document.getElementById("list-plans"));
  });
  
  const btnId = document.getElementById("btn-filtre-id");
  if (btnId) btnId.addEventListener("click", () => {
    const filtered = plans.filter(p => p.categorie === "Identité");
    renderListePlans(filtered, document.getElementById("list-plans"));
  });

  // Sélection d'un plan
  const listPlans = document.getElementById("list-plans");
  if (listPlans) listPlans.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) {
      const id = parseInt(li.dataset.id);
      currentPlan = plans.find(p => p.id === id);
      const prog = getProgression();
      renderLecteur(currentPlan, document.getElementById("lecteur-contenu"), prog.includes(currentPlan.id));
      afficherSection("section-lecteur");
    }
  });

  // Actions
  const lecteurContenu = document.getElementById("lecteur-contenu");
  if (lecteurContenu) lecteurContenu.addEventListener("click", (e) => {
    if (e.target.id === "btn-terminer" && currentPlan) {
      marquerTermine(currentPlan.id);
      e.target.textContent = "Terminé";
      e.target.disabled = true;
      updateProgressionUI();
    }
  });

  const btnPartage = document.getElementById("btn-partage-wa");
  if (btnPartage) btnPartage.addEventListener("click", () => {
    if (currentPlan) partagerWhatsApp(currentPlan);
  });

  const btnCopier = document.getElementById("btn-copier");
  if (btnCopier) btnCopier.addEventListener("click", () => {
    if (currentPlan) copierPressePapier(currentPlan);
  });

  const btnSave = document.getElementById("btn-save");
  if (btnSave) btnSave.addEventListener("click", () => {
    if (currentPlan) {
      toggleFavori(currentPlan.id);
      alert("Favori mis à jour !");
    }
  });

  const updateProgressionUI = () => {
    const prog = getProgression();
    const pct = (prog.length / plans.length) * 100;
    mettreAJourProgression(pct);
  };

  updateProgressionUI();

  // Accueil par défaut
  afficherSection("section-accueil");
  } catch (e) {
    console.error("Erreur d'initialisation :", e);
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
