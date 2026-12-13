const cadre = document.getElementById("cadre-ecran");
const nombreVies = document.getElementById("nombre-vies");

let negatif = false;
let vies = 3;

function actualiserCadre() {
  const mode = negatif ? "negative" : "positive";
  cadre.style.borderImageSource = `url('resources/images/canvas/${mode}_${vies}.png')`;
  cadre.classList.toggle("negatif", negatif);
  nombreVies.textContent = `Vies : ${vies}`;
}

export function setVies(nombre) {
  const nouvellesVies = Math.max(0, Math.min(3, nombre));
  if (nouvellesVies !== vies) {
    vies = nouvellesVies;
    actualiserCadre();
  }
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
  if (event.repeat) return;

  if (event.key.toLowerCase() === "e") {
    negatif = !negatif;
    actualiserCadre();
    ecouteurs.slice().forEach((callback) => callback(negatif));
  }
});

actualiserCadre();
