import { kindLabel, type ProjectKind } from "@/data/projects";
import { cx } from "@/lib/cx";

const styles: Record<ProjectKind, string> = {
  producto: "bg-lavender text-violet",
  cliente: "bg-night text-paper",
  demo: "border border-night/40 text-night",
};

export function KindBadge({ kind }: { kind: ProjectKind }) {
  return (
    <span className={cx("inline-block rounded-full px-3 py-1 text-xs font-bold", styles[kind])}>
      {kindLabel[kind]}
    </span>
  );
}
