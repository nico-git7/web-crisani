import { ContactCta } from "@/components/sections/ContactCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { Arcs } from "@/components/ui/Arcs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow, Section } from "@/components/ui/Section";
import { team } from "@/data/site";
import { breadcrumbs } from "@/lib/seo";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";


export function About() {
  useDocumentMeta({
  title: "Nosotros",
  description:
    "Crisani Software son tres socios de Tucumán: Cristian, Said y Nico. Conocé la historia del nombre, del logo y del equipo.",
  path: "/nosotros",
});

  return (
    <>
      <PageHeader
        eyebrow="Nosotros"
        title="Tres socios, un mismo proyecto."
        lead="Crisani Software somos Cristian, Said y Nico. Trabajamos desde Tucumán con negocios que quieren ordenarse y crecer."
      />

      <Section tone="paper" labelledBy="nombre-titulo">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow>La historia del nombre</Eyebrow>
            <h2 id="nombre-titulo" className="text-h2">Por qué una C hecha de tres piezas.</h2>
            <div className="mt-6 space-y-4 text-lead text-ink-muted">
              <p>
                {/* A CONFIRMAR con los socios: origen exacto del nombre "Crisani". */}
                Nuestro logo es una C armada con tres arcos. Cada arco es uno de nosotros: Cristian, Said y
                Nico. Ninguna pieza forma la letra sola, y por eso en cada proyecto trabajamos los tres.
              </p>
              <p>
                Esa es la forma de trabajar que queremos que sientas: una empresa chica donde sabés con
                quién hablás y quién se hace cargo.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ul className="grid grid-cols-3 gap-4">
              {team.map((m, i) => (
                <li key={m.name} className="flex flex-col items-center rounded-2xl bg-lavender-soft px-3 py-8 text-center">
                  <Arcs only={i as 0 | 1 | 2} className="size-20 sm:size-24" />
                  <span className="mt-4 font-extrabold">{m.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="night" labelledBy="equipo-titulo">
        <Eyebrow tone="dark">El equipo</Eyebrow>
        <h2 id="equipo-titulo" className="text-h2 max-w-3xl">Quiénes van a trabajar en tu proyecto.</h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-paper/20 md:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="bg-night p-8">
              <h3 className="text-h3">{m.name}</h3>
              <p className="mt-2 text-ink-muted-dark">Socio fundador de Crisani Software.</p>
              {m.github && (
                <p className="mt-5">
                  <a className="link" href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer">
                    GitHub: {m.github}<span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <ContactCta title="Conozcámonos." text="Escribinos y coordinamos una charla para conocer tu negocio." />
      <JsonLd data={breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Nosotros", path: "/nosotros" }])} />
    </>
  );
}
