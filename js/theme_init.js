// Appliqué avant l'affichage de la page pour éviter le "flash" de thème
(function () {
  let theme = "dark";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      theme = "light";
    }
  } catch (error) {
    // localStorage peut être bloqué : on garde le thème sombre
  }
  document.documentElement.setAttribute("data-theme", theme);
})();