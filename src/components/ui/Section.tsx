import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type Tone = "paper" | "lavender" | "night";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-night",
  lavender: "bg-lavender-soft text-night",
  night: "bg-night text-paper",
};

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

type SectionProps = {
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
  /** Padding vertical reducido, para cabeceras de página. */
  compact?: boolean;
};

export function Section({ tone = "paper", id, labelledBy, className, compact, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone === "night" ? "night" : "light"}
      className={cx(tones[tone], compact ? "py-14 md:py-20" : "py-20 md:py-28", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cx(
        "mb-4 text-sm font-bold uppercase tracking-[0.14em]",
        tone === "dark" ? "text-sky" : "text-violet",
      )}
    >
      {children}
    </p>
  );
}

export function Lead({ children, tone = "light", className }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p
      className={cx(
        "text-lead max-w-[42rem]",
        tone === "dark" ? "text-ink-muted-dark" : "text-ink-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
