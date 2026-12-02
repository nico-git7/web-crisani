import { Link } from "react-router-dom";
import { KindBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Eyebrow, Section } from "@/components/ui/Section";
import { ScreenById } from "@/components/screens/Screens";
import { projects, type Project } from "@/data/projects";
import { cx } from "@/lib/cx";

/** Qué ficha usa cada proyecto: alternan oscuro y claro como en la grilla del perfil. */
const look: Record<string, { dark: boolean; bg: string; span: string }> = {
  gymcontrol: { dark: true, bg: "bg-night text-paper", span: "lg:col-span-7" },
  escape1: { dark: false, bg: "bg-lavender text-night", span: "lg:col-span-5" },
  infinit: { dark: false, bg: "border border-night/15 bg-paper text-night", span: "lg:col-span-6" },
  bazar: { dark: true, bg: "bg-night text-paper", span: "lg:col-span-6" },
};

function Tile({ project }: { project: Project }) {
  const { dark, bg, span } = look[project.slug];
  const big = project.slug === "gymcontrol";
  return (
    <li
      data-tone={dark ? "night" : "light"}
      className={cx("flex flex-col overflow-hidden rounded-3xl p-7 sm:p-9", bg, span)}
    >
      <KindBadge kind={project.kind} onDark={dark} />
      <h3
        className={cx(
          "mt-5 font-extrabold tracking-[-0.03em]",
          big ? "text-[clamp(2.5rem,1.8rem+3vw,4rem)] leading-none" : "text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-tight",
        )}
      >
        {project.name}
      </h3>
      <p className={cx("mt-3 text-sm font-extrabold uppercase tracking-[0.14em]", dark ? "text-sky" : "text-violet")}>
        {project.field}
      </p>
      <p className={cx("mt-4 max-w-md text-lg", dark ? "text-ink-muted-dark" : "text-ink-muted")}>{project.summary}</p>
      <Link
        to={`/proyectos/${project.slug}`}
        className={cx(
          "mb-8 mt-5 inline-flex min-h-11 w-fit items-center gap-2 text-base font-extrabold underline decoration-2 underline-offset-[6px] hover:decoration-transparent",
          dark ? "text-sky" : "text-violet",
        )}
      >
        Ver {project.name}
        <span aria-hidden="true">→</span>
      </Link>
      {/* Pantalla de ejemplo que asoma por abajo de la ficha; es decorativa. */}
      <div
        aria-hidden="true"
        className={cx(
          "pointer-events-none -mx-7 -mb-7 mt-auto shrink-0 overflow-hidden px-7 sm:-mx-9 sm:-mb-9 sm:px-9",
          big ? "h-60" : "h-48",
        )}
      >
        <ScreenById id={project.screen} className="min-h-72 w-full max-w-md" />
      </div>
    </li>
  );
}

export function ProyectosDestacados() {
  return (
    <Section tone="lavender" labelledBy="proyectos-titulo">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>Proyectos</Eyebrow>
          <h2 id="proyectos-titulo" className="text-h2 max-w-2xl">Lo que ya construimos.</h2>
        </div>
        <Button to="/proyectos" variant="secondary" className="self-start md:self-auto">
          Ver todos los proyectos
        </Button>
      </div>

      <ul className="mt-14 grid gap-4 lg:grid-cols-12">
        {projects.map((p) => (
          <Tile key={p.slug} project={p} />
        ))}
      </ul>
      <p className="mt-6 text-sm text-ink-muted">Pantallas ilustrativas, con datos de ejemplo.</p>
    </Section>
  );
}
