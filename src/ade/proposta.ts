// A apresentação em 5W2H: o formato, a validação e a versão escrita por regras, que serve de reserva.
// A IA escreve os textos, mas números, prazos, preços e nomes de empresas só entram se vierem do site ou da própria pessoa.
import { contratacoes, inicio, metodo, motivos, sobre } from "../content/site";
import { buscar } from "./catalogo";
import { frentes, tamanhos, type Frente, type Tamanho } from "./orcamento";
import { ler, montar, simples, type Pedido } from "./regras";

export const perguntas = ["oque", "porque", "quem", "onde", "quando", "como", "quanto"] as const;
export type Pergunta = (typeof perguntas)[number];
export const nomeDaPergunta: Record<Pergunta, string> = {
  oque: "O quê",
  porque: "Por quê",
  quem: "Quem",
  onde: "Onde",
  quando: "Quando",
  como: "Como",
  quanto: "Quanto",
};

export interface Resposta {
  titulo: string;
  texto: string;
}
export interface Proposta {
  mode: "5w2h";
  locale: "pt-BR";
  /** O problema da pessoa, em poucas palavras. Vai também na mensagem do WhatsApp. */
  intent: string;
  titulo: string;
  abertura: string;
  respostas: Record<Pergunta, Resposta>;
  /** Códigos do catálogo que sustentam a apresentação */
  provas: { servico: string; casos: string[]; tecnologias: string[]; contrato: string };
  estimativa: { tamanho: Tamanho; frentes: Frente[] };
  /** Pergunta de qualificação, com respostas prontas */
  pergunta: { texto: string; opcoes: string[] } | null;
}

const objeto = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const PROIBIDO =
  /[<>{}]|https?:|www\.|R\$|%|\breais\b|garant|desconto|promocao|gratis|gratuit|sem custo|ultimas vagas|\b(?:uma?|duas?|dois|tres|quatro|cinco|seis|sete|oito|nove|dez|doze|poucos|poucas)\s+(?:horas?|dias?|semanas?|mes|meses|anos?)\b/i;
const NUMEROS_DO_SITE = new Set([...inicio.fatos.map((f) => f.valor.replace(/\D/g, "")), "1.0"]);
const numeros = (t: string) => t.match(/\d+(?:[.,]\d+)*/g) ?? [];

/** Confere um texto escrito pela IA */
export function textoSeguro(x: unknown, max: number, frases: string[]): x is string {
  if (typeof x !== "string" || !x.trim() || x.length > max || PROIBIDO.test(simples(x))) return false;
  const pedido = frases.join(" ");
  const dela = new Set(numeros(pedido));
  if (numeros(x).some((n) => !NUMEROS_DO_SITE.has(n) && !dela.has(n))) return false;
  // As empresas aparecem só na lista do site, para a IA não atribuir um trabalho a elas
  return !inicio.empresas.some(({ nome }) => new RegExp(`\\b${simples(nome)}\\b`).test(simples(x)) && !simples(pedido).includes(simples(nome)));
}
const codigos = (x: unknown, grupos: string[], max: number) =>
  (Array.isArray(x) ? [...new Set(x)] : []).filter((id): id is string => typeof id === "string" && grupos.includes(id.slice(0, 3)) && !!buscar(id)).slice(0, max);

/** Junta a resposta da IA com a reserva, campo a campo. Devolve null se pouco se aproveitar. */
export function conferir(x: unknown, frases: string[]): Proposta | null {
  if (!objeto(x) || !objeto(x.respostas) || !objeto(x.provas) || !objeto(x.estimativa)) return null;
  const p = propor({ frases }, true)!;
  let trocados = 0;
  const texto = (v: unknown, max: number, reserva: string) => {
    if (textoSeguro(v, max, frases)) return v.trim();
    trocados++;
    return reserva;
  };
  if (!textoSeguro(x.intent, 110, frases)) return null;
  p.intent = x.intent.trim();
  p.titulo = texto(x.titulo, 120, p.titulo);
  p.abertura = texto(x.abertura, 480, p.abertura);
  for (const q of perguntas) {
    const r = x.respostas[q];
    // Título e texto andam juntos: se um não serve, os dois vêm da reserva
    if (objeto(r) && textoSeguro(r.titulo, 120, frases) && textoSeguro(r.texto, 620, frases)) p.respostas[q] = { titulo: r.titulo.trim(), texto: r.texto.trim() };
    else trocados++;
  }
  if (trocados > 3) return null;

  const { servico, casos, tecnologias, contrato } = x.provas;
  p.provas = {
    servico: codigos([servico], ["svc"], 1)[0] ?? p.provas.servico,
    casos: codigos(casos, ["cas", "avl", "spt"], 2),
    tecnologias: codigos(tecnologias, ["tec"], 2),
    contrato: codigos([contrato], ["con"], 1)[0] ?? p.provas.contrato,
  };
  const { tamanho, frentes: f } = x.estimativa;
  const escolhidas = frentes.filter((y) => Array.isArray(f) && f.includes(y));
  if (tamanhos.includes(tamanho as Tamanho) && escolhidas.length) p.estimativa = { tamanho: tamanho as Tamanho, frentes: escolhidas };

  const q = x.pergunta;
  p.pergunta =
    objeto(q) && textoSeguro(q.texto, 160, frases) && Array.isArray(q.opcoes) && q.opcoes.length >= 2 && q.opcoes.every((o) => textoSeguro(o, 70, frases))
      ? { texto: q.texto, opcoes: q.opcoes.slice(0, 4) }
      : null;
  return p;
}

const CONTINUOS = ["reforço para o time", "consultoria e mentoria", "marketing e divulgação"];
const MENORES = ["site", "integração de sistemas", "marca e identidade", "design e experiência de uso"];
const SO_DESIGN = ["marca e identidade", "design e experiência de uso", "marketing e divulgação"];

/** Escreve a apresentação por regras, com textos do site. Sem entender o pedido, devolve null (ou uma versão geral, com `sempre`). */
export function propor(pedido: Pedido, sempre = false): Proposta | null {
  const pagina = montar(pedido);
  if (!pagina && !sempre) return null;
  const ids = pagina?.sections.flatMap((s) => s.contentIds) ?? [];
  const do_ = (grupo: string) => ids.filter((id) => id.startsWith(grupo));
  const assuntos = ler(pedido).temas.filter((t) => t.tipo === "assunto").map((t) => t.nome);
  const todos = simples(pedido.frases.join(" "));
  const so = (lista: string[]) => assuntos.length > 0 && assuntos.every((a) => lista.includes(a));

  const servico = do_("svc")[0] ?? "svc-02";
  // Caso só entra quando o assunto aponta para ele
  const doAssunto = new Set(ler(pedido).temas.filter((t) => t.tipo === "assunto").flatMap((t) => t.ids));
  const casos = [...do_("cas"), ...do_("spt"), ...do_("avl")].filter((id) => doAssunto.has(id)).slice(0, 2);
  const contrato = so(["reforço para o time"]) ? "con-01" : assuntos.includes("sociedade") ? "con-03" : "con-02";
  const c = contratacoes[Number(contrato.slice(-1)) - 1];
  const s = buscar(servico)!;
  const caso = casos.length ? buscar(casos[0])! : undefined;
  const design = so(SO_DESIGN);
  const querPequeno = /comecar (com )?(pequeno|menos)|gastar menos|mais barato|pouco dinheiro/.test(todos);

  return {
    mode: "5w2h",
    locale: "pt-BR",
    intent: pagina?.intent ?? "o seu projeto",
    titulo: "Veja como posso resolver isso com você",
    abertura: "Separei o que faço, como trabalho e quanto custa em média, para você decidir com calma se faz sentido conversar.",
    respostas: {
      oque: { titulo: s.titulo, texto: s.corpo.split(". ")[0] + "." },
      porque: caso && !casos[0].startsWith("avl") ? { titulo: "Já fiz algo nessa linha", texto: caso.corpo } : { titulo: "Um parceiro, não só um sistema", texto: motivos[1].texto },
      quem: { titulo: "Você fala direto comigo", texto: sobre[0] },
      onde: design
        ? { titulo: "Onde o seu público já está", texto: "No celular, no computador e nas redes sociais. A nossa conversa começa pelo WhatsApp." }
        : { titulo: "No celular, no computador ou na nuvem", texto: "Faço aplicativos para Android e iOS, sistemas web e plataformas em nuvem. A nossa conversa começa pelo WhatsApp." },
      quando: { titulo: "Uma versão de cada vez", texto: metodo },
      como: { titulo: c.nome, texto: `${c.texto} ${c.itens.slice(0, 3).join(". ")}.` },
      quanto: { titulo: "Você escolhe o ritmo", texto: "O preço é por semana e acompanha o ritmo que combina com o seu momento. Esta é uma média para você se planejar." },
    },
    provas: { servico, casos, tecnologias: contrato === "con-01" ? do_("tec").slice(0, 2) : [], contrato },
    estimativa: {
      tamanho: so(CONTINUOS) ? "continuo" : querPequeno || so(MENORES) ? "pequeno" : "medio",
      frentes: design ? ["Design"] : so(["integração de sistemas", "reforço para o time"]) && !/design/.test(todos) ? ["Desenvolvimento"] : ["Design", "Desenvolvimento"],
    },
    pergunta: null,
  };
}
