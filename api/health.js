// Prueba mínima para saber si las funciones de Vercel están andando: abrí /api/health y tiene que decir "ok".
export function GET() {
  return new Response("ok", { headers: { "Content-Type": "text/plain" } });
}
