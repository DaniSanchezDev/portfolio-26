import { useRef, useState } from "react";
import { Github, Linkedin } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "../hooks/use-toast";

const SEND_COOLDOWN_MS = 60 * 1000;

const channels = [
  {
    label: "email",
    value: "danielsanchezvazquez5@gmail.com",
    href: "mailto:danielsanchezvazquez5@gmail.com",
  },
  { label: "teléfono", value: "+34 682 084 358", href: "tel:+34682084358" },
  { label: "ubicación", value: "A Coruña, Galicia" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dani-sanchez-dev/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/DaniSanchezDev", icon: Github },
];

const fieldClass =
  "w-full border border-faint bg-transparent px-4 py-3 text-ink placeholder:text-muted transition-colors hover:border-muted focus:border-signal focus:outline-none";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef();
  const lastSentAtRef = useRef(0);

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Campo trampa: los humanos no lo ven, los bots suelen rellenarlo.
    // Fingimos éxito para que el bot no sepa que ha sido descartado.
    if (formRef.current.website.value) {
      formRef.current.reset();
      return;
    }

    if (Date.now() - lastSentAtRef.current < SEND_COOLDOWN_MS) {
      toast({
        title: "Mensaje ya enviado",
        description: "Espera un momento antes de enviar otro mensaje.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(
        () => {
          lastSentAtRef.current = Date.now();
          toast({
            title: "¡Mensaje enviado!",
            description: "Gracias por contactarme, te responderé pronto.",
            variant: "success",
          });
          formRef.current.reset();
        },
        (error) => {
          toast({
            title: "Error al enviar",
            description:
              "Hubo un problema al enviar el mensaje. Inténtalo de nuevo.",
            variant: "destructive",
          });
          console.error("EmailJS Error:", error);
        },
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="relative scroll-mt-20 py-28">
      <div className="shell grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-center text-title lowercase lg:text-left">contacto</h2>
          <p className="mx-auto mt-8 max-w-[44ch] text-center text-muted lg:mx-0 lg:text-left">
            Estoy abierto a nuevas oportunidades y proyectos interesantes. Si
            quieres saber algo más sobre mí, escríbeme.
          </p>

          <dl className="mt-12 space-y-5">
            {channels.map((channel) => (
              <div key={channel.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4">
                <dt className="text-muted">{channel.label}</dt>
                <dd className="min-w-0 break-words">
                  {channel.href ? (
                    <a href={channel.href} className="text-ink underline decoration-faint hover:decoration-signal">
                      {channel.value}
                    </a>
                  ) : (
                    channel.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="control text-sm"
              >
                <Icon aria-hidden="true" size={16} /> {label.toLowerCase()}
              </a>
            ))}
          </div>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 lg:pt-[4.5rem]">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />
          <div>
            <label htmlFor="user_name" className="mb-2 block text-sm text-muted">
              nombre
            </label>
            <input
              type="text"
              id="user_name"
              name="user_name"
              required
              maxLength={100}
              autoComplete="name"
              className={fieldClass}
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label htmlFor="user_email" className="mb-2 block text-sm text-muted">
              email
            </label>
            <input
              type="email"
              id="user_email"
              name="user_email"
              required
              maxLength={254}
              autoComplete="email"
              className={fieldClass}
              placeholder="tu.email@ejemplo.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-muted">
              mensaje
            </label>
            <textarea
              id="message"
              name="message"
              required
              maxLength={2000}
              rows={5}
              className={`${fieldClass} resize-none`}
              placeholder="Cuéntame sobre tu proyecto o idea..."
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="control control-signal w-full justify-center"
          >
            <span aria-hidden="true">&gt;</span>
            {isSubmitting ? "enviando" : "enviar mensaje"}
            {isSubmitting && (
              <span aria-hidden="true" className="inline-block h-[0.9em] w-[0.5em] animate-caret bg-current" />
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
