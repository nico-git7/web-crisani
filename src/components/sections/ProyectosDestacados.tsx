import { Link } from "react-router-dom";
import { KindBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Eyebrow, Section } from "@/components/ui/Section";
import { ScreenFigure } from "@/components/screens/Screens";
import { projects } from "@/data/projects";

export function ProyectosDestacados() {
  const [feature, ...others] = projects;
  return (
    <Section tone="lavender" labelledBy="proyectos-titulo">
      <Eyebrow>Proyectos</Eyebrow>
      <h2 id="proyectos-titulo" className="text-h2 max-w-3xl">Lo que ya construimos.</h2>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <KindBadge kind={feature.kind} />
          <h3 className="mt-4 text-h2">{feature.name}</h3>
          <p className="mt-4 text-lead text-ink-muted">{feature.summary}</p>
          <p className="mt-6">
            <Link to={`/proyectos/${feature.slug}`} className="link">
              Ver {feature.name}<span aria-hidden="true"> →</span>
            </Link>
          </p>
        </div>
        <div className="lg:col-span-6">
          <ScreenFigure
            id={feature.screen}
            label="Ilustración de la pantalla de ingreso por DNI de GymControl, con datos de ejemplo."
            className="mx-auto max-w-md"
          />
        </div>
      </div>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-night/15 md:grid-cols-3">
        {others.map((p) => (
          <li key={p.slug} className="bg-paper p-7">
            <KindBadge kind={p.kind} />
            <h3 className="mt-4 text-h3">{p.name}</h3>
            <p className="mt-2 text-ink-muted">{p.summary}</p>
            <p className="mt-5">
              <Link to={`/proyectos/${p.slug}`} className="link">
                Ver proyecto<span className="sr-only">: {p.name}</span><span aria-hidden="true"> →</span>
              </Link>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Button to="/proyectos" variant="secondary">Ver todos los proyectos</Button>
      </div>
    </Section>
  );
}
