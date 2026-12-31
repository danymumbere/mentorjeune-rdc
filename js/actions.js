/**
 * Module d'actions utilisateur pour MentorJeune RDC
 * Gère le partage et la manipulation de texte.
 */

/**
 * Partage le contenu du plan via WhatsApp
 * @param {Object} plan - L'objet plan contenant titre et contenu
 */
export const partagerWhatsApp = (plan) => {
  if (!plan) return;
  const message = `Découverte MentorJeune : ${plan.titre}\n\n${plan.contenu}`;
  const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
};

/**
 * Copie le contenu du plan dans le presse-papier
 * @param {Object} plan - L'objet plan contenant titre et contenu
 */
export const copierPressePapier = (plan) => {
  if (!plan) return;
  const text = `${plan.titre}: ${plan.contenu}`;
  navigator.clipboard.writeText(text)
    .then(() => alert("Contenu copié avec succès !"))
    .catch(err => console.error("Erreur lors de la copie : ", err));
};

/**
 * Formate le texte pour l'affichage
 * @param {string} text 
 * @returns {string}
 */
export const formaterTexte = (text) => {
  return text.trim().replace(/\n/g, "<br>");
};
