import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

export function NotFound() {
  useDocumentMeta({ title: "Página no encontrada", description: "Esta página no existe.", path: "/404", noindex: true });
  return (
    <>
      <PageHeader eyebrow="Error 404" title="Esta página no existe." lead="Puede que el enlace haya cambiado o esté mal escrito." />
      <Section tone="paper" compact>
        <Button to="/">Volver al inicio</Button>
      </Section>
    </>
  );
}
