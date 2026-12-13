// Ajoute la classe "js" sur <html> : le CSS sait que JavaScript est actif
document.documentElement.classList.add("js");

// ===== 0. Toujours démarrer en haut de la page au chargement =====
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual"; // le navigateur ne rejoue plus l'ancienne position
}

function resetToTop() {
  if (window.location.hash) {
    // Retire le #section de l'adresse sans recharger la page
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

resetToTop();
window.addEventListener("load", resetToTop);

// ===== 1. Année dynamique dans le footer =====
const yearElement = document.querySelector("#year");
yearElement.textContent = new Date().getFullYear();

// ===== 2. Menu hamburger =====
const navToggle = document.querySelector("#nav-toggle");
const navMenu = document.querySelector("#nav-menu");

function closeMenu() {
  navMenu.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Ouvrir le menu");
}

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

// Ferme le menu quand on clique sur un lien
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Ferme le menu avec la touche Échap
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// ===== 3. Thème clair / sombre =====
const themeToggle = document.querySelector("#theme-toggle");
const root = document.documentElement;

themeToggle.addEventListener("click", () => {
  const newTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", newTheme);
  try {
    localStorage.setItem("theme", newTheme);
  } catch (error) {
    // Stockage indisponible : le thème change quand même pour cette visite
  }
});


// ===== 4. Apparition progressive au scroll =====
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // une seule fois
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// ===== 5. Bouton retour en haut =====
const backToTop = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});