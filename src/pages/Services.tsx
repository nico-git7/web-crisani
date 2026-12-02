import { ContactCta } from "@/components/sections/ContactCta";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { whatsappUrl } from "@/data/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow, Section } from "@/components/ui/Section";
import { faq, services } from "@/data/services";
import { breadcrumbs } from "@/lib/seo";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";


const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function Services() {
  useDocumentMeta({
  title: "Servicios",
  description:
    "Sistemas de gestión a medida, GymControl para gimnasios, turnos online, páginas web y soporte. Contamos el problema que resuelve cada servicio y cómo se cobra.",
  path: "/servicios",
});

  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title="Qué hacemos y para qué sirve."
        lead="Cada servicio parte de un problema concreto de tu negocio. No publicamos precios porque dependen de lo que necesites, pero te contamos cómo se cobra cada cosa."
      />

      {services.map((s, i) => (
        <Section key={s.id} id={s.id} labelledBy={`${s.id}-titulo`} tone={i % 2 === 0 ? "paper" : "lavender"}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Eyebrow>{s.segment}</Eyebrow>
              <h2 id={`${s.id}-titulo`} className="text-h2">{s.name}</h2>
            </div>
            <div className="lg:col-span-7">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">El problema</h3>
              <p className="mt-3 text-lead">{s.problem}</p>

              <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">Qué incluye</h3>
              <ul className="mt-3 space-y-2.5">
                {s.includes.map((inc) => (
                  <li key={inc} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-violet" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.14em] text-ink-muted">Cómo se cobra</h3>
              <p className="mt-3">{s.pricing}</p>

              <div className="mt-8">
                <Button to={whatsappUrl(`Hola Crisani, quería consultarles por ${s.keyword}.`)} external>
                  Escribinos {s.keyword} por mensaje directo
                </Button>
              </div>
            </div>
          </div>
        </Section>
      ))}

      <Section tone="night" labelledBy="faq-titulo">
        <Eyebrow tone="dark">Preguntas frecuentes</Eyebrow>
        <h2 id="faq-titulo" className="text-h2 max-w-3xl">Lo que más nos preguntan.</h2>
        <dl className="mt-12 max-w-3xl divide-y divide-paper/20 border-y border-paper/20">
          {faq.map((f) => (
            <div key={f.q} className="py-7">
              <dt className="text-h3">{f.q}</dt>
              <dd className="mt-3 text-ink-muted-dark">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ContactCta />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }])} />
    </>
  );
}
