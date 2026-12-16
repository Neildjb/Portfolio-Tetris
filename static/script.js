// ---------- 1. Arrière-plan animé ----------
const background = document.querySelector(".background");
const shapes = ["piece-t", "piece-l", "piece-s", "piece-i", "piece-o"];
const colors = ["var(--violet-clair)", "var(--bleu)", "var(--cyan)"];

for (let i = 0; i < 24; i++) {
  const piece = document.createElement("div");
  const duration = 15 + Math.random() * 15; // entre 15 et 30 secondes

  piece.classList.add("piece", shapes[i % shapes.length]);
  piece.style.color = colors[i % colors.length];
  piece.style.left = Math.random() * 100 + "%";
  piece.style.animationDuration = duration + "s";
  // Un délai négatif : la pièce est déjà en train de tomber au chargement
  piece.style.animationDelay = -Math.random() * duration + "s";

  background.append(piece);
}

// ---------- 2. Menu sur mobile ----------
const menu = document.querySelector(".menu");
const menuButton = document.querySelector(".menu-button");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Le menu se referme quand on choisit une section
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", false);
});

// ---------- 3. Lien actif dans le menu ----------
// On surveille quelle section se trouve au milieu de l'écran
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = document.querySelector(`.menu a[href="#${entry.target.id}"]`);
    link.classList.toggle("active", entry.isIntersecting);
  });
}, { rootMargin: "-50% 0px -50% 0px" });

document.querySelectorAll("section").forEach((section) => observer.observe(section));

// ---------- 4. Projets : carrousel et filtres ----------
const allProjects = [...document.querySelectorAll(".project")];
const counter = document.querySelector("#counter");
const filterButtons = document.querySelectorAll(".filters button");
let projects = allProjects; // les projets gardés par le filtre
let current = 0; // numéro du projet affiché (on compte à partir de 0)

function showProject(number) {
  allProjects.forEach((project) => project.classList.remove("active")); // cache tout

  if (projects.length === 0) {
    counter.textContent = "Aucun projet";
    return;
  }

  // Le % permet de revenir au premier projet après le dernier, et inversement
  current = (number + projects.length) % projects.length;
  projects[current].classList.add("active"); // affiche le projet choisi
  counter.textContent = `${current + 1} / ${projects.length}`;
}

document.querySelector("#previous").addEventListener("click", () => showProject(current - 1));
document.querySelector("#next").addEventListener("click", () => showProject(current + 1));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    // data-tech="go html-css" devient la liste ["go", "html-css"]
    projects = allProjects.filter((project) =>
      filter === "tous" || project.dataset.tech.split(" ").includes(filter)
    );

    // Seul le bouton cliqué est marqué comme choisi
    filterButtons.forEach((other) => other.setAttribute("aria-pressed", other === button));
    showProject(0);
  });
});

// ---------- 5. Mode sombre / mode clair ----------
const page = document.documentElement; // la balise <html>
const themeButton = document.querySelector(".theme-button");

function updateThemeButton() {
  const isLight = page.classList.contains("light");
  themeButton.textContent = isLight ? "☾" : "☀";
  themeButton.setAttribute("aria-label", isLight ? "Passer en mode sombre" : "Passer en mode clair");
}

themeButton.addEventListener("click", () => {
  const isLight = page.classList.toggle("light");
  localStorage.setItem("theme", isLight ? "light" : "dark"); // garde le choix en mémoire
  updateThemeButton();
});

updateThemeButton();

// ---------- 6. Apparition des sections ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target); // l'animation ne se joue qu'une fois
  });
}, { threshold: 0.15 }); // quand 15 % de la section est à l'écran

// Toutes les sections sauf l'accueil, déjà visible à l'ouverture du site
document.querySelectorAll("section:not(#accueil)").forEach((section) => {
  section.classList.add("reveal");
  revealObserver.observe(section);
});

// ---------- 7. Formulaire de contact ----------
const form = document.querySelector("#contact-form");
const sendButton = document.querySelector("#send");
const formStatus = document.querySelector("#form-status");

// Pour chaque champ : la règle à respecter et le message si elle ne l'est pas.
// Les mêmes règles sont dans main.go : il faut les modifier aux deux endroits.
const rules = {
  name: {
    isValid: (text) => text.length >= 2,
    error: "Le nom doit contenir au moins 2 caractères.",
  },
  email: {
    // du texte, un @, du texte, un point, du texte
    isValid: (text) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text),
    error: "Écris une adresse valide, par exemple nom@exemple.fr.",
  },
  message: {
    isValid: (text) => text.length >= 10,
    error: "Le message doit contenir au moins 10 caractères.",
  },
};

// Vérifie un champ, affiche ou efface son erreur, et renvoie true s'il est correct
function checkField(field) {
  const rule = rules[field.name];
  const isValid = rule.isValid(field.value.trim());

  document.querySelector(`#${field.id}-error`).textContent = isValid ? "" : rule.error;
  field.classList.toggle("valid", isValid);
  field.classList.toggle("invalid", !isValid);
  field.setAttribute("aria-invalid", !isValid);
  return isValid;
}

function showStatus(text, className) {
  formStatus.textContent = text;
  formStatus.className = className;
}

const fields = [...form.querySelectorAll("input, textarea")];

// "input" se déclenche à chaque caractère tapé
fields.forEach((field) => {
  field.addEventListener("input", () => {
    checkField(field);
    showStatus("", "");
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // empêche la page de se recharger

  const wrongFields = fields.filter((field) => !checkField(field));
  if (wrongFields.length > 0) {
    wrongFields[0].focus();
    return;
  }

  sendButton.disabled = true; // évite d'envoyer deux fois
  try {
    const response = await fetch("/contact", {
      method: "POST",
      body: new URLSearchParams(new FormData(form)),
    });
    const text = await response.text();

    if (response.ok) {
      showStatus(text, "status-success");
      form.reset();
      fields.forEach((field) => field.classList.remove("valid"));
    } else {
      showStatus(text, "status-error");
    }
  } catch {
    showStatus("Le serveur ne répond pas. Réessaie plus tard.", "status-error");
  }
  sendButton.disabled = false;
});

// ---------- 8. Compteur de visites ----------
// localStorage garde le nombre dans ce navigateur, même quand on le ferme.
// Chaque visiteur voit donc ses propres visites, pas celles des autres.
let visits = Number(localStorage.getItem("visits")) || 0; // 0 à la première visite

// sessionStorage dure tant que l'onglet est ouvert : recharger la page
// ne compte donc pas comme une nouvelle visite.
if (!sessionStorage.getItem("visited")) {
  visits = visits + 1;
  localStorage.setItem("visits", visits);
  sessionStorage.setItem("visited", "yes");
}

document.querySelector("#visits").textContent = visits;
