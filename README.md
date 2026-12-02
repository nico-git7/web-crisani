# Crisani Software: sitio web

React 19 + Vite + TypeScript + Tailwind CSS 4. Una sola dependencia de ejecución además de React: `react-router-dom`.
La tipografía (Plus Jakarta Sans) está incluida en `src/assets/fonts`. El diseño sigue la *Guía de marca para Instagram*.

## Instalar y ejecutar

```bash
npm install
cp .env.example .env.local   # completá los valores
npm run dev                  # http://localhost:5173
```

En `npm run dev` no existe la función `/api/contacto`: el formulario simula el envío para que puedas probar la interfaz.
Para probar el envío real en local, usá `npx vercel dev`.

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

> Otro hosting (Netlify, Cloudflare, servidor propio): el sitio estático funciona en cualquiera con redirección SPA
> a `index.html`, pero `api/contacto.ts` está escrita para Vercel y habría que portarla.

## Estructura

```
api/contacto.ts        Función serverless: valida el formulario y envía por Resend
public/                robots.txt, sitemap.xml, favicon.svg, og-image.png
src/
  data/                Contenido: site, services, process, projects, interests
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
Los tokens están en `src/index.css`. Contraste AA verificado en todos los pares de texto. Las animaciones respetan
`prefers-reduced-motion`.

## Nota de SEO

Al ser una aplicación de una sola página, el contenido se genera en el navegador. Google lo indexa, pero otros
buscadores y las vistas previas al compartir enlaces solo leen el `index.html` base (título, descripción e imagen
generales). Si el posicionamiento es prioritario, conviene sumar prerenderizado más adelante.
