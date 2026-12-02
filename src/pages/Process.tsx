import { ContactCta } from "@/components/sections/ContactCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { steps } from "@/data/process";
import { breadcrumbs } from "@/lib/seo";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";


export function Process() {
  useDocumentMeta({
  title: "Proceso de trabajo",
  description:
    "Cómo trabajamos en cuatro etapas: charla inicial, propuesta, desarrollo y puesta en marcha. En cada una te contamos qué hacemos, qué necesitamos de vos y qué te llevás.",
  path: "/proceso",
});

  return (
    <>
      <PageHeader
        eyebrow="Proceso de trabajo"
        title="Cuatro etapas, sin sorpresas."
        lead="Sabés en qué etapa estamos, qué necesitamos de vos y qué te llevás en cada una."
      />
      <Section tone="paper" labelledBy="etapas-titulo">
        <h2 id="etapas-titulo" className="sr-only">Las cuatro etapas</h2>
        <ol className="divide-y divide-night/15 border-y border-night/15">
          {steps.map((s) => (
            <li key={s.n} className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="text-sm font-bold tabular-nums text-violet">Etapa {s.n}</p>
                <h3 className="mt-2 text-h2">{s.name}</h3>
              </div>
              <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
                <div>
                  <dt className="text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">Qué hacemos</dt>
                  <dd className="mt-3">{s.we}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">Qué necesitamos de vos</dt>
                  <dd className="mt-3">{s.you}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">Qué te llevás</dt>
                  <dd className="mt-3">{s.get}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </Section>
      <ContactCta title="¿Empezamos con la charla inicial?" text="Es el primer paso y no te compromete a nada. Contanos qué querés resolver." />
      <JsonLd data={breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Proceso", path: "/proceso" }])} />
    </>
  );
}
