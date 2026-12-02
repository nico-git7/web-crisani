/**
 * Empaqueta las funciones de server/ en archivos únicos y autocontenidos dentro de api/ (lo que Vercel ejecuta).
 * Así no dependen de cómo Vercel resuelva imports entre carpetas. Corre solo dentro de `npm run build`.
 * Los archivos generados en api/ se commitean a propósito: Vercel busca las funciones antes de compilar.
 */
import { build } from "esbuild";

const header = "// ARCHIVO GENERADO por scripts/build-api.mjs a partir de server/. No editar a mano.\n";

for (const name of ["chat", "contacto"]) {
  await build({
    entryPoints: [`server/${name}.ts`],
    outfile: `api/${name}.js`,
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node20",
    external: ["@anthropic-ai/sdk"], // se carga solo si se usa Claude; Vercel lo instala desde package.json
    banner: { js: header },
    legalComments: "none",
  });
  console.log(`api/${name}.js generado`);
}
