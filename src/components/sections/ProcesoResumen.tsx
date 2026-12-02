import { Button } from "@/components/ui/Button";
import { Eyebrow, Section } from "@/components/ui/Section";
import { steps } from "@/data/process";
import { cx } from "@/lib/cx";

/** Escalones de la escalera en pantallas anchas: cada etapa arranca más abajo que la anterior. */
const stair = ["lg:mt-0", "lg:mt-10", "lg:mt-20", "lg:mt-[7.5rem]"];

export function ProcesoResumen() {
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

      <ol className="mt-14 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li
            key={s.n}
            className={cx("rounded-3xl border border-paper/15 bg-night-2 p-7", stair[i])}
          >
            {/* Número decorativo; el texto accesible es "Etapa N". */}
            <span
              aria-hidden="true"
              className="block text-[clamp(4rem,3rem+3.5vw,6rem)] font-extrabold leading-none tracking-[-0.04em] text-sky/35"
            >
              {s.n}
            </span>
            <h3 className="mt-5 text-h3">
              <span className="sr-only">Etapa {Number(s.n)}: </span>
              {s.name}
            </h3>
            <p className="mt-3 text-ink-muted-dark">{s.short}</p>
            <div className="mt-6 border-t border-paper/15 pt-5">
              <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-sky">Te llevás</p>
              <p className="mt-2">{s.get}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
