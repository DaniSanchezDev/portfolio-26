import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

// El tema inicial lo aplica public/theme-init.js antes de pintar,
// así que aquí solo leemos la clase que ya tiene <html>.
const ThemeToggle = ({ className }) => {
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  // Hay dos interruptores (escritorio y menú móvil): ambos siguen a <html>.
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() =>
      setIsDarkMode(root.classList.contains("dark")),
    );
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !isDarkMode;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDarkMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className={cn(
        "group inline-flex items-center gap-2 text-muted transition-colors hover:text-ink",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-3 w-3 border border-current",
          isDarkMode ? "bg-transparent" : "bg-current",
        )}
      />
      {isDarkMode ? "oscuro" : "claro"}
    </button>
  );
};

export default ThemeToggle;
