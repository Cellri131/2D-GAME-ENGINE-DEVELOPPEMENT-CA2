const cadre = document.getElementById("cadre-ecran");
const nombreVies = document.getElementById("nombre-vies");
const etoiles = document.getElementById("etoiles");
const progression = document.getElementById("progression");
const progressionMarqueur = document.getElementById("progression-marqueur");
const gameOver = document.getElementById("game-over");

let negatif = false;
let vies = 3;

function actualiserCadre() {
  const mode = negatif ? "negative" : "positive";
  cadre.style.borderImageSource = `url('resources/images/canvas/${mode}_${vies}.png')`;
  cadre.classList.toggle("negatif", negatif);
  nombreVies.textContent = `Lives : ${vies}`;
}

export function setVies(nombre) {
  const nouvellesVies = Math.max(0, Math.min(3, nombre));
  if (nouvellesVies !== vies) {
    vies = nouvellesVies;
    actualiserCadre();
  }
}

export function initialiserIndicateurs(nombreEtoiles) {
  gameOver.hidden = true;
  etoiles.replaceChildren();
  for (let i = 0; i < nombreEtoiles; i++) {
    const image = document.createElement("img");
    image.src = "resources/images/collectible/star.png";
    image.alt = `Pièce étoile ${i + 1} non récupérée`;
    etoiles.appendChild(image);
  }
  etoiles.hidden = false;
  progression.hidden = false;
  setProgression(0);
}

export function afficherGameOver() {
  gameOver.hidden = false;
}

export function setEtoiles(recuperees) {
  recuperees.forEach((recuperee, index) => {
    const image = etoiles.children[index];
    image.classList.toggle("recuperee", recuperee);
    image.alt = `Pièce étoile ${index + 1} ${recuperee ? "récupérée" : "non récupérée"}`;
  });
}

export function setProgression(valeur) {
  const pourcentage = Math.round(Math.max(0, Math.min(1, valeur)) * 100);
  progressionMarqueur.style.left = `${pourcentage}%`;
  progression.setAttribute("aria-valuenow", pourcentage);
}

const ecouteurs = [];

export function estNegatif() {
  return negatif;
}

// Appelle callback(negatif) à chaque changement de forme ; retourne la fonction de désinscription.
export function surChangementForme(callback) {
  ecouteurs.push(callback);
  return () => ecouteurs.splice(ecouteurs.indexOf(callback), 1);
}

document.addEventListener("keydown", (event) => {
  if (event.repeat || !gameOver.hidden) return;

  if (event.key.toLowerCase() === "e") {
    negatif = !negatif;
    actualiserCadre();
    ecouteurs.slice().forEach((callback) => callback(negatif));
  }
});

actualiserCadre();
