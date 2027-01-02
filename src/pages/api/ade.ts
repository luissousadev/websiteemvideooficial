// Rota da IA. Roda no servidor: lê a chave, limita o uso e devolve a apresentação já conferida.
// A resposta é uma linha de JSON por parte: o começo sai assim que fica pronto, e o resto vem depois.
// Qualquer resposta diferente de 200 faz a página usar as regras do próprio site.
import type { APIRoute } from "astro";
import { getSecret } from "astro:env/server";
import { ErroDoModelo, lerFrases, pedirAoModelo } from "../../ade/modelo";

export const prerender = false;

const MAX_BYTES = 10_000;
const UM_MINUTO = 60_000;
/** Limites de cada servidor aberto pela Vercel. O teto do total é o limite gratuito da Groq. */
const POR_MINUTO = 20;
const POR_PESSOA = 6;
let pedidos: { quando: number; quem: string }[] = [];

const responder = (status: number, corpo: object = {}) => Response.json(corpo, { status, headers: { "Cache-Control": "no-store" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const chave = getSecret("GROQ_API_KEY")?.trim();
  if (!chave) return responder(503);
  // Só a própria página pode gastar a chave
  if (request.headers.get("sec-fetch-site") !== "same-origin") return responder(403);

  const agora = Date.now();
  pedidos = pedidos.filter((p) => agora - p.quando < UM_MINUTO);
  if (pedidos.length >= POR_MINUTO || pedidos.filter((p) => p.quem === clientAddress).length >= POR_PESSOA) return responder(429);
  pedidos.push({ quando: agora, quem: clientAddress });

  if (Number(request.headers.get("content-length")) > MAX_BYTES) return responder(413);
  const corpo = await request.text();
  if (corpo.length > MAX_BYTES) return responder(413);
  let frases: string[] | null = null;
  try {
    frases = lerFrases(JSON.parse(corpo));
  } catch {
    // Corpo que não é JSON: responde 400 logo abaixo
  }
  if (!frases) return responder(400);

  try {
    const r = await pedirAoModelo(frases, chave, getSecret("GROQ_MODEL")?.trim() || undefined);
    if (r === "duvida") return responder(200, { mode: "ask" });
    const linha = (x: object) => new TextEncoder().encode(JSON.stringify(x) + "\n");
    const partes = new ReadableStream({
      async start(saida) {
        saida.enqueue(linha(r.comeco));
        saida.enqueue(linha((await r.resto) ?? {}));
        saida.close();
      },
    });
    return new Response(partes, { headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store", "X-Accel-Buffering": "no" } });
  } catch (e) {
    // Nunca escreve o texto do visitante nem a chave
    console.warn(`IA: ${e instanceof ErroDoModelo ? e.message : (e as Error)?.name === "TimeoutError" ? "demorou demais." : "não foi possível falar com a Groq."}`);
    return responder(502);
  }
};
