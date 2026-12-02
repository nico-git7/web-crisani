export type Service = {
  id: string;
  /** Palabra para el llamado a la acción: "Escribinos STOCK por mensaje directo". */
  keyword: string;
  name: string;
  segment: string;
  problem: string;
  includes: string[];
  pricing: string;
};

/** "pricing" describe cómo se cobra, sin montos. A CONFIRMAR con el equipo. */
export const services: Service[] = [
  {
    id: "sistemas",
    keyword: "STOCK",
    name: "Sistemas de gestión a medida",
    segment: "Comercios y pymes",
    problem:
      "El stock está en una planilla, las ventas en un cuaderno y nadie sabe con certeza qué hay en el local. Un sistema hecho a tu medida junta todo en un solo lugar.",
    includes: [
      "Relevamiento de cómo trabajan hoy",
      "Stock, ventas, clientes y caja, según lo que necesites",
      "Usuarios con permisos distintos para cada persona",
      "Carga de tus datos actuales para no empezar de cero",
      "Capacitación para tu equipo",
    ],
    pricing: "Presupuesto cerrado por etapas, que acordamos por escrito antes de empezar.",
  },
  {
    id: "gymcontrol",
    keyword: "GYM",
    name: "GymControl",
    segment: "Gimnasios",
    problem:
      "En la puerta se arman filas, las cuotas vencidas se controlan a ojo y cuesta saber quién viene y quién dejó de venir. GymControl es nuestro sistema propio para ordenar eso.",
    includes: [
      "Ingreso de socios por DNI",
      "Control de cuotas y vencimientos",
      "Ficha de cada socio",
      "Adaptación a cómo funciona tu gimnasio",
    ],
    pricing: "Lo conversamos según el tamaño de tu gimnasio y te pasamos una propuesta clara.",
  },
  {
    id: "turnos",
    keyword: "TURNOS",
    name: "Turnos online",
    segment: "Negocios con turnos",
    problem:
      "Los turnos llegan por mensajes a cualquier hora, se pisan y se pierden. Con un sistema de reservas, tus clientes eligen su horario y vos ves el día completo.",
    includes: [
      "Agenda con los horarios y los servicios de tu negocio",
      "Reserva online desde el celular, sin instalar nada",
      "Vista del día para tu equipo",
      "Cambios y cancelaciones ordenados",
    ],
    pricing: "Presupuesto cerrado según la cantidad de agendas y las funciones que necesites.",
  },
  {
    id: "web",
    keyword: "WEB",
    name: "Páginas web y tiendas",
    segment: "Todo tipo de negocios",
    problem:
      "Si alguien te busca y no te encuentra, o encuentra una página que no se ve bien en el celular, se va con otro. Hacemos webs claras que explican qué hacés y cómo contactarte.",
    includes: [
      "Diseño pensado para celulares",
      "Textos y estructura para que se entienda rápido qué ofrecés",
      "Datos para aparecer bien en Google",
      "Tienda online con catálogo y pedidos, si la necesitás",
    ],
    pricing: "Presupuesto cerrado según la cantidad de secciones y funciones.",
  },
  {
    id: "soporte",
    keyword: "SOPORTE",
    name: "Soporte y mantenimiento",
    segment: "Para lo que ya tenés funcionando",
    problem:
      "Un sistema se usa todos los días y algo siempre surge: un cambio, una duda, un error. Preferimos que tengas a quién llamarle y no que lo dejes de usar.",
    includes: [
      "Respuesta a consultas y corrección de errores",
      "Cambios y mejoras pequeñas",
      "Copias de seguridad de tus datos",
    ],
    pricing: "Abono mensual según lo que necesites, o por consulta puntual.",
  },
];

export const faq = [
  {
    q: "¿Cuánto cuesta?",
    a: "Depende de lo que necesites, por eso no publicamos precios. Después de una primera charla te pasamos un presupuesto por escrito, sin compromiso, con lo que incluye y cómo se paga.",
  },
  {
    q: "¿Tengo que saber de tecnología?",
    a: "No. Te explicamos todo en palabras simples y nos encargamos de la parte técnica. Lo único que te pedimos es contarnos cómo trabajás hoy.",
  },
  {
    q: "¿Puedo ver cómo funciona antes de decidir?",
    a: "Sí. Podés ver los proyectos que mostramos en esta web y, si querés, te hacemos una demostración de GymControl o de un sistema de turnos.",
  },
  {
    q: "¿Qué pasa cuando termina el proyecto?",
    a: "Seguimos disponibles. Podés contratar soporte mensual o escribirnos cuando surja algo puntual.",
  },
  {
    q: "¿Trabajan solo en Tucumán?",
    a: "Estamos en Tucumán y es donde más cerca podemos acompañarte, pero también trabajamos con negocios de otras provincias de manera remota.",
  },
];
