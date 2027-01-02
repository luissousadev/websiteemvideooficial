// Conta da apresentação: horas de trabalho vezes o valor da hora. O ritmo muda só o prazo.
import { reais, ritmos, valorHora } from "../content/site";

/** Horas do MVP e exemplos ditos pelo Luis, do menor para o maior. O que vem depois é evolução, cobrada por hora. Tipos de projeto fora daqui mostram só o valor da hora. */
export const portes = {
  basico: { horas: [2, 3], exemplos: "landing page, site institucional, CRM simples" },
  simples: {
    horas: [3, 5],
    exemplos: "e-commerce pequeno, ATS simples, integração com marketplace, sistema de pagamento, ERP de médio porte, integração simples ou média",
  },
  grande: { horas: [5, 8], exemplos: "ERP grande, e-commerce grande com gestão de pedidos, integração complexa" },
  complexo: {
    horas: [8, 12],
    exemplos: "plataforma de clínicas multi-tenant, ERP grande com matriz e filiais, central de integrações, vários agentes de IA em departamentos",
  },
} satisfies Record<string, { horas: [number, number]; exemplos: string }>;
export type Porte = keyof typeof portes;
export const nomesDosPortes = Object.keys(portes) as Porte[];
export const maior = (a: Porte, b: Porte): Porte => (nomesDosPortes.indexOf(a) > nomesDosPortes.indexOf(b) ? a : b);

export interface Estimativa {
  rotulo: string;
  valor: string;
  conta: string;
  aviso: string;
}
const faixa = (de: number, ate: number) => (de === ate ? `${de}` : `${de} a ${ate}`);

export function estimar(porte: Porte | null): Estimativa {
  if (!porte)
    return {
      rotulo: "Valor da hora",
      valor: reais(valorHora),
      conta: "Você paga pelas horas que usar, no ritmo que escolher.",
      aviso: "Na nossa conversa eu estimo as horas com você.",
    };
  const [de, ate] = portes[porte].horas;
  const prazos = ritmos.map((r) => `${faixa(Math.ceil(de / r.reunioes), Math.ceil(ate / r.reunioes))} no ${r.nome.replace("Entrega ", "")}`);
  return {
    rotulo: "Primeira versão (MVP), em média",
    valor: `${reais(de * valorHora)} a ${reais(ate * valorHora)}`,
    conta: `São ${faixa(de, ate)} horas de trabalho, a ${reais(valorHora)} cada. Em dias úteis: ${prazos.join(", ").replace(/, ([^,]*)$/, " e $1")}.`,
    aviso: `É uma estimativa para você se planejar. Depois do MVP, o projeto evolui por etapas, sempre a ${reais(valorHora)} por hora.`,
  };
}
