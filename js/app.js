import { plans } from "./data.js";
import { getFavoris, toggleFavori, getProgression, marquerTermine } from "./storage.js";
import { afficherSection, renderListePlans, renderLecteur, mettreAJourProgression } from "./ui-engine.js";
import { partagerWhatsApp, copierPressePapier } from "./actions.js";

let currentPlan = null;

const init = () => {
  // Injection de secours si le body est vide
  if (!document.getElementById("nav-accueil")) {
    document.body.innerHTML = `
      <nav>
        <button id="nav-accueil" data-feature="navigation-app">Accueil</button>
        <button id="nav-biblio" data-feature="navigation-app">Plans</button>
        <button id="nav-favoris" data-feature="navigation-app">Favoris</button>
      </nav>
      <section id="section-accueil" class="active">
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
        <div id="container-favoris"></div>
      </section>
      <section id="section-lecteur" data-feature="affichage-plan">
        <div id="progression-bar" data-feature="compteur-progression"></div>
        <div id="lecteur-contenu"></div>
        <button id="btn-partage-wa" data-feature="partage-whatsapp">Partager sur WhatsApp</button>
        <button id="btn-copier" data-feature="copie-presse-papier">Copier le texte</button>
        <button id="btn-save" data-feature="sauvegarde-locale">Ajouter aux favoris</button>
      </section>
      <footer data-feature="mode-hors-ligne">
        <p><small>Application disponible hors-ligne</small></p>
      </footer>
    `;
  }

  // Navigation
  document.getElementById("nav-accueil").addEventListener("click", () => afficherSection("section-accueil"));
  document.getElementById("nav-biblio").addEventListener("click", () => {
    afficherSection("section-bibliotheque");
    renderListePlans(plans, document.getElementById("list-plans"));
  });
  document.getElementById("nav-favoris").addEventListener("click", () => {
    afficherSection("section-favoris");
    const favorisIds = getFavoris();
    const favorisPlans = plans.filter(p => favorisIds.includes(p.id));
    renderListePlans(favorisPlans, document.getElementById("container-favoris"));
  });

  // Filtres
  document.getElementById("btn-filtre-sex").addEventListener("click", () => {
    const filtered = plans.filter(p => p.categorie === "Sexualité");
    renderListePlans(filtered, document.getElementById("list-plans"));
  });
  document.getElementById("btn-filtre-id").addEventListener("click", () => {
    const filtered = plans.filter(p => p.categorie === "Identité");
    renderListePlans(filtered, document.getElementById("list-plans"));
  });

  // Sélection d'un plan
  document.getElementById("list-plans").addEventListener("click", (e) => {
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
  document.getElementById("lecteur-contenu").addEventListener("click", (e) => {
    if (e.target.id === "btn-terminer" && currentPlan) {
      marquerTermine(currentPlan.id);
      e.target.textContent = "Terminé";
      e.target.disabled = true;
      updateProgressionUI();
    }
  });

  document.getElementById("btn-partage-wa").addEventListener("click", () => {
    if (currentPlan) partagerWhatsApp(currentPlan);
  });

  document.getElementById("btn-copier").addEventListener("click", () => {
    if (currentPlan) copierPressePapier(currentPlan);
  });

  document.getElementById("btn-save").addEventListener("click", () => {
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
};

document.addEventListener("DOMContentLoaded", init);
