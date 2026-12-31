import { plans } from "./data.js";
import { getFavoris, toggleFavori, getProgression, marquerTermine } from "./storage.js";
import { afficherSection, renderListePlans, renderLecteur, mettreAJourProgression } from "./ui-engine.js";
import { partagerWhatsApp, copierPressePapier } from "./actions.js";

let currentPlan = null;

const init = () => {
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
