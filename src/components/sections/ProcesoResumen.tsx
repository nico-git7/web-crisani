import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow, Section } from "@/components/ui/Section";
import { steps } from "@/data/process";
import { cx } from "@/lib/cx";

/** Detalle de la etapa elegida: tres bloques con lo que hacemos, lo que necesitamos de vos y lo que te llevás. */
const blocks = [
  { key: "we", label: "Qué hacemos" },
  { key: "you", label: "Qué necesitamos de vos" },
  { key: "get", label: "Qué te llevás" },
] as const;

export function ProcesoResumen() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = steps[active];

  // Teclado según el patrón WAI-ARIA de pestañas: flechas, Inicio y Fin.
  function onKeyDown(e: KeyboardEvent) {
    const last = steps.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <Section tone="night" labelledBy="proceso-titulo">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow tone="dark">Cómo trabajamos</Eyebrow>
          <h2 id="proceso-titulo" className="text-h2 max-w-2xl">Cuatro etapas, siempre a la vista.</h2>
        </div>
        <Button to="/proceso" variant="secondaryDark" className="self-start md:self-auto">
          Ver el proceso completo
        </Button>
      </div>

      <div
        role="tablist"
        aria-label="Etapas del proceso"
        onKeyDown={onKeyDown}
        className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.n}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`etapa-tab-${i}`}
              aria-selected={on}
              aria-controls="etapa-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cx(
                "flex min-h-20 flex-col items-start justify-center rounded-2xl border-2 px-5 py-3 text-left transition-colors motion-reduce:transition-none",
                on
                  ? "border-lavender bg-lavender text-night"
                  : "border-paper/25 text-paper hover:border-paper/60",
              )}
            >
              <span className={cx("text-sm font-extrabold tabular-nums", on ? "text-violet" : "text-sky")}>{s.n}</span>
              <span className="text-base font-extrabold leading-tight">{s.name}</span>
            </button>
          );
        })}
      </div>

      <div data-tone="light" className="mt-3 rounded-3xl bg-lavender text-night">
        <div
          role="tabpanel"
          id="etapa-panel"
          aria-labelledby={`etapa-tab-${active}`}
          tabIndex={0}
          className="grid gap-10 rounded-3xl p-7 sm:p-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-3">
            <p aria-hidden="true" className="text-[clamp(5rem,4rem+5vw,9rem)] font-extrabold leading-none tracking-[-0.05em] text-violet">
              {step.n}
            </p>
            <h3 className="mt-4 text-h2">{step.name}</h3>
            <p className="mt-3 text-lg text-ink-muted">{step.short}</p>
          </div>

          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-9 lg:gap-6">
            {blocks.map((b) => (
              <div key={b.key} className={cx("rounded-2xl p-5", b.key === "get" ? "bg-night text-paper" : "bg-paper")}>
                <dt className={cx("text-sm font-extrabold uppercase tracking-[0.14em]", b.key === "get" ? "text-sky" : "text-violet")}>
                  {b.label}
                </dt>
                <dd className="mt-3">{step[b.key]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
