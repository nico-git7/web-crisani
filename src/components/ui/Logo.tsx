import { Arcs } from "./Arcs";
import { cx } from "@/lib/cx";

/**
 * Wordmark: la C de tres arcos hace de inicial de "Crisani", como en la guía de marca.
 * "color": logo de tres colores (fondos claros). "mono": C de un solo color (fondos oscuros).
 * REEMPLAZAR por el SVG oficial cuando esté disponible.
 */
export function Logo({ variant = "color", className }: { variant?: "color" | "mono"; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "inline-flex items-center text-[1.65rem] font-extrabold leading-none tracking-[-0.03em]",
        variant === "mono" ? "text-paper" : "text-night",
        className,
      )}
    >
      <Arcs className="-mr-[0.04em] size-[1.1em]" mono={variant === "mono" ? "var(--color-yellow)" : undefined} />
      risani
    </span>
  );
}
