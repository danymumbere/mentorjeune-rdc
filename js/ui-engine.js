export const afficherSection = (idSection) => {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  const section = document.getElementById(idSection);
  if (section) section.classList.add("active");
};

export const renderListePlans = (plans, container) => {
  container.innerHTML = plans.map(p => `
    <li data-id="${p.id}">
      <strong>Jour ${p.jour} : ${p.titre}</strong> (${p.categorie})
    </li>
  `).join("");
};

export const renderLecteur = (plan, container, estTermine) => {
  container.innerHTML = `
    <h2>Jour ${plan.jour} : ${plan.titre}</h2>
    <p>${plan.contenu}</p>
    <button id="btn-terminer" ${estTermine ? 'disabled' : ''}>
      ${estTermine ? 'Terminé' : 'Marquer comme terminé'}
    </button>
  `;
};

export const mettreAJourProgression = (pourcentage) => {
  const bar = document.querySelector("#progression-bar::after");
  // Note: On manipule le style via une classe ou un style inline si nécessaire
  const barElement = document.getElementById("progression-bar");
  if (barElement) {
    barElement.style.setProperty('--progress', `${pourcentage}%`);
  }
};
