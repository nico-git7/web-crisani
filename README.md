# Crisani Software: sitio web

React 19 + Vite + TypeScript + Tailwind CSS 4. Una sola dependencia de ejecución además de React: `react-router-dom`.
La tipografía (Plus Jakarta Sans) está incluida en `src/assets/fonts`. El diseño sigue la *Guía de marca para Instagram*.

## Instalar y ejecutar

```bash
npm install
cp .env.example .env.local   # completá los valores
npm run dev                  # http://localhost:5173
```

`npm run dev` también sirve las funciones de `api/` (formulario y chat, desde `server/`) y lee las variables privadas de `.env.local`.
Sin `RESEND_API_KEY` el formulario solo muestra el mensaje en la consola; sin `ANTHROPIC_API_KEY` el chat responde que no puede contestar.

## Compilar y publicar

```bash
npm run lint      # chequeo de tipos
npm run build     # genera dist/
npm run preview
```

**Vercel (recomendado):** importá el repositorio. Detecta Vite solo, publica `dist/` y convierte `api/contacto.ts` en la
función que envía el correo. `vercel.json` redirige todas las rutas a `index.html` (SPA). Cargá las variables de
`.env.example` en *Settings → Environment Variables* antes de desplegar.

**Resend:** verificá el dominio de la empresa, generá una API key y completá `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y
`CONTACT_FROM_EMAIL`. Sin ellas la función responde error y el formulario muestra el botón de WhatsApp.

> **Si editás `server/`:** el código real de las funciones está en `server/*.ts`. `npm run build` lo empaqueta en
> `api/chat.js` y `api/contacto.js` (archivos únicos y autocontenidos que Vercel ejecuta tal cual). Después de cambiar
> `server/` corré `npm run build:api` y commiteá también los archivos de `api/`; si no, Vercel sigue usando la versión vieja.
> Para comprobar que las funciones están vivas, abrí `https://TU-SITIO/api/health` (debe decir `ok`) y
> `https://TU-SITIO/api/chat` (debe decir `405 Method Not Allowed`: la función existe y solo acepta POST).

> Otro hosting (Netlify, Cloudflare, servidor propio): el sitio estático funciona en cualquiera con redirección SPA
> a `index.html`, pero `api/contacto.ts` está escrita para Vercel y habría que portarla.

## Estructura

```
server/contacto.ts     Código de la función del formulario (valida y envía por Resend)
server/chat.ts         Código de la función del chat del robot (Gemini, Groq o Claude)
api/*.js               Funciones que ejecuta Vercel, GENERADAS desde server/ (no editar a mano; se commitean)
api/health.js          Prueba mínima: /api/health tiene que responder "ok"
public/                robots.txt, sitemap.xml, favicon.svg, og-image.png
src/
  data/                Contenido: site, services, process, projects, interests, chatbot
  components/
    ui/                Piezas base: Button, Section, Badge, Arcs, Logo, JsonLd
    layout/            Layout, Header, Nav, Footer, ScrollManager
    sections/          Bloques de página: Hero, Resolvemos, PorQue, ContactForm, ContactCta...
    screens/           Pantallas ilustrativas armadas en código
  pages/               Una por ruta: Home, Services, Process, Projects, ProjectDetail, About, Contact, NotFound
  hooks/               useDocumentMeta (título, descripción, canónica y Open Graph por página)
  lib/                 cx, seo
  App.tsx, main.tsx    Rutas y arranque
```

## Robot con chat (IA)

El robot de la portada responde consultas con un modelo de IA. La clave vive solo en el servidor (`api/chat.ts`):
nunca se envía al navegador. Alcanza con cargar **una** de estas claves; se usa la primera que exista:

| Proveedor | Variable | Costo | Dónde sacar la clave |
|---|---|---|---|
| Gemini | `GEMINI_API_KEY` | Gratis con límites | https://aistudio.google.com/apikey |
| Groq | `GROQ_API_KEY` | Gratis con límites | https://console.groq.com/keys |
| Claude | `ANTHROPIC_API_KEY` | De pago | https://console.anthropic.com |

1. Cargala en `.env.local` (y en Vercel, *Settings → Environment Variables*). **Nunca** con prefijo `VITE_`.
2. Reiniciá `npm run dev`: las variables se leen solo al arrancar.
3. Opcional: `CHAT_PROVIDER=gemini|groq|anthropic` para elegir uno si cargaste varias, y `CHAT_MODEL` para cambiar el
   modelo (los nombres de los modelos cambian con el tiempo; si uno deja de existir, el log del servidor lo dice).
   Por defecto: `gemini-2.5-flash`, `openai/gpt-oss-120b` (Groq) y `claude-opus-5-5`.
4. **Cómo se "entrena":** no hay entrenamiento de modelo; el robot lee tus datos cada vez que responde. Editá
   `src/data/chatbot.ts` (personalidad, reglas y conocimiento extra) y, además, usa automáticamente los servicios,
   el proceso, los proyectos y las preguntas frecuentes de `src/data/`. Cambiás el texto, volvés a publicar y listo.
5. **Planes gratuitos:** tienen límites de consultas por minuto y por día; al pasarlos, el robot dice que está
   recibiendo muchas consultas y ofrece WhatsApp. En el plan gratuito de Gemini, Google puede usar las conversaciones
   para mejorar sus productos: no lo uses si la gente va a escribir datos sensibles. Revisá las condiciones vigentes.
6. **Abuso:** la función limita el largo del mensaje, el historial y las consultas por IP (20 cada 10 minutos, por
   instancia). Si usás Claude, configurá además un límite de gasto en la consola.
7. **Si no responde**, mirá la terminal de `npm run dev`: la función escribe una línea que empieza con `[chat]`
   explicando la causa (clave faltante, clave inválida, cuota agotada).

## Qué hay que reemplazar antes de publicar

| Qué | Dónde |
|---|---|
| Número de WhatsApp (hoy es de ejemplo) | `VITE_WHATSAPP` |
| Usuario de Instagram (hoy es de ejemplo) | `VITE_INSTAGRAM` |
| URL real del sitio (también en `index.html`, `public/robots.txt` y `public/sitemap.xml`) | `VITE_SITE_URL` |
| Usuarios de GitHub de los tres socios (hoy no se muestran) | `team` en `src/data/site.ts` |
| Logo oficial (el actual está redibujado a partir de la guía) | `src/components/ui/Arcs.tsx`, `Logo.tsx`, `public/favicon.svg` |
| Descripciones de GymControl, Escape1, Infinit y Bazar (`toVerify: true`) | `src/data/projects.ts` |
| "Cómo se cobra" y preguntas frecuentes | `src/data/services.ts` |
| Historia del nombre "Crisani" | `src/pages/About.tsx` |
| Sistema de stock (cuando esté listo, sumarlo a `projects`) | `src/data/projects.ts` |

## Sistema visual (de la guía de marca)

Azul noche `#131A39`, lavanda `#DCD7FA`, amarillo `#F7CE53` (llamados a la acción), violeta `#5741D7` (acentos y arcos),
azul `#3661E0` y celeste `#52B2D1`. Títulos Plus Jakarta Sans ExtraBold con interletrado apretado; textos Medium.
Los tokens están en `src/index.css`. Contraste AA verificado en todos los pares de texto. Las animaciones (incluido el robot) respetan
`prefers-reduced-motion`.

## Nota de SEO

Al ser una aplicación de una sola página, el contenido se genera en el navegador. Google lo indexa, pero otros
buscadores y las vistas previas al compartir enlaces solo leen el `index.html` base (título, descripción e imagen
generales). Si el posicionamiento es prioritario, conviene sumar prerenderizado más adelante.
