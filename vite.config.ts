import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

/**
 * En `npm run dev` sirve las funciones de /api (las mismas que Vercel ejecuta en producción),
 * y carga las variables privadas de .env.local para poder probar el chat y el formulario.
 */
function devApi(): Plugin {
  return {
    name: "dev-api",
    apply: "serve",
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ""));
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.split("?")[0].match(/^\/api\/([a-z-]+)$/);
        if (!match || req.method !== "POST") return next();
        try {
          const mod = await server.ssrLoadModule(`/server/${match[1]}.ts`);
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const request = new Request(`http://${req.headers.host}${req.url}`, {
            method: "POST",
            headers: { "content-type": String(req.headers["content-type"] ?? "") },
            body: Buffer.concat(chunks),
          });
          const response: Response = await mod.POST(request);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          console.error(error);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "dev", detalle: String(error).slice(0, 220) }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
