// ===================== REFERÈNCIES AL DOM =====================
const formulari = document.getElementById("formulari");
const resum = document.getElementById("resum");

// Camps del formulari, indexats pel seu nom
const camps = {
  nom: document.getElementById("nom"),
  edat: document.getElementById("edat"),
  cp: document.getElementById("cp"),
  email: document.getElementById("email"),
  contrasenya: document.getElementById("contrasenya"),
  confirmacio: document.getElementById("confirmacio"),
  privacitat: document.getElementById("privacitat")
};

// Ordre en què s'omplen els camps
const ordre = ["nom", "edat", "cp", "email", "contrasenya", "confirmacio", "privacitat"];

const SIGNES_ESPECIALS = "!@#$%&?";

let campBloquejat = null; // camp invàlid que cal corregir abans de continuar
let ignoraBlur = false;   // true mentre es prem un botó (Esborrar, Enviar, Mostra)

// ===================== FUNCIONS AUXILIARS =====================

// Posa en majúscula la primera lletra de cada paraula (sense regex)
function posaMajuscules(text) {
  const paraules = text.trim().split(" ");
  const resultat = [];
  for (const paraula of paraules) {
    if (paraula !== "") {
      resultat.push(paraula.charAt(0).toUpperCase() + paraula.slice(1).toLowerCase());
    }
  }
  return resultat.join(" ");
}

// Comprova si un caràcter és un dígit
function esDigit(c) {
  return c >= "0" && c <= "9";
}

// Mostra o esborra el missatge d'error d'un camp i marca'l visualment
function mostraError(nomCamp, missatge) {
  document.getElementById("error-" + nomCamp).textContent = missatge;
  camps[nomCamp].classList.toggle("invalid", missatge !== "");
}

// ===================== VALIDADORS =====================
// Cada validador retorna "" si és correcte o un missatge d'error.

function validaNom() {
  const text = posaMajuscules(camps.nom.value);
  if (text === "") return "Introdueix el teu nom i cognoms.";
  if (text.split(" ").length < 2) return "Escriu com a mínim un nom i un cognom.";
  for (const c of text) {
    if (esDigit(c)) return "El nom no pot contenir números.";
  }
  return "";
}

function validaEdat() {
  if (camps.edat.value === "") return "Selecciona un rang d'edat.";
  return "";
}

function validaCodiPostal() {
  const cp = camps.cp.value;
  if (cp.length !== 5) return "El codi postal ha de tenir exactament 5 dígits.";
  for (const c of cp) {
    if (!esDigit(c)) return "El codi postal només pot contenir dígits.";
  }
  return "";
}

function validaEmail() {
  const email = camps.email.value.trim();
  const parts = email.split("@");
  if (parts.length !== 2) return "El correu ha de tenir una sola @.";
  if (parts[0] === "") return "Falta el text abans de la @.";
  const domini = parts[1];
  const posicioPunt = domini.indexOf(".");
  if (posicioPunt === -1) return "Ha d'haver-hi com a mínim un punt després de la @.";
  if (posicioPunt === 0 || domini.endsWith(".")) return "El punt no pot ser al principi ni al final del domini.";
  return "";
}

function validaContrasenya() {
  const text = camps.contrasenya.value;
  let majuscules = 0, minuscules = 0, digits = 0, signes = 0;

  for (const c of text) {
    if (c >= "A" && c <= "Z") majuscules++;
    else if (c >= "a" && c <= "z") minuscules++;
    else if (esDigit(c)) digits++;
    else if (SIGNES_ESPECIALS.includes(c)) signes++;
  }

  const falta = [];
  if (text.length < 8) falta.push("mínim 8 caràcters");
  if (majuscules < 1) falta.push("una majúscula");
  if (minuscules < 1) falta.push("una minúscula");
  if (digits < 2) falta.push("dos dígits");
  if (signes < 1) falta.push("un signe especial (" + SIGNES_ESPECIALS + ")");

  if (falta.length > 0) return "Falta: " + falta.join(", ") + ".";
  return "";
}

function validaConfirmacio() {
  if (camps.confirmacio.value === "") return "Confirma la contrasenya.";
  if (camps.confirmacio.value !== camps.contrasenya.value) return "Les contrasenyes no coincideixen.";
  return "";
}

function validaPrivacitat() {
  if (!camps.privacitat.checked) return "Cal acceptar la política de privacitat.";
  return "";
}

const validadors = {
  nom: validaNom,
  edat: validaEdat,
  cp: validaCodiPostal,
  email: validaEmail,
  contrasenya: validaContrasenya,
  confirmacio: validaConfirmacio,
  privacitat: validaPrivacitat
};

// Valida un camp, mostra l'error i retorna true si és vàlid
function validaCamp(nomCamp) {
  const missatge = validadors[nomCamp]();
  mostraError(nomCamp, missatge);
  return missatge === "";
}

// ===================== VALIDACIÓ PROGRESSIVA =====================

// En escriure, es valida el camp i es mostra el missatge (sense bloquejar)
function alCanviarCamp(nomCamp) {
  validaCamp(nomCamp);
  // Si canvia la contrasenya i ja hi ha confirmació, es torna a comprovar
  if (nomCamp === "contrasenya" && camps.confirmacio.value !== "") {
    validaCamp("confirmacio");
  }
}

// En sortir d'un camp: si és invàlid, s'hi torna el focus (no es pot avançar)
function alSortirDelCamp(nomCamp) {
  if (ignoraBlur) return;
  if (campBloquejat !== null && campBloquejat !== nomCamp) return;

  if (nomCamp === "nom") {
    camps.nom.value = posaMajuscules(camps.nom.value);
  }

  if (validaCamp(nomCamp)) {
    campBloquejat = null;
  } else {
    campBloquejat = nomCamp;
    setTimeout(() => camps[nomCamp].focus(), 0);
  }
}

for (const nomCamp of ordre) {
  const camp = camps[nomCamp];
  const esquema = (camp.tagName === "SELECT" || camp.type === "checkbox") ? "change" : "input";
  camp.addEventListener(esquema, () => alCanviarCamp(nomCamp));
  camp.addEventListener("blur", () => alSortirDelCamp(nomCamp));
}

// Els botons i les caselles "Mostra" no han de provocar el bloqueig del camp
document.querySelectorAll(".lliure").forEach((element) => {
  element.addEventListener("mousedown", () => { ignoraBlur = true; });
  element.addEventListener("click", () => {
    setTimeout(() => { ignoraBlur = false; }, 0);
  });
});

// ===================== MOSTRAR / OCULTAR CONTRASENYES =====================

function alternaVisibilitat(camp, casella) {
  camp.type = casella.checked ? "text" : "password";
}

document.getElementById("mostra-contrasenya").addEventListener("change", (e) => {
  alternaVisibilitat(camps.contrasenya, e.target);
});
document.getElementById("mostra-confirmacio").addEventListener("change", (e) => {
  alternaVisibilitat(camps.confirmacio, e.target);
});

// ===================== RESUM =====================

// Mostra la confirmació i les dades introduïdes (SENSE contrasenyes)
function mostraResum() {
  resum.innerHTML = "";

  const titol = document.createElement("h2");
  titol.textContent = "Formulari enviat correctament";
  resum.appendChild(titol);

  const llista = document.createElement("ul");
  const dades = [
    ["Nom i cognoms", camps.nom.value],
    ["Rang d'edat", camps.edat.value],
    ["Codi postal", camps.cp.value],
    ["Correu electrònic", camps.email.value.trim()]
  ];
  for (const [etiqueta, valor] of dades) {
    const li = document.createElement("li");
    li.textContent = etiqueta + ": " + valor;
    llista.appendChild(li);
  }
  resum.appendChild(llista);
  resum.hidden = false;
}

// ===================== ENVIAR I ESBORRAR =====================

formulari.addEventListener("submit", (e) => {
  e.preventDefault();
  campBloquejat = null;
  camps.nom.value = posaMajuscules(camps.nom.value);

  let primerError = null;
  for (const nomCamp of ordre) {
    if (!validaCamp(nomCamp) && primerError === null) {
      primerError = nomCamp;
    }
  }

  if (primerError !== null) {
    resum.hidden = true;
    camps[primerError].focus();
    return;
  }
  mostraResum();
});

// Esborrar: es restableixen camps, missatges, visibilitat i resum
formulari.addEventListener("reset", () => {
  campBloquejat = null;
  for (const nomCamp of ordre) {
    mostraError(nomCamp, "");
  }
  camps.contrasenya.type = "password";
  camps.confirmacio.type = "password";
  resum.hidden = true;
  resum.innerHTML = "";
});
