/**
 * Función serverless (Vercel): chat del robot de Crisani con la API de Claude.
 * La clave (ANTHROPIC_API_KEY) vive solo en el servidor; el navegador nunca la ve.
 * El robot "sabe" lo que está en src/data (ver src/data/chatbot.ts para editar su entrenamiento).
 */
import Anthropic from "@anthropic-ai/sdk";
import { chatbotKnowledge, chatbotPersonality, chatbotRules } from "../src/data/chatbot";
import { faq, services } from "../src/data/services";
import { steps } from "../src/data/process";
import { kindLabel, projects, upcoming } from "../src/data/projects";

const MODEL = process.env.CHAT_MODEL || "claude-opus-5-5";
const MAX_MESSAGES = 12; // historial máximo que se acepta por consulta
const MAX_CHARS = 600; // largo máximo de cada mensaje del usuario

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

function buildSystemPrompt(): string {
  const servicios = services
    .map(
      (s) =>
        `- ${s.name} (${s.segment}). Problema: ${s.problem} Incluye: ${s.includes.join("; ")}. Cómo se cobra: ${s.pricing}`,
    )
    .join("\n");
  const proceso = steps
    .map((s) => `- Etapa ${s.n}, ${s.name}: hacemos: ${s.we} Necesitamos de vos: ${s.you} Te llevás: ${s.get}`)
    .join("\n");
  const proyectos = projects
    .map((p) => `- ${p.name} (${kindLabel[p.kind]}, ${p.field}): ${p.summary} ${p.status}`)
    .join("\n");
  const preguntas = faq.map((f) => `- ${f.q} ${f.a}`).join("\n");
  const extra = chatbotKnowledge.map((k) => `- ${k.tema}: ${k.texto}`).join("\n");

  return [
    chatbotPersonality.trim(),
    `Reglas:\n${chatbotRules.map((r) => `- ${r}`).join("\n")}`,
    `Servicios:\n${servicios}`,
    `Forma de trabajo:\n${proceso}`,
    `Proyectos:\n${proyectos}\n- ${upcoming.name}: ${upcoming.text}`,
    `Preguntas frecuentes:\n${preguntas}`,
    `Más información:\n${extra}`,
  ].join("\n\n");
}

type Msg = { role: "user" | "assistant"; content: string };

/** Valida el historial: roles alternados, empieza y termina con el usuario, largos acotados. */
function parseMessages(body: unknown): Msg[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) return null;
  const out: Msg[] = [];
  for (const m of raw) {
    const role = (m as Msg)?.role;
    const content = (m as Msg)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? MAX_CHARS : 2000);
    if (!text) return null;
    out.push({ role, content: text });
  }
  if (out[0].role !== "user" || out[out.length - 1].role !== "user") return null;
  for (let i = 1; i < out.length; i++) if (out[i].role === out[i - 1].role) return null;
  return out;
}

// Freno básico por IP (por instancia, no es infalible): 20 consultas cada 10 minutos.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("[chat] Falta ANTHROPIC_API_KEY.");
    return json({ error: "no_configurado" }, 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return json({ error: "demasiadas_consultas" }, 429);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "datos" }, 400);
  }
  const messages = parseMessages(body);
  if (!messages) return json({ error: "datos" }, 422);

  const client = new Anthropic({ timeout: 25_000, maxRetries: 1 });

  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 2000, // incluye el razonamiento interno del modelo
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" }, // respuestas rápidas y baratas para un chat
      cache_control: { type: "ephemeral" },
      system: buildSystemPrompt(),
      messages,
    });

    if (response.stop_reason === "refusal") {
      return json({
        reply: "Eso no lo puedo responder yo. Escribinos por WhatsApp y te contestan los socios.",
      });
    }

    const reply = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    if (!reply) return json({ error: "vacio" }, 502);
    return json({ reply });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return json({ error: "ocupado" }, 429);
    if (error instanceof Anthropic.APIError) {
      console.error(`[chat] Error de la API ${error.status}: ${error.message}`);
    } else {
      console.error("[chat] Error inesperado:", error);
    }
    return json({ error: "no_disponible" }, 502);
  }
}
