// Ponto de ligação com a IA. Sem PUBLIC_ADE_ENDPOINT, a apresentação é escrita por regras, no próprio navegador.
// ia.mjs liga o endpoint quando há GROQ_API_KEY, no computador e na Vercel. A rota fica em src/pages/api/ade.ts.
// O endpoint recebe { frases, locale } e devolve uma linha de JSON por parte da apresentação, ou { mode: "ask" } se não entendeu o pedido.
import { conferir, perguntas, propor, type Pergunta, type Proposta } from "./proposta";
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
  /** Perguntas que a IA ainda está escrevendo */
  faltam: Pergunta[];
}

/** Lê uma linha de JSON por vez, conforme chegam */
async function* linhas(corpo: ReadableStream<Uint8Array>): AsyncGenerator<Record<string, any>> {
  const leitor = corpo.pipeThrough(new TextDecoderStream() as ReadableWritablePair<string, Uint8Array>).getReader();
  let sobra = "";
  for (;;) {
    const { done, value } = await leitor.read();
    sobra += value ?? "";
    const prontas = sobra.split("\n");
    sobra = done ? "" : prontas.pop()!;
    for (const l of prontas) if (l.trim()) yield JSON.parse(l);
    if (done) return;
  }
}

/** Entrega primeiro o começo, com `faltam`, e depois a apresentação completa. Se o resto falhar, a reserva completa. */
export async function* compor(pedido: Pedido): AsyncGenerator<Resultado> {
  let recebido: Record<string, any> | null = null;
  if (temModelo) {
    try {
      const r = await fetch(ENDPOINT!, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frases: pedido.frases, locale: "pt-BR" }),
        signal: AbortSignal.timeout(TEMPO_MAXIMO),
      });
      if (r.ok && r.body)
        for await (const parte of linhas(r.body)) {
          if (parte.mode === "ask") return yield { proposta: null, origem: "modelo", faltam: [] };
          const junto: Record<string, any> = { ...recebido, ...parte, respostas: { ...recebido?.respostas, ...parte.respostas } };
          const proposta = conferir(junto, pedido.frases);
          if (!proposta) break;
          const faltam = recebido ? [] : perguntas.filter((q) => !junto.respostas[q]);
          recebido = junto;
          yield { proposta, origem: "modelo", faltam };
          if (!faltam.length) return;
        }
    } catch {
      // Sem resposta a tempo: segue com as regras
    }
    // O começo já está na tela: o que falta vem da reserva
    const proposta = recebido && conferir(recebido, pedido.frases);
    if (proposta) return yield { proposta, origem: "modelo", faltam: [] };
  }
  yield { proposta: propor(pedido), origem: temModelo ? "reserva" : "regras", faltam: [] };
}
