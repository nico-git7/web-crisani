import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { ScreenId } from "@/data/projects";

/**
 * Pantallas de ejemplo armadas en código. Son ilustrativas: usan datos inventados
 * y siempre se muestran dentro de un elemento rotulado como tal (ver ScreenFigure).
 */

function Frame({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-2xl border border-night/10 bg-white text-night shadow-[0_24px_50px_-24px_rgba(19,26,57,0.45)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-night/10 bg-lavender-soft px-4 py-2.5">
        <span className="text-xs font-bold tracking-wide text-night">{title}</span>
        <span className="h-1.5 w-8 rounded-full bg-night/15" />
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function DniScreen({ className }: { className?: string }) {
  return (
    <Frame title="Ingreso" className={className}>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">DNI del socio</p>
      <div className="mt-1.5 rounded-xl border-2 border-violet px-3 py-2.5 text-xl font-extrabold tracking-wide">
        12.345.678
      </div>
      <div className="mt-3 flex items-start gap-3 rounded-xl bg-[#E4F5EC] p-3">
        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#1B7F52] text-white">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5l2.5 2.5 4.5-5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <div>
          <p className="text-sm font-extrabold text-[#0F5136]">Cuota al día</p>
          <p className="text-xs text-[#0F5136]">Socio de ejemplo · vence el 15/12</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-night px-3 py-1.5 text-xs font-bold text-paper">Registrar ingreso</span>
        <span className="rounded-full border border-night/20 px-3 py-1.5 text-xs font-bold">Ver ficha</span>
      </div>
    </Frame>
  );
}

const turnos = [
  { h: "09:00", n: "Lucía", s: "Confirmado", ok: true },
  { h: "10:30", n: "Martín", s: "Confirmado", ok: true },
  { h: "12:00", n: "Camila", s: "Pendiente", ok: false },
  { h: "16:00", n: "Joaquín", s: "Confirmado", ok: true },
];

export function TurnosScreen({ className }: { className?: string }) {
  return (
    <Frame title="Turnos de hoy" className={className}>
      <ul className="divide-y divide-night/10">
        {turnos.map((t) => (
          <li key={t.h} className="flex items-center gap-3 py-2.5">
            <span className="w-12 text-sm font-extrabold tabular-nums">{t.h}</span>
            <span className="flex-1 text-sm">{t.n}</span>
            <span
              className={cx(
                "rounded-full px-2.5 py-1 text-[11px] font-bold",
                t.ok ? "bg-[#E4F5EC] text-[#0F5136]" : "bg-[#FFF1C9] text-[#5C4300]",
              )}
            >
              {t.s}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const stock = [
  { p: "Taza grande", q: 42, low: false },
  { p: "Set de platos", q: 6, low: true },
  { p: "Vasos x6", q: 28, low: false },
];

export function StockScreen({ className }: { className?: string }) {
  return (
    <Frame title="Stock" className={className}>
      <ul className="divide-y divide-night/10">
        {stock.map((s) => (
          <li key={s.p} className="flex items-center gap-3 py-2.5">
            <span className="flex-1 text-sm">{s.p}</span>
            {s.low && <span className="rounded-full bg-[#FFF1C9] px-2.5 py-1 text-[11px] font-bold text-[#5C4300]">Poco stock</span>}
            <span className="w-8 text-right text-sm font-extrabold tabular-nums">{s.q}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const bar = "rounded-full bg-night/10";

export function WebScreen({ className }: { className?: string }) {
  return (
    <Frame title="Página web" className={className}>
      <div className="flex items-center justify-between">
        <span className={cx(bar, "h-2.5 w-16")} />
        <span className="flex gap-2"><span className={cx(bar, "h-2 w-8")} /><span className={cx(bar, "h-2 w-8")} /><span className={cx(bar, "h-2 w-8")} /></span>
      </div>
      <div className="mt-6 space-y-2">
        <span className="block h-4 w-4/5 rounded-full bg-night" />
        <span className="block h-4 w-3/5 rounded-full bg-night" />
        <span className={cx(bar, "mt-3 block h-2 w-full")} />
        <span className={cx(bar, "block h-2 w-5/6")} />
      </div>
      <span className="mt-5 inline-block rounded-full bg-yellow px-4 py-2 text-xs font-extrabold">Escribinos</span>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <span key={i} className="h-10 rounded-lg bg-lavender" />)}
      </div>
    </Frame>
  );
}

export function TiendaScreen({ className }: { className?: string }) {
  return (
    <Frame title="Tienda online" className={className}>
      <div className="grid grid-cols-2 gap-3">
        {["Taza", "Plato", "Vaso", "Jarra"].map((n) => (
          <div key={n} className="rounded-xl border border-night/10 p-2">
            <span className="block h-14 rounded-lg bg-lavender" />
            <p className="mt-2 text-xs font-bold">{n}</p>
            <span className={cx(bar, "mt-1 block h-2 w-10")} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

const map = {
  dni: DniScreen,
  turnos: TurnosScreen,
  stock: StockScreen,
  web: WebScreen,
  tienda: TiendaScreen,
} satisfies Record<ScreenId, (p: { className?: string }) => ReactNode>;

/** Pantalla de ejemplo por id, sin rótulo (para usarla como adorno dentro de otra pieza). */
export function ScreenById({ id, className }: { id: ScreenId; className?: string }) {
  const Screen = map[id];
  return <Screen className={className} />;
}

/** Pantalla de ejemplo con rótulo visible y descripción accesible. */
export function ScreenFigure({ id, label, className }: { id: ScreenId; label: string; className?: string }) {
  const Screen = map[id];
  return (
    <figure className={className}>
      <div role="img" aria-label={label}>
        <div aria-hidden="true">
          <Screen />
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-muted">Pantalla ilustrativa, con datos de ejemplo.</figcaption>
    </figure>
  );
}
