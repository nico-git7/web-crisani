export type ProjectKind = "producto" | "cliente" | "demo";
export type ScreenId = "dni" | "turnos" | "stock" | "web" | "tienda";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  field: string;
  summary: string;
  problem: string;
  solution: string[];
  status: string;
  screen: ScreenId;
  /** Contenido a validar con el equipo antes de publicar. */
  toVerify: boolean;
};

export const kindLabel: Record<ProjectKind, string> = {
  producto: "Producto propio",
  cliente: "Cliente real",
  demo: "Proyecto demostrativo",
};

/**
 * Descripciones redactadas con la información disponible; revisar toVerify en cada proyecto.
 * Solo "cliente real" para los que el equipo confirmó (Escape1).
 */
export const projects: Project[] = [
  {
    slug: "gymcontrol",
    name: "GymControl",
    kind: "producto",
    field: "Gimnasios",
    summary: "Nuestro sistema para gimnasios: ingreso de socios por DNI y control de cuotas.",
    problem:
      "En muchos gimnasios el ingreso se resuelve con planillas o a ojo, y recién en la puerta se descubre que una cuota está vencida.",
    solution: [
      "Ingreso por DNI: el sistema muestra al instante si el socio está al día.",
      "Control de cuotas y vencimientos en un solo lugar.",
      "Ficha de cada socio con su historial.",
    ],
    status: "Producto propio de Crisani, en evolución.",
    screen: "dni",
    toVerify: true,
  },
  {
    slug: "escape1",
    name: "Escape1",
    kind: "cliente",
    field: "Negocio con turnos",
    summary: "Gestión de turnos para un cliente real.",
    problem:
      "Organizar reservas por mensajes y planillas hace que los horarios se pisen y que sea difícil ver cómo viene el día.",
    solution: [
      "Agenda de turnos del día a la vista.",
      "Reserva ordenada, sin superposiciones.",
      "Pensado para el equipo que atiende.",
    ],
    status: "Proyecto en uso por un cliente real.",
    screen: "turnos",
    toVerify: true,
  },
  {
    slug: "infinit",
    name: "Infinit",
    kind: "demo",
    field: "Página web",
    summary: "Demostración de una web institucional para un negocio.",
    problem:
      "Muchos negocios necesitan una web que explique rápido qué hacen y cómo contactarlos, sin complicaciones.",
    solution: [
      "Estructura clara en pocas secciones.",
      "Diseño pensado primero para celulares.",
      "Contacto directo por WhatsApp.",
    ],
    status: "Proyecto demostrativo, no corresponde a un cliente.",
    screen: "web",
    toVerify: true,
  },
  {
    slug: "bazar",
    name: "Bazar",
    kind: "demo",
    field: "Tienda online",
    summary: "Demostración de catálogo y pedidos para un comercio.",
    problem:
      "Vender por mensajes obliga a repetir precios y disponibilidad una y otra vez a cada cliente.",
    solution: [
      "Catálogo de productos con precios.",
      "Pedidos que llegan ordenados al comercio.",
      "Pensado para celulares.",
    ],
    status: "Proyecto demostrativo, no corresponde a un cliente.",
    screen: "tienda",
    toVerify: true,
  },
];

export const upcoming = {
  name: "Sistema de stock",
  text: "Estamos preparando un proyecto de control de stock para mostrar acá.",
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
