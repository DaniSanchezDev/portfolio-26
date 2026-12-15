import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { cn } from "../lib/utils";

const projects = [
  {
    id: "trainly",
    name: "Trainly",
    description:
      "Trainly es una web app para el seguimiento de entrenamientos de gimnasio: permite crear rutinas, registrar series, buscar ejercicios, visualizar progreso con gráficos y funciona como PWA. Desarrollada con Next.js, Tailwind CSS, Supabase y Recharts.",
    image: "/projects/Miniatura-Trainly.png",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    url: "https://trainly-bay.vercel.app/",
    github: "https://github.com/DaniSanchezDev/Trainly",
  },
  {
    id: "hebi",
    name: "Hebi Academy",
    description:
      "Plataforma educativa moderna desarrollada con Next.js 15 y Tailwind CSS. Sistema de cursos integrado con Stripe para pagos y Prisma como ORM para gestión de datos. Ofrece una experiencia de usuario intuitiva y segura para estudiantes y educadores.",
    image: "/projects/Miniatura Hebi-Academy.png",
    imagePosition: "object-top",
    tags: ["Next 15", "Tailwind", "Stripe", "Prisma"],
    url: "https://hebi-academy.vercel.app/courses",
    github: "https://github.com/DaniSanchezDev/Hebi-Academy",
  },
  {
    id: "ecovibe",
    name: "EcoVibe",
    credit: "con Eloy Lozano",
    description:
      "Eco Vibe es una web desarrollada junto a Eloy Lozano con un enfoque en la concienciación del medio ambiente, mostrando información sobre reutilización de materiales y cuidado del medio ambiente mediante un diseño limpio y estructurado. Este trabajo refuerza nuestra colaboración en la planificación.",
    image: "/projects/EcoVibe.webp",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    url: "https://eco-vibe.vercel.app/",
    github: "https://github.com/DaniSanchezDev/eco-vibe",
  },
  {
    id: "pawtopia",
    name: "Pawtopia",
    credit: "en equipo de cuatro",
    description:
      "Pawtopia es un proyecto web desarrollado junto a tres compañeros enfocado en la adopción responsable y el bienestar animal. La plataforma combina diseño y contenido con propósito social, permitiéndonos trabajar en equipo en la planificación, estructura y desarrollo del sitio.",
    image: "/projects/Pawtopia.webp",
    tags: ["HTML", "CSS", "JavaScript", "TailwindCSS"],
    url: "https://pawtopia-nine.vercel.app/",
    github: "https://github.com/DaniSanchezDev/PawTopia",
  },
  {
    id: "appfluence",
    name: "Appfluence",
    description:
      "Proyecto de página web de podcast desarrollada con HTML, CSS y JavaScript, centrada en ofrecer una experiencia de usuario sencilla y moderna para la reproducción y visualización de contenido. Incluye integración de API de Spotify para reproductor, diseño responsive y funcionalidades básicas.",
    image: "/projects/Appfluence.webp",
    tags: ["HTML", "CSS", "JavaScript", "Flexbox"],
    url: "https://danisanchezdev.github.io/P5_Podcast/html/index.html",
    github: "https://github.com/DaniSanchezDev/P5_Podcast",
  },
];

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap gap-3">
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="control control-signal text-sm"
    >
      ver proyecto <ArrowUpRight aria-hidden="true" size={16} />
    </a>
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="control text-sm"
    >
      <Github aria-hidden="true" size={16} /> código
    </a>
  </div>
);

const ProjectImage = ({ project, className }) => (
  <img
    src={project.image}
    alt={`Captura de ${project.name}`}
    loading="lazy"
    decoding="async"
    className={cn(
      "aspect-[16/10] w-full object-cover",
      project.imagePosition || "object-center",
      className,
    )}
  />
);

const Projects = () => {
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find((project) => project.id === activeId);

  return (
    <section id="projects" className="relative scroll-mt-20 py-28">
      <div className="shell">
        <div className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-title lowercase">proyectos</h2>
          <p className="max-w-[46ch] text-muted">
            Algunos de los proyectos en los que he trabajado, tanto
            individualmente como en equipo.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]">
          <ol className="space-y-14 lg:space-y-1">
            {projects.map((project, index) => {
              const isActive = project.id === activeId;
              return (
                <li key={project.id}>
                  {/* Escritorio: la fila se trae al frente y la vista previa la muestra. */}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(project.id)}
                    onFocus={() => setActiveId(project.id)}
                    onClick={() => setActiveId(project.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "hidden w-full py-4 text-left transition-[color,letter-spacing] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:block",
                      isActive ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    <span className="flex items-baseline gap-5">
                      <span
                        aria-hidden="true"
                        className={cn("text-signal", !isActive && "invisible")}
                      >
                        &gt;
                      </span>
                      <span className="text-sm tabular-nums">
                        #{String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "text-[2.0625rem] lowercase leading-none transition-[letter-spacing] duration-300",
                          isActive ? "tracking-[0.06em]" : "tracking-normal",
                        )}
                      >
                        {project.name}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-2 block pl-[4.6rem] text-sm",
                        isActive ? "text-signal" : "text-muted",
                      )}
                    >
                      {project.tags.join(" · ").toLowerCase()}
                      {project.credit && ` · ${project.credit}`}
                    </span>
                  </button>

                  {/* Móvil y tablet: cada proyecto completo, en orden. */}
                  <article className="grid gap-5 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:gap-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:hidden">
                    <div className="sm:col-start-2">
                      <p className="text-sm text-muted tabular-nums">
                        #{String(index + 1).padStart(2, "0")}
                        {project.credit && ` · ${project.credit}`}
                      </p>
                      <h3 className="mt-1 text-[2.0625rem] lowercase leading-tight">
                        {project.name}
                      </h3>
                    </div>
                    <ProjectImage
                      project={project}
                      className="max-w-[26rem] sm:col-start-1 sm:row-span-2 sm:row-start-1 sm:max-w-none"
                    />
                    <div className="sm:col-start-2">
                      <p className="text-sm text-muted">
                        {project.tags.join(" · ").toLowerCase()}
                      </p>
                      <p className="mt-3 max-w-[65ch]">{project.description}</p>
                      <div className="mt-5">
                        <ProjectLinks project={project} />
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          <aside
            aria-live="polite"
            className="sticky top-28 hidden self-start lg:block"
          >
            <a
              href={active.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${active.name}`}
              className="block"
            >
              <ProjectImage key={active.id} project={active} className="animate-rise" />
            </a>
            <p key={`${active.id}-text`} className="mt-6 animate-rise text-ink">
              {active.description}
            </p>
            <div className="mt-6">
              <ProjectLinks project={active} />
            </div>
          </aside>
        </div>

        <a
          href="https://github.com/DaniSanchezDev"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-16 inline-flex items-center gap-3 text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true" className="text-signal">&gt;</span>
          más en github.com/DaniSanchezDev
        </a>
      </div>
    </section>
  );
};

export default Projects;
