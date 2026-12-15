const links = [
  { label: "github", href: "https://github.com/DaniSanchezDev", external: true },
  { label: "linkedin", href: "https://www.linkedin.com/in/dani-sanchez-dev/", external: true },
  { label: "email", href: "mailto:danielsanchezvazquez5@gmail.com" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pb-28 pt-16 sm:pb-12">
      <div className="shell flex flex-col gap-6 text-sm text-muted md:flex-row md:items-baseline md:justify-between">
        <p>
          © {currentYear} Daniel Sánchez Vázquez · Desarrollador de software · IA y Big Data
        </p>
        <nav aria-label="Redes" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a href="#hero" className="text-ink transition-colors hover:text-signal">
            <span aria-hidden="true" className="text-signal">&gt; </span>
            volver arriba
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
