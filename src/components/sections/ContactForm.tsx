import { useEffect, useRef, useState, type FormEvent } from "react";
import { interests } from "@/data/interests";
import { whatsappUrl } from "@/data/site";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full min-h-12 rounded-xl border-2 border-night/40 bg-white px-4 py-3 text-base text-night focus-visible:border-violet";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-extrabold">
      {children}
      {optional ? <span className="font-medium text-ink-muted"> (opcional)</span> : <span aria-hidden="true"> *</span>}
    </label>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const feedback = useRef<HTMLDivElement>(null);

  // Lleva el foco al resultado para que lectores de pantalla y teclado lo noten.
  useEffect(() => {
    if (status === "sent" || status === "error") feedback.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", { method: "POST", body: new FormData(e.currentTarget) });
      if (res.ok) return setStatus("sent");
      // En desarrollo no hay función /api: se simula el envío para poder probar la interfaz.
      if (import.meta.env.DEV && res.status === 404) {
        console.info("[contacto] /api/contacto no existe en `vite dev`; envío simulado.");
        return setStatus("sent");
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={feedback} tabIndex={-1} role="status" className="mt-8 rounded-2xl bg-lavender p-8 outline-none">
        <h3 className="text-h3">¡Recibimos tu mensaje!</h3>
        <p className="mt-3">Te vamos a responder lo antes posible al email que dejaste.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-6" noValidate={false}>
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <input id="nombre" name="nombre" type="text" required minLength={2} maxLength={100} autoComplete="name" className={field} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">Email</Label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </div>
        <div>
          <Label htmlFor="telefono" optional>Teléfono o WhatsApp</Label>
          <input id="telefono" name="telefono" type="tel" maxLength={40} autoComplete="tel" className={field} />
        </div>
      </div>

      <div>
        <Label htmlFor="interes">¿Qué necesitás?</Label>
        <select id="interes" name="interes" required defaultValue="" className={field}>
          <option value="" disabled>Elegí una opción</option>
          {interests.map((i) => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>

      <div>
        <Label htmlFor="mensaje">Contanos cómo trabajás hoy</Label>
        <textarea id="mensaje" name="mensaje" required minLength={10} maxLength={3000} rows={6} aria-describedby="mensaje-ayuda" className={field} />
        <p id="mensaje-ayuda" className="mt-2 text-sm text-ink-muted">
          Qué tipo de negocio tenés y qué es lo que hoy más trabajo te da.
        </p>
      </div>

      {/* Trampa para bots: las personas no lo ven ni lo alcanzan con el teclado. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="sitio">No completar este campo</label>
        <input id="sitio" name="sitio" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <div ref={feedback} tabIndex={-1} role="alert" className="rounded-2xl border-2 border-night bg-white p-5 outline-none">
          <p className="font-extrabold">No pudimos enviar tu mensaje.</p>
          <p className="mt-1">Revisá los datos e intentá de nuevo. Si el problema sigue, escribinos directo:</p>
          <div className="mt-4">
            <Button to={whatsappUrl()} external variant="secondary">Escribir por WhatsApp</Button>
          </div>
        </div>
      )}

      <p className="text-sm text-ink-muted">Usamos tus datos solo para responderte. No los compartimos con nadie.</p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-yellow px-8 py-3 text-base font-extrabold text-night transition-colors hover:bg-[#fbda7e] disabled:opacity-70 motion-reduce:transition-none"
      >
        {status === "sending" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
