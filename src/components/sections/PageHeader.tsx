import type { ReactNode } from "react";
import { Eyebrow, Lead, Section, type Tone } from "@/components/ui/Section";

/** Cabecera común de las páginas interiores. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  tone = "lavender",
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: Tone;
  children?: ReactNode;
}) {
  const dark = tone === "night";
  return (
    <Section tone={tone} compact labelledBy="page-title">
      <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
      <h1 id="page-title" className="text-display max-w-4xl">{title}</h1>
      {lead && <Lead tone={dark ? "dark" : "light"} className="mt-6">{lead}</Lead>}
      {children}
    </Section>
  );
}
