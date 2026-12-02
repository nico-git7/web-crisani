import { Link } from "react-router-dom";
import { Eyebrow, Section } from "@/components/ui/Section";

const rows = [
  { who: "Comercios y pymes", problem: "No saber qué hay en stock ni cuánto se vendió en el día.", to: "/servicios#sistemas", cta: "Sistemas de gestión" },
  { who: "Gimnasios", problem: "Filas en la puerta y cuotas que se controlan a ojo.", to: "/servicios#gymcontrol", cta: "GymControl" },
  { who: "Negocios con turnos", problem: "Reservas que llegan por mensajes a cualquier hora y se pisan.", to: "/servicios#turnos", cta: "Turnos online" },
  { who: "Presencia en internet", problem: "Clientes que te buscan y no te encuentran, o ven una página que no se lee bien en el celular.", to: "/servicios#web", cta: "Páginas web y tiendas" },
];

export function Resolvemos() {
  return (
    <Section tone="night" labelledBy="resolvemos-titulo">
      <Eyebrow tone="dark">Qué resolvemos</Eyebrow>
      <h2 id="resolvemos-titulo" className="text-h2 max-w-3xl">
        Empezamos por el problema, no por la tecnología.
      </h2>
      <ul className="mt-14 border-t border-paper/20">
        {rows.map((r) => (
          <li key={r.who} className="grid gap-4 border-b border-paper/20 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-sky md:col-span-3 md:pt-2">{r.who}</h3>
            <p className="text-h3 md:col-span-6">{r.problem}</p>
            <p className="md:col-span-3 md:text-right md:pt-1">
              <Link to={r.to} className="link">
                {r.cta}<span aria-hidden="true"> →</span>
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
