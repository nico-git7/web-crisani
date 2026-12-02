/**
 * Función serverless (Vercel): chat del robot de Crisani.
 * Usa el proveedor de IA que tenga clave cargada, en este orden:
 *   1. Gemini  (GEMINI_API_KEY)    - gratuito con límites
 *   2. Groq    (GROQ_API_KEY)      - gratuito con límites
 *   3. Claude  (ANTHROPIC_API_KEY) - de pago
 * Se puede forzar uno con CHAT_PROVIDER=gemini|groq|anthropic.
 * Las claves viven solo en el servidor; el navegador nunca las ve.
 * El robot "sabe" lo que está en src/data (ver src/data/chatbot.ts para editar su entrenamiento).
 */
import type Anthropic from "@anthropic-ai/sdk"; // solo tipos: el paquete se carga únicamente si se usa Claude
import { chatbotKnowledge, chatbotPersonality, chatbotRules } from "../src/data/chatbot";
import { faq, services } from "../src/data/services";
import { steps } from "../src/data/process";
import { kindLabel, projects, upcoming } from "../src/data/projects";

type Provider = "gemini" | "groq" | "anthropic";

/** Modelos por defecto; se pueden cambiar con CHAT_MODEL (los nombres de los modelos cambian con el tiempo). */
const DEFAULT_MODEL: Record<Provider, string> = {
  gemini: "gemini-2.5-flash",
  groq: "openai/gpt-oss-120b",
  anthropic: "claude-opus-5-5",
};

const MAX_REPLY_TOKENS = 400;
const MAX_MESSAGES = 12; // historial máximo que se acepta por consulta
const MAX_CHARS = 600; // largo máximo de cada mensaje del usuario

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/** Solo fuera de producción: motivo legible del error, para que `npm run dev` diga qué falta. */
const isDev = process.env.NODE_ENV !== "production";
const withDetail = (error: string, detalle: string) => (isDev ? { error, detalle } : { error });

function buildSystemPrompt(): string {
  const servicios = services
    .map(
      (s) =>
        `- ${s.name} (${s.segment}). Incluye: ${s.includes.join("; ")}. Cómo se cobra: ${s.pricing}`,
    )
    .join("\n");
  const proceso = steps
    .map((s) => `- Etapa ${s.n}, ${s.name}: ${s.short} Te llevás: ${s.get}`)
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

class ProviderError extends Error {
  constructor(
    readonly kind: "ocupado" | "no_disponible",
    detail: string,
  ) {
    super(detail);
  }
}

function pickProvider(): Provider | null {
  const forced = process.env.CHAT_PROVIDER as Provider | undefined;
  const keys: Record<Provider, string | undefined> = {
    gemini: process.env.GEMINI_API_KEY,
    groq: process.env.GROQ_API_KEY,
    anthropic: process.env.ANTHROPIC_API_KEY,
  };
  if (forced && forced in keys) return keys[forced] ? forced : null;
  return (["gemini", "groq", "anthropic"] as const).find((p) => keys[p]) ?? null;
}

/** Traduce una respuesta HTTP fallida del proveedor a un error propio (429 = límite de uso). */
async function failed(provider: string, res: Response): Promise<never> {
  const body = (await res.text()).slice(0, 300);
  console.error(`[chat] ${provider} respondió ${res.status}: ${body}`);
  let reason = body;
  try {
    reason = JSON.parse(body)?.error?.message ?? body;
  } catch {
    /* el cuerpo no era JSON: se usa tal cual */
  }
  throw new ProviderError(res.status === 429 ? "ocupado" : "no_disponible", `${provider} respondió ${res.status}: ${String(reason).slice(0, 160)}`);
}

async function askGemini(system: string, messages: Msg[], model: string): Promise<string> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: {
        maxOutputTokens: MAX_REPLY_TOKENS,
        temperature: 0.4,
        // Los modelos 2.5 "piensan" antes de responder y eso gasta cuota: en un chat corto no hace falta.
        ...(model.includes("2.5-flash") ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) return failed("Gemini", res);
  const data = (await res.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
  return (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("").trim();
}

async function askGroq(system: string, messages: Msg[], model: string): Promise<string> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({
      model,
      max_tokens: MAX_REPLY_TOKENS,
      temperature: 0.4,
      // Los modelos gpt-oss razonan antes de responder; en un chat corto alcanza con poco razonamiento.
      ...(model.includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
      messages: [{ role: "system", content: system }, ...messages],
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) return failed("Groq", res);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return (data.choices?.[0]?.message?.content ?? "").trim();
}

async function askClaude(system: string, messages: Msg[], model: string): Promise<string> {
  // Carga diferida: con Gemini o Groq no hace falta tener instalado el SDK de Anthropic.
  const { default: AnthropicClient } = await import("@anthropic-ai/sdk");
  const client = new AnthropicClient({ timeout: 25_000, maxRetries: 1 });
  try {
    const response = await client.beta.messages.create({
      model,
      max_tokens: 2000, // incluye el razonamiento interno del modelo
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" }, // respuestas rápidas y baratas para un chat
      cache_control: { type: "ephemeral" },
      system,
      messages,
    });
    if (response.stop_reason === "refusal") {
      return "Eso no lo puedo responder yo. Escribinos por WhatsApp y te contestan los socios.";
    }
    return response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
  } catch (error) {
    if (error instanceof AnthropicClient.RateLimitError) throw new ProviderError("ocupado", "Claude 429");
    if (error instanceof AnthropicClient.APIError) {
      console.error(`[chat] Claude respondió ${error.status}: ${error.message}`);
    } else {
      console.error("[chat] Error inesperado con Claude:", error);
    }
    throw new ProviderError("no_disponible", "Claude no respondió; mirá la terminal.");
  }
}

export async function POST(request: Request) {
  const provider = pickProvider();
  if (!provider) {
    console.error("[chat] Falta una clave: GEMINI_API_KEY, GROQ_API_KEY o ANTHROPIC_API_KEY.");
    return json(
      withDetail("no_configurado", "Falta la clave del chat: poné GEMINI_API_KEY, GROQ_API_KEY o ANTHROPIC_API_KEY en .env.local y reiniciá npm run dev."),
      503,
    );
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

  const model = process.env.CHAT_MODEL || DEFAULT_MODEL[provider];
  const system = buildSystemPrompt();

  try {
    const ask = provider === "gemini" ? askGemini : provider === "groq" ? askGroq : askClaude;
    const reply = await ask(system, messages, model);
    if (!reply) return json({ error: "vacio" }, 502);
    return json({ reply });
  } catch (error) {
    if (error instanceof ProviderError) return json(withDetail(error.kind, error.message), error.kind === "ocupado" ? 429 : 502);
    console.error("[chat] Error inesperado:", error);
    return json(withDetail("no_disponible", "No se pudo conectar con el proveedor de IA (mirá la terminal)."), 502);
  }
}
