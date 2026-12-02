import { Link } from "react-router-dom";
import { Eyebrow, Section } from "@/components/ui/Section";
import { steps } from "@/data/process";

export function ProcesoResumen() {
  return (
    <Section tone="night" labelledBy="proceso-titulo">
      <Eyebrow tone="dark">Cómo trabajamos</Eyebrow>
      <h2 id="proceso-titulo" className="text-h2 max-w-3xl">Cuatro etapas, siempre a la vista.</h2>
      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="border-t-2 border-sky pt-5">
            <p className="text-sm font-bold tabular-nums text-sky">{s.n}</p>
            <h3 className="mt-2 text-h3">{s.name}</h3>
            <p className="mt-3 text-ink-muted-dark">{s.short}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12">
        <Link to="/proceso" className="link">
          Ver qué hacemos y qué necesitamos de vos en cada etapa<span aria-hidden="true"> →</span>
        </Link>
      </p>
    </Section>
  );
}
