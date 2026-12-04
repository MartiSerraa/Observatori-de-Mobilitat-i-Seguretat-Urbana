const form = document.getElementById("formulari");

function setError(id, missatge) {
  document.getElementById("error-" + id).textContent = missatge;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  const nom = form.nom.value.trim();
  const email = form.email.value.trim();
  const tipus = form.tipus.value;
  const descripcio = form.descripcio.value.trim();

  setError("nom", "");
  setError("email", "");
  setError("tipus", "");
  setError("descripcio", "");

  if (nom.length < 2) {
    setError("nom", "Introdueix un nom vàlid.");
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("email", "Correu no vàlid.");
    valid = false;
  }
  if (tipus === "") {
    setError("tipus", "Selecciona un tipus.");
    valid = false;
  }
  if (descripcio.length < 10) {
    setError("descripcio", "Mínim 10 caràcters.");
    valid = false;
  }

  if (valid) {
    alert("Formulari enviat correctament!");
    form.reset();
  }
});
