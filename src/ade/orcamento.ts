// Conta do preço médio da apresentação. O valor da hora e as reuniões por dia vêm de content/site.ts.
import { reais, reunioesPorDia, ritmos, valorHora } from "../content/site";

export type Tamanho = "pequeno" | "medio" | "grande" | "continuo";

/** PROVISÓRIO: semanas no ritmo de referência. O Luis precisa confirmar antes de publicar. */
const SEMANAS: Record<Exclude<Tamanho, "continuo">, [number, number]> = {
  pequeno: [2, 4],
  medio: [6, 10],
  grande: [12, 20],
};
/** Reuniões de segunda a sexta */
const DIAS = 5;
/** O ritmo do meio serve de referência para a média */
const REFERENCIA = ritmos[1];

export interface Estimativa {
  valor: string;
  conta: string;
}
export function estimar(tamanho: Tamanho): Estimativa {
  const porSemana = REFERENCIA.reunioes * valorHora * DIAS;
  const base = `${reais(porSemana)} por semana no ritmo ${REFERENCIA.nome}, com ${reunioesPorDia(REFERENCIA.reunioes)}, de segunda a sexta`;
  if (tamanho === "continuo") return { valor: `${reais(porSemana)} por semana`, conta: `${base}. Você paga pelas semanas que usar.` };
  const [de, ate] = SEMANAS[tamanho];
  return { valor: `${reais(porSemana * de)} a ${reais(porSemana * ate)}`, conta: `${base}, em ${de} a ${ate} semanas.` };
}
