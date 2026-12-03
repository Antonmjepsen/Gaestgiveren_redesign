const password = "gaesten2026";

if (sessionStorage.getItem("loggedIn") !== "true") {
  let input = prompt("Indtast adgangskode:");

  while (input !== password) {
    input = prompt("Forkert adgangskode. Prøv igen:");
  }

  sessionStorage.setItem("loggedIn", "true");
}
