import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Al navegar: va al ancla (#formulario) o arriba de todo, y mueve el foco al contenido. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    document.getElementById("contenido")?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}
