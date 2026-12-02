import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { instagramUrl, site, whatsappUrl } from "@/data/site";
import { breadcrumbs } from "@/lib/seo";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { ContactForm } from "@/components/sections/ContactForm";


export function Contact() {
  useDocumentMeta({
  title: "Contacto",
  description:
    "Escribinos por WhatsApp, Instagram o con el formulario y contanos qué querés resolver en tu negocio. Te respondemos nosotros, sin compromiso.",
  path: "/contacto",
});

  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="Contanos qué querés resolver."
        lead="Elegí el medio que te quede más cómodo. Te respondemos nosotros, sin compromiso."
      />
      <Section tone="paper" labelledBy="canales-titulo">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="canales-titulo" className="text-h3">Por mensaje</h2>
            <p className="mt-3 text-ink-muted">Es lo más rápido. Contanos en pocas palabras qué necesitás.</p>
            <div className="mt-6 flex flex-col gap-3">
              <Button to={whatsappUrl()} external>Escribir por WhatsApp</Button>
              <Button to={instagramUrl} external variant="secondary">Mensaje por Instagram</Button>
            </div>
            <p className="mt-8 text-sm text-ink-muted">
              Estamos en Tucumán, Argentina. Trabajamos de forma presencial en la provincia y de forma remota
              con el resto del país.
            </p>
          </div>

          <div className="lg:col-span-7" id="formulario">
            <h2 className="text-h3">Por formulario</h2>
            <p className="mt-3 text-ink-muted">
              Te llega a nuestro correo y te respondemos por el medio que prefieras. Los campos con asterisco son obligatorios.
            </p>
            <ContactForm />
          </div>
        </div>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contacto · ${site.name}`,
          url: `${site.url}/contacto`,
          about: { "@id": `${site.url}/#organization` },
        }}
      />
      <JsonLd data={breadcrumbs([{ name: "Inicio", path: "/" }, { name: "Contacto", path: "/contacto" }])} />
    </>
  );
}
