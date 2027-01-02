// Ponto de ligação com a IA. Sem PUBLIC_ADE_ENDPOINT, a página é montada por regras, no próprio navegador.
// No `npm run dev`, ia-local.mjs liga o endpoint quando há uma chave no .env. No site publicado ainda não há endpoint.
// O endpoint recebe { frases, locale } e devolve o contrato de contrato.ts, ou { mode: "ask" } se não entendeu o pedido.
import { validar, type Apresentacao } from "./contrato";
import { montar, type Pedido } from "./regras";

const ENDPOINT: string | undefined = import.meta.env.PUBLIC_ADE_ENDPOINT;
const TEMPO_MAXIMO = 8000;
/** Só caminhos do próprio site: o texto do visitante não vai para outro endereço */
export const temModelo = Boolean(ENDPOINT?.startsWith("/") && !ENDPOINT.startsWith("//"));

export interface Resultado {
  /** null: o pedido não deu pistas suficientes, e a tela faz uma pergunta */
  pagina: Apresentacao | null;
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
      if (resposta?.mode === "ask") return { pagina: null, origem: "modelo" };
      const pagina = validar(resposta);
      if (pagina?.mode === "generative") return { pagina, origem: "modelo" };
    } catch {
      // Sem resposta a tempo: segue com as regras
    }
  }
  const daRegra = montar(pedido);
  return { pagina: daRegra && validar(daRegra), origem: temModelo ? "reserva" : "regras" };
}
