import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Section";
import { instagramUrl, nav, site, whatsappUrl } from "@/data/site";

const ext = "inline-block py-1.5 hover:underline hover:underline-offset-4";

export function Footer() {
  return (
    <footer data-tone="night" className="bg-night text-paper">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label="Crisani Software, ir al inicio" className="inline-block rounded-md">
              <Logo variant="mono" />
            </Link>
            <p className="mt-6 text-2xl font-extrabold tracking-[-0.03em]">Software hecho en Tucumán.</p>
            <p className="mt-3 max-w-sm text-ink-muted-dark">
              Para comercios, gimnasios y pymes. Tres socios trabajando con vos de principio a fin.
            </p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-3">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-sky">Sitio</h2>
            <ul className="mt-4 space-y-1">
              {[...nav, { to: "/contacto", label: "Contacto" }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className={ext}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-sky">Escribinos</h2>
            <ul className="mt-4 space-y-1">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={ext}>
                  WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className={ext}>
                  Instagram @{site.instagram}<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <Link to="/contacto#formulario" className={ext}>Formulario de contacto</Link>
              </li>
            </ul>
            <p className="mt-4 text-ink-muted-dark">Tucumán, Argentina. También trabajamos de forma remota.</p>
          </div>
        </div>

        <p className="mt-14 border-t border-paper/15 pt-6 text-sm text-ink-muted-dark">
          © {new Date().getFullYear()} {site.name}. Tucumán, Argentina.
        </p>
      </Container>
    </footer>
  );
}
