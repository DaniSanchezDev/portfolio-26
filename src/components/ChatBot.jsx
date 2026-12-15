import { useEffect, useRef, useState } from "react";
import { RotateCcw, Send, X } from "lucide-react";
import { cn } from "../lib/utils";
import { lockScroll, unlockScroll } from "../lib/scroll-lock";

const MAX_MESSAGE_LENGTH = 300;
const MAX_HISTORY_SENT = 8;

const WELCOME_MESSAGE = {
  id: "welcome",
  role: "assistant",
  createdAt: Date.now(),
  content:
    "¡Hola! Soy el asistente de Daniel. Puedo contarte sobre su experiencia, proyectos y habilidades. ¿Qué te gustaría saber?",
};

const SUGGESTIONS = [
  "¿Qué proyectos ha hecho?",
  "¿Cuál es su stack?",
  "¿Cómo puedo contactarle?",
];

const LINK_PATTERN = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;

let nextMessageId = 0;
const createMessage = (role, content) => ({
  id: `msg-${++nextMessageId}`,
  role,
  content,
  createdAt: Date.now(),
});

const formatTime = (timestamp) =>
  new Date(timestamp).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

// Convierte URLs y emails en enlaces y quita el Markdown básico que a veces
// devuelve el modelo aunque se le pida texto plano.
const renderMessageContent = (text) =>
  text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .split(LINK_PATTERN)
    .map((part, index) => {
      if (index % 2 === 0) return part;
      const cleanPart = part.replace(/[.,;:]+$/, "");
      const trailing = part.slice(cleanPart.length);
      const href = cleanPart.includes("@") && !cleanPart.startsWith("http")
        ? `mailto:${cleanPart}`
        : cleanPart;
      return (
        <span key={index}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-signal underline decoration-1 underline-offset-2 hover:decoration-2"
          >
            {cleanPart}
          </a>
          {trailing}
        </span>
      );
    });

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  // El botón aparece al hacer scroll, para no tapar la portada.
  const [hasScrolled, setHasScrolled] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading, error]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    // En móvil el chat ocupa toda la pantalla: bloqueamos el scroll de fondo.
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    if (isMobile) {
      lockScroll();
    } else {
      // En escritorio enfocamos el input; en móvil no, para no abrir el teclado.
      inputRef.current?.focus();
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (isMobile) unlockScroll();
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 120);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showLauncher = hasScrolled || isOpen;

  const requestReply = async (history) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .filter((message) => message.id !== WELCOME_MESSAGE.id)
            .slice(-MAX_HISTORY_SENT)
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "No he podido responder. Inténtalo de nuevo.",
        );
      }

      setMessages((prev) => [...prev, createMessage("assistant", data.reply)]);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Sin conexión. Revisa tu red e inténtalo de nuevo."
          : err.message,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (text) => {
    const content = text.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!content || isLoading) return;

    const history = [...messages, createMessage("user", content)];
    setMessages(history);
    setInput("");
    requestReply(history);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const showSuggestions = messages.length === 1 && !isLoading;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "fixed z-[230] bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 sm:bottom-6 sm:right-6",
          "control control-signal min-h-12 bg-ground text-sm",
          "transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          showLauncher
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-3 opacity-0",
          isOpen && "max-sm:hidden",
        )}
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat con el asistente"}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
      >
        {isOpen ? (
          <>
            <X aria-hidden="true" size={16} /> cerrar
          </>
        ) : (
          <>
            <span aria-hidden="true">&gt;</span>
            <span className="sm:hidden">pregunta</span>
            <span className="max-sm:hidden">pregunta sobre mí</span>
            <span aria-hidden="true" className="inline-block h-[0.9em] w-[0.5em] animate-caret bg-current" />
          </>
        )}
      </button>

      {isOpen && (
        <div
          id="chatbot-panel"
          role="dialog"
          aria-label="Asistente de Daniel"
          data-lenis-prevent
          className={cn(
            "fixed z-[230] flex flex-col overflow-hidden bg-ground text-ink",
            "animate-rise",
            // Móvil: pantalla completa, respetando notch y barra inferior.
            "inset-0 h-dvh pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]",
            // Tablet y escritorio: ventana flotante.
            "sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(620px,calc(100dvh-11rem))] sm:w-[420px] sm:border sm:border-faint",
            "sm:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]",
          )}
        >
          <header className="flex items-start gap-3 px-5 pb-4 pt-5">
            <div className="min-w-0 flex-1">
              <h3 className="leading-tight">
                asistente de daniel
                <span aria-hidden="true" className="ml-1 inline-block h-[0.8em] w-[0.45em] bg-signal" />
              </h3>
              <p className="mt-1 text-xs text-muted">
                pregunta sobre su experiencia y proyectos
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="-mr-2 -mt-1 p-2 text-muted transition-colors hover:text-ink"
              aria-label="Cerrar chat"
            >
              <X size={20} />
            </button>
          </header>

          <div
            className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-4 text-sm"
            aria-live="polite"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <div key={message.id}>
                  <p className="text-xs text-muted tabular-nums">
                    {formatTime(message.createdAt)}{" "}
                    <span className={isUser ? "text-muted" : "text-signal"}>
                      {isUser ? "tú" : "asistente"}
                    </span>
                  </p>
                  <p
                    className={cn(
                      "mt-1 whitespace-pre-wrap break-words leading-relaxed",
                      isUser ? "text-muted" : "text-ink",
                    )}
                  >
                    {isUser ? (
                      <>
                        <span aria-hidden="true">&gt; </span>
                        {message.content}
                      </>
                    ) : (
                      renderMessageContent(message.content)
                    )}
                  </p>
                </div>
              );
            })}

            {showSuggestions && (
              <div className="flex flex-col items-start gap-1">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="min-h-9 text-left text-signal transition-[letter-spacing] duration-300 hover:tracking-[0.04em]"
                  >
                    <span aria-hidden="true">&gt; </span>
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <p className="text-muted" aria-label="El asistente está escribiendo">
                procesando
                <span aria-hidden="true" className="ml-1 inline-block h-[0.9em] w-[0.5em] animate-caret bg-signal align-[-0.1em]" />
              </p>
            )}

            {error && (
              <div className="space-y-2">
                <p className="text-alert">
                  <span aria-hidden="true">! </span>
                  {error}
                </p>
                <button
                  type="button"
                  onClick={() => requestReply(messages)}
                  className="flex min-h-9 items-center gap-2 text-muted transition-colors hover:text-ink"
                >
                  <RotateCcw aria-hidden="true" size={14} /> reintentar
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4">
            <div className="flex items-stretch border border-faint focus-within:border-signal">
              <label htmlFor="chatbot-input" className="sr-only">
                Mensaje para el asistente
              </label>
              <input
                id="chatbot-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="escribe tu pregunta"
                maxLength={MAX_MESSAGE_LENGTH}
                enterKeyHint="send"
                // 16px en móvil evita que iOS haga zoom al enfocar el input.
                className="h-12 min-w-0 flex-1 bg-transparent px-4 text-base text-ink placeholder:text-muted focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="flex w-12 shrink-0 items-center justify-center text-signal transition-opacity disabled:opacity-35"
                aria-label="Enviar mensaje"
              >
                <Send aria-hidden="true" size={18} />
              </button>
            </div>
            {input.length > MAX_MESSAGE_LENGTH * 0.8 && (
              <p className="mt-1.5 text-xs text-muted tabular-nums">
                {input.length}/{MAX_MESSAGE_LENGTH}
              </p>
            )}
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
