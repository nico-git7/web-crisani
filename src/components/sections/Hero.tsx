import { Button } from "@/components/ui/Button";
import { Eyebrow, Lead, Section } from "@/components/ui/Section";
import { whatsappUrl } from "@/data/site";
import { HeroComposition } from "@/components/screens/HeroComposition";

export function Hero() {
  return (
    <Section tone="paper" labelledBy="hero-titulo" className="!pb-16 md:!pb-24">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow>Desarrollo de software en Tucumán</Eyebrow>
          <h1 id="hero-titulo" className="text-display">
            Que tu negocio funcione sin planillas, cuadernos ni mensajes perdidos.
          </h1>
          <Lead className="mt-7">
            Hacemos sistemas de gestión, turnos online y páginas web para comercios, gimnasios y pymes.
            Somos tres socios y trabajamos con vos de principio a fin.
          </Lead>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button to={whatsappUrl()} external>Escribinos por mensaje directo</Button>
            <Button to="/proyectos" variant="secondary">Ver proyectos</Button>
          </div>
          <p className="mt-5 text-sm text-ink-muted">Te respondemos nosotros, sin compromiso.</p>
        </div>
        <div className="lg:col-span-5">
          <HeroComposition />
        </div>
      </div>
    </Section>
  );
}
