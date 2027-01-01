// O contrato da experiência adaptativa: quem monta a página (regras ou IA) só escolhe componentes e códigos do catálogo.
// Nada de HTML, links ou textos institucionais vindos de fora. Este arquivo não usa o navegador, para servir também no servidor.
import { buscar } from "./catalogo";

/** Componentes permitidos: o grupo do catálogo que cada um aceita e o título que o site mostra */
export const componentes = {
  service_cards: { grupos: ["svc"], titulo: "O que eu", forte: "posso fazer", link: "/servicos", ver: "Ver todos os serviços" },
  case_study: { grupos: ["cas"], titulo: "Projetos que", forte: "saíram do papel", link: "/#projetos", ver: "Ver todos os projetos" },
  client_story: { grupos: ["spt"], titulo: "Uma história", forte: "que está no ar", link: "/#avaliacoes", ver: "Ver o que o cliente disse" },
  tech_stack: { grupos: ["tec"], titulo: "Tecnologias", forte: "que eu uso", link: "/servicos", ver: "Ver serviços e tecnologias" },
  engagement_models: { grupos: ["con"], titulo: "Formas", forte: "de contratar", link: "/como-trabalho#contratar", ver: "Comparar as formas de contratar" },
  about: { grupos: ["sob"], titulo: "Quem", forte: "eu sou", link: "/sobre", ver: "Ver a história completa" },
  companies: { grupos: ["emp"], titulo: "Empresas que", forte: "já me contrataram", link: "/", ver: "Ver na página inicial" },
  facts: { grupos: ["fat"], titulo: "Em", forte: "números", link: "/sobre", ver: "Ver a minha trajetória" },
  process_steps: { grupos: ["etp"], titulo: "Você acompanha", forte: "cada versão", link: "/como-trabalho", ver: "Ver como eu trabalho" },
  pricing: { grupos: ["rit"], titulo: "Ritmos", forte: "e preços", link: "/como-trabalho#ritmos", ver: "Comparar os ritmos" },
  testimonials: { grupos: ["avl"], titulo: "Quem já", forte: "trabalhou comigo", link: "/#avaliacoes", ver: "Ver todas as avaliações" },
  contact_channels: { grupos: ["ctt"], titulo: "Onde", forte: "me encontrar", link: "/contatos", ver: "Ver contatos" },
} as const;
export type Componente = keyof typeof componentes;

/** Ações permitidas no botão final. O endereço de cada uma é decidido pelo site. */
export const acoes = ["contact", "quote"] as const;
export type Acao = (typeof acoes)[number];

export interface Secao {
  component: Componente;
  contentIds: string[];
}
export interface Apresentacao {
  mode: "persona" | "generative";
  intent: string;
  locale: "pt-BR";
  sections: Secao[];
  cta: { action: Acao; label: string };
}

const MAX_SECOES = 8;
const MAX_ITENS = 8;
const objeto = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
/** Texto curto, sem marcação nem endereço */
const textoSimples = (x: unknown, max: number): x is string =>
  typeof x === "string" && x.trim() !== "" && x.length <= max && !/[<>{}]|https?:|www\./i.test(x);
const grupoDe = (id: string) => id.slice(0, id.indexOf("-"));

/** Confere tudo. Qualquer problema devolve null, e quem chamou usa a montagem de reserva. */
export function validar(x: unknown): Apresentacao | null {
  if (!objeto(x) || (x.mode !== "persona" && x.mode !== "generative") || x.locale !== "pt-BR") return null;
  if (!textoSimples(x.intent, 160)) return null;
  if (!Array.isArray(x.sections) || x.sections.length < 1 || x.sections.length > MAX_SECOES) return null;

  const usados = new Set<string>();
  const sections: Secao[] = [];
  for (const s of x.sections) {
    if (!objeto(s) || typeof s.component !== "string" || !Object.hasOwn(componentes, s.component)) return null;
    const component = s.component as Componente;
    const ids = s.contentIds;
    if (usados.has(component) || !Array.isArray(ids) || ids.length < 1 || ids.length > MAX_ITENS) return null;
    usados.add(component);
    const grupos: readonly string[] = componentes[component].grupos;
    for (const id of ids)
      if (typeof id !== "string" || !grupos.includes(grupoDe(id)) || !buscar(id) || usados.has(id)) return null;
      else usados.add(id);
    sections.push({ component, contentIds: [...ids] });
  }

  const { cta } = x;
  if (!objeto(cta) || !acoes.includes(cta.action as Acao) || !textoSimples(cta.label, 40)) return null;
  return { mode: x.mode, intent: x.intent, locale: "pt-BR", sections, cta: { action: cta.action as Acao, label: cta.label } };
}
