// Conta da apresentação: horas de trabalho vezes o valor da hora. O ritmo muda só o prazo.
import { reais, ritmos, valorHora } from "../content/site";

export type Tamanho = "pequeno" | "medio" | "grande" | "continuo";

/** Horas ditas pelo Luis. Médio e grande entram aqui quando ele informar: sem horas, não há total. */
const HORAS: Partial<Record<Tamanho, [number, number]>> = {
  pequeno: [4, 6],
};

export interface Estimativa {
  rotulo: string;
  valor: string;
  conta: string;
  aviso: string;
}
const faixa = (de: number, ate: number) => (de === ate ? `${de}` : `${de} a ${ate}`);

export function estimar(tamanho: Tamanho): Estimativa {
  const horas = HORAS[tamanho];
  if (!horas)
    return {
      rotulo: "Valor da hora",
      valor: reais(valorHora),
      conta: tamanho === "continuo" ? "Você paga pelas horas que usar, no ritmo que escolher." : "O total depende de quantas horas o seu projeto pede.",
      aviso: "Na nossa conversa eu estimo as horas com você.",
    };
  const [de, ate] = horas;
  const prazos = ritmos.map((r) => `${faixa(Math.ceil(de / r.reunioes), Math.ceil(ate / r.reunioes))} no ${r.nome.replace("Entrega ", "")}`);
  return {
    rotulo: "Em média",
    valor: `${reais(de * valorHora)} a ${reais(ate * valorHora)}`,
    conta: `São ${faixa(de, ate)} horas de trabalho, a ${reais(valorHora)} cada. Em dias úteis: ${prazos.join(", ").replace(/, ([^,]*)$/, " e $1")}.`,
    aviso: "É uma estimativa para você se planejar. O valor final sai da nossa conversa.",
  };
}
