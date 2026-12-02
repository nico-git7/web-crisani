import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollManager } from "./ScrollManager";

export function Layout() {
  return (
    <>
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-night px-5 py-3 font-extrabold text-paper focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <ScrollManager />
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
