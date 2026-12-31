export const getFavoris = () => {
  try {
    return JSON.parse(localStorage.getItem("favoris")) || [];
  } catch (e) {
    return [];
  }
};

export const toggleFavori = (id) => {
  let favoris = getFavoris();
  if (favoris.includes(id)) {
    favoris = favoris.filter(f => f !== id);
  } else {
    favoris.push(id);
  }
  localStorage.setItem("favoris", JSON.stringify(favoris));
  return favoris;
};

export const getProgression = () => {
  try {
    return JSON.parse(localStorage.getItem("progression")) || [];
  } catch (e) {
    return [];
  }
};

export const marquerTermine = (id) => {
  let prog = getProgression();
  if (!prog.includes(id)) {
    prog.push(id);
    localStorage.setItem("progression", JSON.stringify(prog));
  }
  return prog;
};
