// Aplica el tema guardado antes del primer pintado para evitar el parpadeo.
// Es un archivo propio (no inline) para respetar la CSP de vercel.json.
(function () {
  try {
    var stored = localStorage.getItem("theme");
    document.documentElement.classList.toggle("dark", stored !== "light");
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
