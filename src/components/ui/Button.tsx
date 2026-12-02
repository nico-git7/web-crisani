import { Link } from "react-router-dom";
import type { AnchorHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type Variant = "primary" | "secondary" | "secondaryDark" | "night";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-base font-extrabold leading-tight transition-colors duration-150 motion-reduce:transition-none";

const variants: Record<Variant, string> = {
  /** Amarillo: llamado a la acción, como en la guía de marca. */
  primary: "bg-yellow text-night hover:bg-[#fbda7e]",
  secondary: "border-2 border-night text-night hover:bg-night hover:text-paper",
  secondaryDark: "border-2 border-paper text-paper hover:bg-paper hover:text-night",
  night: "bg-night text-paper hover:bg-night-2",
};

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  variant?: Variant;
  /** Enlace externo: abre en pestaña nueva y lo avisa a lectores de pantalla. */
  external?: boolean;
};

export function Button({ to, variant = "primary", className, external, children, ...rest }: Props) {
  const classes = cx(base, variants[variant], className);
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    );
  }
  return (
    <Link to={to} className={classes} {...rest}>
      {children}
    </Link>
  );
}
