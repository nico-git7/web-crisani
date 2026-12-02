import { kindLabel, type ProjectKind } from "@/data/projects";
import { cx } from "@/lib/cx";

const light: Record<ProjectKind, string> = {
  producto: "bg-lavender text-violet",
  cliente: "bg-night text-paper",
  demo: "border border-night/40 text-night",
};

const dark: Record<ProjectKind, string> = {
  producto: "bg-lavender text-violet",
  cliente: "bg-paper text-night",
  demo: "border border-paper/50 text-paper",
};

export function KindBadge({ kind, onDark }: { kind: ProjectKind; onDark?: boolean }) {
  return (
    <span className={cx("inline-block w-fit rounded-full px-3 py-1 text-xs font-extrabold", (onDark ? dark : light)[kind])}>
      {kindLabel[kind]}
    </span>
  );
}
