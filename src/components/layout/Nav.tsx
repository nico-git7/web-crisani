import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "@/data/site";
import { cx } from "@/lib/cx";

const linkClass = (mobile: boolean) => ({ isActive }: { isActive: boolean }) =>
  cx(
    "font-bold transition-colors motion-reduce:transition-none",
    mobile ? "block rounded-lg px-3 py-3 text-lg" : "rounded-full px-3 py-2 text-[0.95rem]",
    isActive ? "text-violet underline decoration-2 underline-offset-8" : "text-night hover:text-violet",
  );

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Cierra el menú móvil al cambiar de página.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav aria-label="Principal" className="flex items-center" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <ul className="hidden items-center gap-1 md:flex">
        {nav.map((n) => (
          <li key={n.to}>
            <NavLink to={n.to} end={n.to === "/"} className={linkClass(false)}>{n.label}</NavLink>
          </li>
        ))}
        <li className="ml-3">
          <Link
            to="/contacto"
            aria-current={pathname === "/contacto" ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-full bg-night px-5 text-[0.95rem] font-extrabold text-paper transition-colors hover:bg-night-2 motion-reduce:transition-none"
          >
            Contacto
          </Link>
        </li>
      </ul>

      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-night px-4 text-base font-extrabold md:hidden"
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Cerrar" : "Menú"}
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          <path
            d={open ? "M3 3l12 12M15 3L3 15" : "M2 5h14M2 9h14M2 13h14"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        id="menu-movil"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-night/10 bg-paper px-5 pb-6 pt-2 shadow-[0_20px_30px_-20px_rgba(19,26,57,0.35)] md:hidden"
      >
        <ul className="mx-auto max-w-6xl">
          {nav.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === "/"} className={linkClass(true)}>{n.label}</NavLink>
            </li>
          ))}
          <li className="mt-3">
            <Link to="/contacto" className="flex min-h-12 items-center justify-center rounded-full bg-night px-5 text-lg font-extrabold text-paper">
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
