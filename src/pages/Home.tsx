import { ContactCta } from "@/components/sections/ContactCta";
import { Hero } from "@/components/sections/Hero";
import { PorQue } from "@/components/sections/PorQue";
import { ProcesoResumen } from "@/components/sections/ProcesoResumen";
import { ProyectosDestacados } from "@/components/sections/ProyectosDestacados";
import { Resolvemos } from "@/components/sections/Resolvemos";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { site } from "@/data/site";

export function Home() {
  useDocumentMeta({ description: site.description, path: "/" });
  return (
    <>
      <Hero />
      <Resolvemos />
      <PorQue />
      <ProyectosDestacados />
      <ProcesoResumen />
      <ContactCta />
    </>
  );
}
