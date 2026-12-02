import { DniScreen, StockScreen, TurnosScreen } from "@/components/screens/Screens";

/** Composición de la portada: tres pantallas de ejemplo superpuestas. */
export function HeroComposition() {
  return (
    <figure className="w-full">
      <div
        role="img"
        aria-label="Ilustración de tres pantallas de ejemplo: ingreso de un socio por DNI, turnos del día y control de stock."
      >
        <div aria-hidden="true" className="relative mx-auto max-w-[30rem] pb-4 lg:max-w-none">
          <div className="rise ml-auto w-[82%]" style={{ ["--delay" as string]: "0ms" }}>
            <TurnosScreen />
          </div>
          <div className="rise -mt-3 w-[72%] sm:-mt-4" style={{ ["--delay" as string]: "120ms" }}>
            <DniScreen />
          </div>
          <div className="rise mt-3 ml-auto hidden w-[56%] sm:block" style={{ ["--delay" as string]: "240ms" }}>
            <StockScreen />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-muted">Pantallas ilustrativas, con datos de ejemplo.</figcaption>
    </figure>
  );
}
