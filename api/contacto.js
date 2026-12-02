// ARCHIVO GENERADO por scripts/build-api.mjs a partir de server/. No editar a mano.


// src/data/interests.ts
var interests = [
  "Sistema de gesti\xF3n a medida",
  "GymControl para mi gimnasio",
  "Turnos online",
  "P\xE1gina web o tienda",
  "Soporte de algo que ya tengo",
  "Todav\xEDa no lo s\xE9, quiero conversarlo"
];

// server/contacto.ts
var json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
var clean = (v, max) => (typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").trim().slice(0, max);
var oneLine = (v) => v.replace(/[\r\n]+/g, " ");
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false }, 400);
  }
  if (clean(form.get("sitio"), 100)) return json({ ok: true });
  const nombre = oneLine(clean(form.get("nombre"), 100));
  const email = oneLine(clean(form.get("email"), 200));
  const telefono = oneLine(clean(form.get("telefono"), 40));
  const interes = clean(form.get("interes"), 100);
  const mensaje = clean(form.get("mensaje"), 3e3);
  const valid = nombre.length >= 2 && EMAIL.test(email) && interests.includes(interes) && mensaje.length >= 10;
  if (!valid) return json({ ok: false, error: "datos" }, 422);
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contacto] Resend no configurado; mensaje recibido:", { nombre, email, telefono, interes, mensaje });
      return json({ ok: true });
    }
    console.error("[contacto] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL.");
    return json({ ok: false }, 500);
  }
  const text = [
    `Nombre: ${nombre}`,
    `Email: ${email}`,
    `Tel\xE9fono: ${telefono || "(no indic\xF3)"}`,
    `Inter\xE9s: ${interes}`,
    "",
    mensaje
  ].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Consulta web: ${interes} (${nombre})`, text }),
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) {
      console.error(`[contacto] Resend respondi\xF3 ${res.status}: ${await res.text()}`);
      return json({ ok: false }, 502);
    }
  } catch (err) {
    console.error("[contacto] No se pudo contactar a Resend:", err);
    return json({ ok: false }, 502);
  }
  return json({ ok: true });
}
export {
  POST
};
