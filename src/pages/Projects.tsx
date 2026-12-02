import { Link } from "react-router-dom";
import { ContactCta } from "@/components/sections/ContactCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { KindBadge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { ScreenFigure } from "@/components/screens/Screens";
import { projects, upcoming } from "@/data/projects";
import { breadcrumbs } from "@/lib/seo";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";


export function Projects() {
  useDocumentMeta({
  title: "Proyectos",
  description:
    "GymControl, Escape1, Infinit y Bazar: lo que construimos, indicando con claridad cuáles son productos propios, clientes reales o proyectos demostrativos.",
  path: "/proyectos",
});

  return (
    <>
      <PageHeader
        eyebrow="Proyectos"
        title="Lo que construimos, dicho con claridad."
        lead="Cada proyecto indica si es un producto propio, un cliente real o un proyecto demostrativo. No mostramos como cliente a quien no lo es."
      />
      <Section tone="paper" labelledBy="lista-titulo">
        <h2 id="lista-titulo" className="sr-only">Lista de proyectos</h2>
        <ul className="divide-y divide-night/15 border-y border-night/15">
          {projects.map((p) => (
            <li key={p.slug} className="grid items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <KindBadge kind={p.kind} />
                <h3 className="mt-4 text-h2">{p.name}</h3>
                <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">{p.field}</p>
                <p className="mt-4 text-lead text-ink-muted">{p.summary}</p>
                <p className="mt-6">
                  <Link to={`/proyectos/${p.slug}`} className="link">
                    Ver el proyecto<span className="sr-only">: {p.name}</span><span aria-hidden="true"> →</span>
                  </Link>
                </p>
              </div>
              <div className="lg:col-span-6">
                <ScreenFigure id={p.screen} label={`Ilustración de ${p.name}, con datos de ejemplo.`} className="mx-auto max-w-md" />
              </div>
            </li>
          ))}
          <li className="py-12">
            <p className="inline-block rounded-full border border-dashed border-night/40 px-3 py-1 text-xs font-bold">Próximamente</p>
            <h3 className="mt-4 text-h3">{upcoming.name}</h3>
            <p className="mt-2 max-w-xl text-ink-muted">{upcoming.text}</p>
          </li>
        </ul>
      </Section>
      <ContactCta />
      <JsonLd data={breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Proyectos", path: "/proyectos" }])} />
    </>
  );
}
