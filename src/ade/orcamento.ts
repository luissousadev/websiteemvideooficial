// Conta do preço médio da apresentação. Os preços por semana vêm de content/site.ts.
import { reais, ritmos } from "../content/site";

export type Tamanho = "pequeno" | "medio" | "grande" | "continuo";
export type Frente = "Design" | "Desenvolvimento";

/** PROVISÓRIO: semanas no ritmo de referência. O Luis precisa confirmar antes de publicar. */
const SEMANAS: Record<Exclude<Tamanho, "continuo">, [number, number]> = {
  pequeno: [2, 4],
  medio: [6, 10],
  grande: [12, 20],
};
/** O ritmo do meio serve de referência para a média */
const REFERENCIA = ritmos[1];

export interface Estimativa {
  valor: string;
  conta: string;
}
export function estimar(tamanho: Tamanho, escolhidas: Frente[]): Estimativa {
  const porSemana = escolhidas.reduce((soma, f) => soma + REFERENCIA.precos[f], 0);
  const base = `${reais(porSemana)} por semana no ritmo ${REFERENCIA.nome}, com ${escolhidas.join(" e ").toLowerCase()}`;
  if (tamanho === "continuo") return { valor: `${reais(porSemana)} por semana`, conta: `${base}. Você paga pelas semanas que usar.` };
  const [de, ate] = SEMANAS[tamanho];
  return { valor: `${reais(porSemana * de)} a ${reais(porSemana * ate)}`, conta: `${base}, em ${de} a ${ate} semanas.` };
}
