// Menú desplegable en pantalles petites
const botoMenu = document.querySelector(".menu-boto");
const menu = document.getElementById("menu");
botoMenu.addEventListener("click", () => {
  const obert = menu.classList.toggle("obert");
  botoMenu.setAttribute("aria-expanded", obert);
});

// FAQ desplegable: mostra/amaga la resposta del botó clicat
document.querySelectorAll(".faq button").forEach((boto) => {
  boto.addEventListener("click", () => {
    const resposta = document.getElementById(boto.getAttribute("aria-controls"));
    const obert = boto.getAttribute("aria-expanded") === "true";
    boto.setAttribute("aria-expanded", !obert);
    resposta.hidden = obert;
  });
});

// Filtre de campanyes per categoria
const filtres = document.querySelectorAll(".filtres button");
filtres.forEach((boto) => {
  boto.addEventListener("click", () => {
    const tema = boto.dataset.filtre;
    filtres.forEach((b) => b.classList.toggle("actiu", b === boto));
    let visibles = 0;
    document.querySelectorAll(".targetes article").forEach((t) => {
      const mostra = tema === "tots" || t.dataset.cat === tema;
      t.hidden = !mostra;
      if (mostra) visibles++;
    });
    document.getElementById("recompte").textContent = visibles + " campanyes mostrades";
  });
});

// Formulari de contacte validat (sense expressions regulars)
const formulari = document.getElementById("contacte");
if (formulari) {
  // Retorna el missatge d'error d'un camp, o "" si és vàlid
  function errorDe(id, valor) {
    valor = valor.trim();
    if (id === "nom") return valor.length < 2 ? "Escriu el teu nom (mínim 2 lletres)." : "";
    if (id === "missatge") return valor.length < 10 ? "El missatge ha de tenir almenys 10 caràcters." : "";
    const arrova = valor.indexOf("@");
    const correcte = arrova > 0 && arrova === valor.lastIndexOf("@") && valor.indexOf(".", arrova) > arrova + 1 && !valor.endsWith(".");
    return correcte ? "" : "Escriu un correu vàlid, per exemple nom@exemple.cat.";
  }
  function valida(camp) {
    const text = errorDe(camp.id, camp.value);
    document.getElementById("e-" + camp.id).textContent = text;
    camp.classList.toggle("invalid", text !== "");
    return text === "";
  }
  const camps = [...formulari.querySelectorAll("input, textarea")];
  camps.forEach((c) => c.addEventListener("blur", () => valida(c)));
  formulari.addEventListener("submit", (e) => {
    e.preventDefault();
    const totBe = camps.map(valida).every(Boolean);
    document.getElementById("confirmacio").textContent = totBe ? "Gràcies! Hem rebut el teu missatge." : "";
    if (totBe) formulari.reset();
  });
}
