import { ArrowDownToLine } from "lucide-react";

const status = [
  { label: "estado", value: "abierto a oportunidades", signal: true },
  { label: "base", value: "a coruña, galicia" },
  { label: "especialidad", value: "ia y big data · en curso" },
  { label: "stack", value: "react · spring boot · node.js" },
  { label: "proyectos", value: "05 publicados" },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center pb-20 pt-32"
    >
      <div className="shell grid items-end gap-14 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="text-center lg:text-left">
          <h1 className="animate-rise text-[2.75rem] leading-[0.95] lowercase sm:text-[4.125rem] lg:text-display">
            daniel
            <br />
            sánchez
            <span
              aria-hidden="true"
              className="ml-[0.08em] inline-block h-[0.72em] w-[0.42em] animate-caret bg-signal align-baseline"
            />
          </h1>

          <p className="mt-8 animate-rise text-lg tracking-[0.06em] text-ink [animation-delay:120ms] sm:text-[1.375rem]">
            desarrollador de software · ia y big data
          </p>

          <p className="mx-auto mt-4 max-w-[40ch] animate-rise text-muted lg:mx-0 lg:max-w-[54ch] [animation-delay:200ms]">
            Desarrollo aplicaciones web completas, del frontend en React al
            backend con Spring Boot y Node.js, y me estoy especializando en
            Inteligencia Artificial y Big Data. Me gusta aprender
            constantemente, mejorar cada día y aportar valor real a los
            proyectos en los que participo.
          </p>

          <div className="mt-10 flex animate-rise flex-wrap items-center justify-center gap-4 lg:justify-start [animation-delay:280ms]">
            <a href="#contact" className="control control-signal">
              <span aria-hidden="true">&gt;</span> contactar
            </a>
            <a
              href="/CV-Daniel-Sanchez.pdf"
              download="CV-Daniel-Sanchez.pdf"
              className="control border-transparent px-1 hover:border-transparent"
            >
              descargar cv
              <ArrowDownToLine aria-hidden="true" size={16} className="text-signal" />
            </a>
          </div>
        </div>

        <dl
          aria-label="Estado"
          className="mx-auto grid w-fit max-w-full animate-rise grid-cols-[auto_auto] gap-x-6 lg:mx-0 lg:w-auto lg:grid-cols-[8rem_1fr] lg:gap-x-4 gap-y-3 text-sm [animation-delay:360ms]"
        >
          {status.map((item) => (
            <div key={item.label} className="contents">
              <dt className="text-muted">{item.label}</dt>
              <dd className={item.signal ? "text-signal" : "text-ink"}>
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#projects"
        className="shell mt-16 flex items-center justify-center gap-3 text-sm lg:justify-start text-muted transition-colors hover:text-ink lg:absolute lg:inset-x-0 lg:bottom-8 lg:mt-0"
      >
        <span aria-hidden="true" className="text-signal">&gt;</span>
        ver proyectos
      </a>
    </section>
  );
};

export default Hero;
