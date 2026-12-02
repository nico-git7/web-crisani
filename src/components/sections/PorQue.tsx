import { Arcs } from "@/components/ui/Arcs";
import { Eyebrow, Section } from "@/components/ui/Section";

const reasons = [
  {
    title: "Accesible para pymes",
    text: "Pensamos las soluciones para negocios que no tienen un equipo de sistemas. Empezamos por lo que más duele y crecemos por etapas, para que cada inversión se justifique.",
  },
  {
    title: "Cerca, en Tucumán",
    text: "Podés vernos en persona, mostrarnos tu local y llamarnos cuando algo falla. Trabajamos con negocios de acá y entendemos cómo se trabaja acá.",
  },
  {
    title: "Los tres en tu proyecto",
    text: "Cristian, Said y Nico participamos en cada proyecto. No hay intermediarios ni vendedores: hablás directamente con quienes lo construyen.",
  },
] as const;

export function PorQue() {
  return (
    <Section tone="paper" labelledBy="porque-titulo">
      <Eyebrow>Por qué Crisani</Eyebrow>
      <h2 id="porque-titulo" className="text-h2 max-w-3xl">Una empresa chica a propósito.</h2>
      <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
        {reasons.map((r, i) => (
          <li key={r.title}>
            <Arcs only={i as 0 | 1 | 2} className="mb-6 size-20" />
            <h3 className="text-h3">{r.title}</h3>
            <p className="mt-3 text-ink-muted">{r.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
