import { useEffect } from "react";
import { site } from "@/data/site";

type Meta = { title?: string; description: string; path: string; noindex?: boolean };

const DEFAULT_TITLE = `${site.name} · Software para comercios, gimnasios y pymes en Tucumán`;

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: "name" | "property", name: string) => () => {
  const el = document.createElement("meta");
  el.setAttribute(key, name);
  return el;
};

/** Actualiza título, descripción, canónica y Open Graph al cambiar de página. */
export function useDocumentMeta({ title, description, path, noindex }: Meta) {
  useEffect(() => {
    const full = title ? `${title} · ${site.name}` : DEFAULT_TITLE;
    const url = `${site.url}${path}`;
    document.title = full;
    setTag('meta[name="description"]', meta("name", "description"), "content", description);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href", url);
    setTag('meta[property="og:title"]', meta("property", "og:title"), "content", full);
    setTag('meta[property="og:description"]', meta("property", "og:description"), "content", description);
    setTag('meta[property="og:url"]', meta("property", "og:url"), "content", url);
    setTag('meta[name="robots"]', meta("name", "robots"), "content", noindex ? "noindex, nofollow" : "index, follow");
  }, [title, description, path, noindex]);
}
