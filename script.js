// Burger-Menü Toggle
const burgerMenu = document.querySelector('.burger-menu');
const navLinks = document.querySelector('.nav-links');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Menü schliessen bei Link-Klick
document.querySelectorAll('.navlink').forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// amount calculator //

document.getElementById("portionenButton").addEventListener("click", function () {
    const portionen = parseFloat(document.getElementById("portionenInput").value);
    if (isNaN(portionen) || portionen < 1) {
      alert("Bitte gib eine gültige Anzahl an Portionen ein (mindestens 1).");
      return;
    }

    const mengen = document.querySelectorAll(".menge");

    mengen.forEach(span => {
      const basis = parseFloat(span.dataset.basis);
      if (!isNaN(basis)) {
        let neueMenge = (basis / 4) * portionen;

        // Runde sinnvoll: Ganze Zahlen oder halbe Schritte
        neueMenge = Math.round(neueMenge * 2) / 2;

        // Ausgabe: Komma für 0.5
        span.textContent = neueMenge % 1 === 0 ? neueMenge : neueMenge.toString().replace(".", ",");
      }
    });
  });

  function sendMail(event){
    event.preventDefault();
    const data = new FormData(event.target);

    fetch("https://formspree.io/f/xblgbzgj", {
        method: "POST",
        body: new FormData(event.target),
        headers: {
            'Accept': 'application/json'
        }
    }).then(() => {
        window.location.href = "./send_mail.html";
    }).catch((error) => {
        console.log(error);
    });
}

  