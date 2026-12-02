import { useEffect, useRef, useState, type FormEvent } from "react";
import { Robot } from "@/components/ui/Robot";
import { suggestedQuestions, welcomeMessage } from "@/data/chatbot";
import { whatsappUrl } from "@/data/site";
import { cx } from "@/lib/cx";

type Msg = { role: "user" | "assistant"; content: string };

const FALLBACK_ERROR = "Ahora no puedo responderte. Escribinos por WhatsApp y te contestan los socios.";

/** Panel del robot con chat. El robot responde con IA a través de /api/chat (ver api/chat.ts). */
export function RobotChat() {
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: welcomeMessage }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  // Mantiene visible el último mensaje.
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const started = messages.some((m) => m.role === "user");

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      // El primer mensaje (bienvenida) no se manda: la conversación en la API empieza con el usuario.
      const history = next.slice(1).slice(-10);
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string; detalle?: string };
      const reply =
        res.ok && data.reply
          ? data.reply
          : data.error === "demasiadas_consultas"
            ? "Hiciste muchas consultas seguidas. Probá de nuevo en unos minutos o escribinos por WhatsApp."
            : data.error === "ocupado"
              ? "Estoy recibiendo muchas consultas ahora. Probá de nuevo en un minuto o escribinos por WhatsApp."
              : FALLBACK_ERROR;
      // Solo en `npm run dev`: se muestra la causa del error para poder arreglarlo.
      const hint = import.meta.env.DEV && !(res.ok && data.reply)
        ? res.status === 404
          ? "\n\n[Solo en desarrollo] No existe /api/chat. ¿Estás usando npm run preview o abriste el archivo directo? Usá npm run dev."
          : `\n\n[Solo en desarrollo] ${data.detalle ?? `/api/chat respondió ${res.status}.`} Mirá también la terminal de npm run dev: si dice "Cannot find module", corré npm install y reiniciá.`
        : "";
      setMessages((m) => [...m, { role: "assistant", content: reply + hint }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: FALLBACK_ERROR }]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  return (
    <div
      data-tone="night"
      className="flex flex-col items-center overflow-hidden rounded-3xl bg-night bg-[radial-gradient(circle_at_50%_18%,rgb(54_97_224/0.38),transparent_60%)] px-5 pb-6 pt-6 text-paper sm:px-8"
    >
      <Robot size={190} message="¡Hola! Soy el robot de Crisani 👋" />

      <section aria-label="Chat con el robot de Crisani" className="mt-4 w-full">
        <div
          ref={log}
          role="log"
          aria-live="polite"
          aria-label="Conversación"
          className="max-h-60 space-y-3 overflow-y-auto pr-1"
        >
          {messages.map((m, i) => (
            <p
              key={i}
              className={cx(
                "w-fit max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug",
                m.role === "user"
                  ? "ml-auto rounded-br-sm bg-lavender text-night"
                  : "rounded-bl-sm bg-night-2 text-paper",
              )}
            >
              <span className="sr-only">{m.role === "user" ? "Vos: " : "Robot: "}</span>
              {m.content}
            </p>
          ))}
          {loading && (
            <p className="w-fit rounded-2xl rounded-bl-sm bg-night-2 px-4 py-2.5 text-[0.95rem] text-ink-muted-dark">
              Escribiendo…
            </p>
          )}
        </div>

        {!started && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Preguntas sugeridas">
            {suggestedQuestions.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  onClick={() => void send(q)}
                  className="min-h-10 rounded-full border border-paper/40 px-4 text-sm font-bold text-paper transition-colors hover:bg-paper hover:text-night motion-reduce:transition-none"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={onSubmit} className="mt-4 flex gap-2">
          <label htmlFor="chat-input" className="sr-only">Escribí tu consulta</label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={600}
            autoComplete="off"
            placeholder="Escribí tu consulta…"
            className="min-h-12 min-w-0 flex-1 rounded-full border-2 border-paper/30 bg-night-2 px-5 text-base text-paper placeholder:text-ink-muted-dark"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-h-12 rounded-full bg-yellow px-5 text-base font-extrabold text-night transition-colors hover:bg-[#fbda7e] disabled:opacity-60 motion-reduce:transition-none"
          >
            Enviar
          </button>
        </form>

        <p className="mt-3 text-center text-xs text-ink-muted-dark">
          Soy un robot y puedo equivocarme. Para precios o plazos,{" "}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="link">
            escribinos por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          .
        </p>
      </section>
    </div>
  );
}
