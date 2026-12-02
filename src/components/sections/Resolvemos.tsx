import { Link } from "react-router-dom";
import { Eyebrow, Section } from "@/components/ui/Section";
import { DniScreen, StockScreen, TurnosScreen, WebScreen } from "@/components/screens/Screens";
import { cx } from "@/lib/cx";

/** Cuatro fichas que alternan claro y oscuro, como la grilla del perfil de Instagram. */
const tiles = [
  {
    who: "Comercios y pymes",
    problem: "No saber qué hay en stock ni cuánto se vendió en el día.",
    to: "/servicios#sistemas",
    cta: "Sistemas de gestión",
    Screen: StockScreen,
    light: true,
  },
  {
    who: "Gimnasios",
    problem: "Filas en la puerta y cuotas que se controlan a ojo.",
    to: "/servicios#gymcontrol",
    cta: "GymControl",
    Screen: DniScreen,
    light: false,
  },
  {
    who: "Negocios con turnos",
    problem: "Reservas que llegan por mensajes a cualquier hora y se pisan.",
    to: "/servicios#turnos",
    cta: "Turnos online",
    Screen: TurnosScreen,
    light: false,
  },
  {
    who: "Presencia en internet",
    problem: "Clientes que te buscan y no te encuentran, o ven una web que no se lee bien en el celular.",
    to: "/servicios#web",
    cta: "Páginas web y tiendas",
    Screen: WebScreen,
    light: true,
  },
] as const;

export function Resolvemos() {
  return (
    <Section tone="night" labelledBy="resolvemos-titulo">
      <Eyebrow tone="dark">Qué resolvemos</Eyebrow>
      <h2 id="resolvemos-titulo" className="text-h2 max-w-3xl">
        Empezamos por el problema, no por la tecnología.
      </h2>

      <ul className="mt-14 grid gap-4 md:grid-cols-2">
        {tiles.map(({ who, problem, to, cta, Screen, light }) => (
          <li
            key={who}
            data-tone={light ? "light" : "night"}
            className={cx(
              "flex flex-col overflow-hidden rounded-3xl p-7 sm:p-9",
              light ? "bg-lavender text-night" : "border border-paper/15 bg-night-2 text-paper",
            )}
          >
            <h3 className={cx("text-sm font-extrabold uppercase tracking-[0.14em]", light ? "text-violet" : "text-sky")}>
              {who}
            </h3>
            <p className="mt-4 text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] font-extrabold leading-[1.15] tracking-[-0.02em]">
              {problem}
            </p>
            <Link
              to={to}
              className={cx(
                "mb-8 mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-base font-extrabold underline decoration-2 underline-offset-[6px] hover:decoration-transparent",
                light ? "text-violet" : "text-sky",
              )}
            >
              {cta}
              <span aria-hidden="true">→</span>
            </Link>
            {/* Pantalla de ejemplo que asoma por abajo de la ficha; es decorativa. */}
            <div aria-hidden="true" className="pointer-events-none -mx-7 -mb-7 mt-auto h-52 shrink-0 overflow-hidden px-7 sm:-mx-9 sm:-mb-9 sm:px-9">
              <Screen className="min-h-60 w-full max-w-md" />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-ink-muted-dark">Pantallas ilustrativas, con datos de ejemplo.</p>
    </Section>
  );
}
