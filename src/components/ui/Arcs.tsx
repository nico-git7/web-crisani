import { cx } from "@/lib/cx";

/**
 * Los tres arcos de la C de Crisani: una pieza por socio (Cristian, Said y Nico).
 * Ángulos en grados desde el eje X, en sentido horario (convención SVG).
 * La apertura de la C queda a la derecha.
 */
const R = 38;
const PIECES = [
  { from: 233.7, to: 325, color: "var(--color-violet)", name: "Cristian" },
  { from: 134.3, to: 225.7, color: "var(--color-blue)", name: "Said" },
  { from: 35, to: 126.3, color: "var(--color-sky)", name: "Nico" },
] as const;

const point = (deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return `${(50 + R * Math.cos(rad)).toFixed(2)} ${(50 + R * Math.sin(rad)).toFixed(2)}`;
};

type Props = {
  className?: string;
  /** Resalta una sola pieza y atenúa las otras dos. */
  only?: 0 | 1 | 2;
  /** Dibuja la C de un solo color (para fondos oscuros, amarillos, etc.). */
  mono?: string;
};

/** Las tres piezas dibujadas en un viewBox de 100 x 100; se reutiliza dentro de otros SVG. */
export function ArcPaths({ only, mono }: Omit<Props, "className">) {
  return (
    <>
      {PIECES.map((p, i) => (
        <path
          key={p.name}
          d={`M ${point(p.from)} A ${R} ${R} 0 0 1 ${point(p.to)}`}
          fill="none"
          stroke={mono ?? p.color}
          strokeWidth={14}
          opacity={only === undefined || only === i ? 1 : 0.2}
        />
      ))}
    </>
  );
}

export function Arcs({ className, only, mono }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={cx("shrink-0", className)} aria-hidden="true" focusable="false">
      <ArcPaths only={only} mono={mono} />
    </svg>
  );
}
