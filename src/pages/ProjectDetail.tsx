import { Link, useParams } from "react-router-dom";
import { ContactCta } from "@/components/sections/ContactCta";
import { KindBadge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow, Lead, Section } from "@/components/ui/Section";
import { ScreenFigure } from "@/components/screens/Screens";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { breadcrumbs } from "@/lib/seo";
import { NotFound } from "./NotFound";

export function ProjectDetail() {
  const { slug = "" } = useParams();
  const p = getProject(slug);
  useDocumentMeta(
    p
      ? { title: p.name, description: p.summary, path: `/proyectos/${p.slug}` }
      : { title: "Proyecto no encontrado", description: "Este proyecto no existe.", path: "/proyectos", noindex: true },
  );
  if (!p) return <NotFound />;

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  // GymControl es un producto propio: se describe como aplicación de software.
  const productLd =
    p.kind === "producto"
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          applicationCategory: "BusinessApplication",
          description: p.summary,
          url: `${site.url}/proyectos/${p.slug}`,
          creator: { "@id": `${site.url}/#organization` },
        }
      : null;

  return (
    <>
      <Section tone="lavender" compact labelledBy="proyecto-titulo">
        <p className="mb-6 text-sm">
          <Link to="/proyectos" className="link">
            <span aria-hidden="true">← </span>Todos los proyectos
          </Link>
        </p>
        <KindBadge kind={p.kind} />
        <h1 id="proyecto-titulo" className="text-display mt-5">{p.name}</h1>
        <Lead className="mt-6">{p.summary}</Lead>
      </Section>

      <Section tone="paper" labelledBy="detalle-titulo">
        <h2 id="detalle-titulo" className="sr-only">Detalle del proyecto</h2>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <Eyebrow>El problema</Eyebrow>
            <p className="text-lead">{p.problem}</p>

            <h3 className="mt-12 text-sm font-bold uppercase tracking-[0.14em] text-violet">Qué resuelve</h3>
            <ul className="mt-4 space-y-3">
              {p.solution.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-violet" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-12 text-sm font-bold uppercase tracking-[0.14em] text-violet">Estado</h3>
            <p className="mt-3">{p.status}</p>
          </div>
          <div className="lg:col-span-6">
            <ScreenFigure id={p.screen} label={`Ilustración de ${p.name}, con datos de ejemplo.`} className="mx-auto max-w-md" />
          </div>
        </div>
      </Section>

      <Section tone="night" compact labelledBy="siguiente-titulo">
        <h2 id="siguiente-titulo" className="text-sm font-bold uppercase tracking-[0.14em] text-sky">Siguiente proyecto</h2>
        <p className="mt-3 text-h2">
          <Link to={`/proyectos/${next.slug}`} className="hover:underline hover:underline-offset-8">
            {next.name}<span aria-hidden="true"> →</span>
          </Link>
        </p>
      </Section>

      <ContactCta />
      {productLd && <JsonLd data={productLd} />}
      <JsonLd
        data={breadcrumbs([
          { name: "Inicio", path: "/" },
          { name: "Proyectos", path: "/proyectos" },
          { name: p.name, path: `/proyectos/${p.slug}` },
        ])}
      />
    </>
  );
}
