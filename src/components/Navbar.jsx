import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "proyectos", href: "#projects" },
  { name: "habilidades", href: "#skills" },
  { name: "sobre mí", href: "#about" },
  { name: "contacto", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Marca con ">" la sección que está en pantalla.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[200] transition-[background-color,padding] duration-300",
        isScrolled ? "bg-ground/90 py-3 backdrop-blur-[2px]" : "py-6",
      )}
    >
      <nav className="shell flex items-center justify-between gap-6" aria-label="Principal">
        <a href="#hero" className="flex items-baseline gap-3 text-ink" aria-label="Daniel Sánchez, inicio">
          <span className="text-lg tracking-[0.12em]">ds</span>
          <span aria-hidden="true" className="inline-block h-[0.8em] w-[0.5em] bg-signal" />
          <span className="hidden text-sm text-muted sm:inline">daniel sánchez</span>
        </a>

        <div className="hidden items-center gap-8 text-sm md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "transition-colors hover:text-ink",
                  isActive ? "text-signal" : "text-muted",
                )}
              >
                <span aria-hidden="true" className={cn("mr-1", !isActive && "invisible")}>
                  &gt;
                </span>
                {item.name}
              </a>
            );
          })}
          <ThemeToggle className="text-sm" />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="relative z-[250] min-h-11 px-1 text-sm text-ink md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? "cerrar" : "menú"}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-[210] flex flex-col justify-between bg-ground px-5 pb-10 pt-28 transition-opacity duration-300 md:hidden",
          isOpen ? "opacity-100" : "pointer-events-none invisible opacity-0",
        )}
      >
        <ul className="space-y-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-title lowercase text-ink"
              >
                <span aria-hidden="true" className="mr-3 text-signal">&gt;</span>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle className="text-base" />
      </div>
    </header>
  );
};

export default Navbar;
