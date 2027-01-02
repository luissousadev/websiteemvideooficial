// Ponto de ligação com a IA. Sem PUBLIC_ADE_ENDPOINT, a apresentação é escrita por regras, no próprio navegador.
// No `npm run dev`, ia-local.mjs liga o endpoint quando há uma chave no .env. No site publicado ainda não há endpoint.
// O endpoint recebe { frases, locale } e devolve a apresentação de proposta.ts, ou { mode: "ask" } se não entendeu o pedido.
import { conferir, propor, type Proposta } from "./proposta";
import type { Pedido } from "./regras";

const ENDPOINT: string | undefined = import.meta.env.PUBLIC_ADE_ENDPOINT;
const TEMPO_MAXIMO = 15000;
/** Só caminhos do próprio site: o texto do visitante não vai para outro endereço */
export const temModelo = Boolean(ENDPOINT?.startsWith("/") && !ENDPOINT.startsWith("//"));

export interface Resultado {
  /** null: o pedido não deu pistas suficientes, e a tela faz uma pergunta */
  proposta: Proposta | null;
  /** "reserva": o modelo falhou ou respondeu algo inválido, e as regras assumiram */
  origem: "regras" | "modelo" | "reserva";
}

export async function compor(pedido: Pedido): Promise<Resultado> {
  if (temModelo) {
    try {
      const r = await fetch(ENDPOINT!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frases: pedido.frases, locale: "pt-BR" }),
        signal: AbortSignal.timeout(TEMPO_MAXIMO),
      });
      const resposta = r.ok ? await r.json() : null;
      if (resposta?.mode === "ask") return { proposta: null, origem: "modelo" };
      const proposta = conferir(resposta, pedido.frases);
      if (proposta) return { proposta, origem: "modelo" };
    } catch {
      // Sem resposta a tempo: segue com as regras
    }
  }
  return { proposta: propor(pedido), origem: temModelo ? "reserva" : "regras" };
}
