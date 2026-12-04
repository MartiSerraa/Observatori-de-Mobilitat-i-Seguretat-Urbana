/*
  Resolució dels exercicis de la Part 2.
  Treballa amb la variable global obj (definida a js/script.js), un array
  d'objectes amb els accidents carregats. No es modifica js/script.js.
*/

const NOM_DESCONEGUT = "Districte desconegut o no identificat";

// ===================== FUNCIONS AUXILIARS =====================

// Retorna la zona de resultats de la pàgina
function obteZonaResultats() {
  return document.getElementById("resultats");
}

// Comprova que ja s'ha carregat el CSV
function hiHaDades() {
  return Array.isArray(obj) && obj.length > 0;
}

// Mostra un avís si encara no s'ha carregat cap fitxer
function mostraAvisSenseDades() {
  const zona = obteZonaResultats();
  zona.replaceChildren();
  const avis = document.createElement("p");
  avis.className = "estat-buit";
  avis.textContent = "Carrega primer el fitxer CSV de 2025 per veure els resultats.";
  zona.appendChild(avis);
}

// Formata un número amb separador de milers (p. ex. 12.345)
function formataNumero(numero) {
  return numero.toLocaleString("ca-ES");
}

// Crea una targeta de resultat amb títol, valor destacat i detall opcional
function creaTargeta(titol, valor, detall) {
  const targeta = document.createElement("div");
  targeta.className = "res-targeta";

  const etiqueta = document.createElement("p");
  etiqueta.className = "res-etiqueta";
  etiqueta.textContent = titol;

  const destacat = document.createElement("p");
  destacat.className = "res-valor";
  destacat.textContent = valor;

  targeta.append(etiqueta, destacat);

  if (detall) {
    const text = document.createElement("p");
    text.className = "res-detall";
    text.textContent = detall;
    targeta.appendChild(text);
  }
  return targeta;
}

// Compta els accidents de cada districte. Retorna un array d'objectes
// { codi, nom, total } ordenat per codi, amb el districte desconegut (-1) al final.
function comptaPerDistricte() {
  const grups = new Map();

  for (const accident of obj) {
    if (!grups.has(accident.nDist)) {
      grups.set(accident.nDist, {
        codi: accident.nDist,
        nom: accident.nDist === -1 ? NOM_DESCONEGUT : accident.districte,
        total: 0
      });
    }
    grups.get(accident.nDist).total++;
  }

  return [...grups.values()].sort((a, b) => {
    if (a.codi === -1) return 1;
    if (b.codi === -1) return -1;
    return a.codi - b.codi;
  });
}

// ===================== EXERCICI 2.1 =====================
// Mostra el nombre total d'accidents de l'any carregat
function exercici01() {
  if (!hiHaDades()) {
    mostraAvisSenseDades();
    return;
  }

  const zona = obteZonaResultats();
  zona.replaceChildren(
    creaTargeta("Total d'accidents registrats", formataNumero(obj.length))
  );
}

// ===================== EXERCICI 2.2 =====================
// Determina el dia de la setmana amb més accidents
function exercici02() {
  if (!hiHaDades()) {
    mostraAvisSenseDades();
    return;
  }

  // Comptem els accidents de cada dia de la setmana
  const comptador = {};
  for (const accident of obj) {
    comptador[accident.diaSet] = (comptador[accident.diaSet] || 0) + 1;
  }

  // Busquem el màxim
  let maxim = 0;
  for (const dia in comptador) {
    if (comptador[dia] > maxim) maxim = comptador[dia];
  }

  // Recollim els dies que arriben al màxim (per si hi ha empat)
  const dies = [];
  for (const dia in comptador) {
    if (comptador[dia] === maxim) dies.push(dia);
  }

  const zona = obteZonaResultats();
  zona.replaceChildren(
    creaTargeta(
      "Dia de la setmana amb més accidents",
      dies.join(" i "),
      formataNumero(maxim) + " accidents"
    )
  );
}

// ===================== EXERCICI 2.3 =====================
// Genera una llista HTML amb els accidents de cada districte
function exercici03() {
  if (!hiHaDades()) {
    mostraAvisSenseDades();
    return;
  }

  const districtes = comptaPerDistricte();

  const titol = document.createElement("h3");
  titol.textContent = "Accidents per districte";

  const llista = document.createElement("ul");
  llista.className = "res-llista";

  for (const districte of districtes) {
    const element = document.createElement("li");
    if (districte.codi === -1) element.classList.add("res-desconegut");

    const nom = document.createElement("span");
    nom.textContent = districte.nom;

    const total = document.createElement("strong");
    total.textContent = formataNumero(districte.total);

    element.append(nom, total);
    llista.appendChild(element);
  }

  const peu = document.createElement("p");
  peu.className = "res-total";
  peu.textContent = "Total: " + formataNumero(obj.length) + " accidents";

  obteZonaResultats().replaceChildren(titol, llista, peu);
}

// ===================== EXERCICI 2.4 =====================
// Mostra el total d'accidents del districte seleccionat al selector.
// codis: codis de districte en el mateix ordre que les opcions del select.
function mostraTotalDistricte(selector, codis, sortida) {
  const posicio = selector.selectedIndex;
  const codi = codis[posicio];
  const nom = selector.options[posicio].textContent;

  let total = 0;
  for (const accident of obj) {
    if (accident.nDist === codi) total++;
  }

  const percentatge = ((total / obj.length) * 100).toFixed(1).replace(".", ",");

  sortida.replaceChildren(
    creaTargeta(
      "Accidents a " + nom,
      formataNumero(total),
      percentatge + " % del total de la ciutat"
    )
  );
}

function exercici04() {
  if (!hiHaDades()) {
    mostraAvisSenseDades();
    return;
  }

  creaFormulari(); // funció de script.js: esborra #resultats i hi crea el selector

  const selector = document.getElementById("districtes");
  if (!selector) return;

  // Contenidor on es mostra el total, sota el selector
  const sortida = document.createElement("div");
  sortida.id = "resultat-districte";
  obteZonaResultats().appendChild(sortida);

  // script.js ordena les opcions pel codi de districte; fem el mateix aquí
  const codis = [...new Set(obj.map((accident) => accident.nDist))].sort((a, b) => a - b);

  selector.addEventListener("change", () => {
    mostraTotalDistricte(selector, codis, sortida);
  });

  // Mostrem ja el districte seleccionat per defecte
  mostraTotalDistricte(selector, codis, sortida);
}

// ===================== ESDEVENIMENTS DEL MENÚ =====================
// L'HTML no té controladors d'esdeveniments: els connectem aquí.
document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);
document.getElementById("exer03").addEventListener("click", exercici03);
document.getElementById("exer04").addEventListener("click", exercici04);
