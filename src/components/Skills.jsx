import { useState } from "react";
import { cn } from "../lib/utils";

const skills = [
  // Frontend
  { name: "HTML", level: 90, category: "Frontend" },
  { name: "CSS", level: 85, category: "Frontend" },
  { name: "React", level: 85, category: "Frontend" },
  { name: "JavaScript", level: 80, category: "Frontend" },
  { name: "TypeScript", level: 70, category: "Frontend" },
  { name: "Tailwind CSS", level: 70, category: "Frontend" },
  { name: "Next.js", level: 50, category: "Frontend" },

  // Backend
  { name: "Spring Boot", level: 85, category: "Backend" },
  { name: "Java", level: 70, category: "Backend" },
  { name: "PostgreSQL", level: 70, category: "Backend" },
  { name: "Node.js", level: 70, category: "Backend" },
  { name: "MongoDB", level: 65, category: "Backend" },

  // Tools
  { name: "Git/Github", level: 85, category: "Tools" },
  { name: "Figma", level: 70, category: "Tools" },
  { name: "Cursor", level: 70, category: "Tools" },
];

const categories = [
  { id: "all", label: "todas" },
  { id: "Frontend", label: "frontend" },
  { id: "Backend", label: "backend" },
  { id: "Tools", label: "herramientas" },
];

const CELLS = 20;

// Medidor de señal: cada celda vale 5 puntos; las apagadas también se ven.
const SignalMeter = ({ level }) => {
  const lit = Math.round(level / (100 / CELLS));
  return (
    <span aria-hidden="true" className="flex gap-[3px]">
      {Array.from({ length: CELLS }, (_, index) => (
        <span
          key={index}
          className={cn(
            "h-3 w-[5px] transition-colors duration-500",
            index < lit ? "bg-signal" : "bg-faint/50",
          )}
          style={{ transitionDelay: `${index * 18}ms` }}
        />
      ))}
    </span>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills
    .filter((skill) => activeCategory === "all" || skill.category === activeCategory)
    .sort((a, b) => b.level - a.level);

  return (
    <section id="skills" className="relative scroll-mt-20 py-28">
      <div className="shell">
        <div className="mb-12 flex flex-col items-center gap-6 lg:flex-row lg:flex-wrap lg:items-baseline lg:justify-between">
          <h2 className="text-title lowercase">habilidades</h2>

          <div role="group" aria-label="Filtrar habilidades" className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
            {categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "min-h-11 transition-colors",
                    isActive ? "text-signal" : "text-muted hover:text-ink",
                  )}
                >
                  <span aria-hidden="true" className={cn("mr-1", !isActive && "invisible")}>
                    &gt;
                  </span>
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="grid gap-x-16 md:grid-cols-2">
          {filteredSkills.map((skill) => (
            <li
              key={skill.name}
              className="grid grid-cols-[minmax(0,1fr)_auto_3ch] items-center gap-x-5 py-3"
            >
              <span className="min-w-0">
                <span className="block truncate text-ink">{skill.name.toLowerCase()}</span>
                <span className="block text-xs text-muted">
                  {categories.find((c) => c.id === skill.category).label}
                </span>
              </span>
              <SignalMeter level={skill.level} />
              <span className="text-right tabular-nums text-signal">
                <span className="sr-only">Nivel {skill.name}: </span>
                {skill.level}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
