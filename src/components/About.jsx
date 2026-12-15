const focus = [
  {
    title: "desarrollo de software",
    text: "Aplicaciones web completas con frameworks modernos: interfaces en React y servicios en Spring Boot y Node.js.",
  },
  {
    title: "ia y big data",
    text: "Especialización en curso en Inteligencia Artificial y Big Data, orientada a trabajar con datos y modelos.",
  },
  {
    title: "enfoque en el usuario",
    text: "Interfaces claras, accesibles y consistentes, cuidando la usabilidad y los detalles.",
  },
  {
    title: "experiencia y colaboración",
    text: "Trabajo con Git, revisiones de código y metodologías ágiles, coordinándome con el equipo y los objetivos del producto.",
  },
];

const record = [
  { label: "formación", value: "Curso de especialización en Inteligencia Artificial y Big Data (en curso)" },
  { label: "intereses", value: "El fútbol, el boxeo y la música." },
  { label: "base", value: "A Coruña, Galicia" },
];

const About = () => {
  return (
    <section id="about" className="relative scroll-mt-20 py-28">
      <div className="shell grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div>
          <h2 className="text-center text-title lowercase lg:text-left">sobre mí</h2>
          <p className="mt-10 max-w-[30ch] text-[1.375rem] leading-snug text-ink">
            Desarrollador de software especializándome en IA y Big Data.
          </p>
          <div className="mt-8 max-w-[65ch] space-y-5">
            <p>
              Llevo más de 2 años construyendo proyectos de software y 1 año
              trabajando profesionalmente en el sector, sobre todo en frontend
              con React y con base de backend en Spring Boot, Node.js,
              PostgreSQL y MongoDB. Me motiva crear software limpio, eficiente
              y bien estructurado, cuidando tanto la experiencia de usuario
              como la calidad del código.
            </p>
            <p className="text-muted">
              Ahora estoy cursando la especialización en Inteligencia
              Artificial y Big Data para sumar a mi perfil el trabajo con
              datos y modelos. Me encanta aprender constantemente, explorar
              nuevas tecnologías y aplicarlas a proyectos reales, buscando
              siempre mejorar el rendimiento y la experiencia en cada uno.
            </p>
          </div>

          <dl className="mt-14 space-y-6">
            {focus.map((item) => (
              <div key={item.title} className="grid gap-1 sm:grid-cols-[17rem_minmax(0,1fr)] sm:gap-6">
                <dt className="text-signal">
                  <span aria-hidden="true">&gt; </span>
                  {item.title}
                </dt>
                <dd className="max-w-[56ch] text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="space-y-6 self-end text-sm lg:pb-2">
          {record.map((item) => (
            <div key={item.label}>
              <dt className="text-muted">{item.label}</dt>
              <dd className="mt-1 text-base text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
