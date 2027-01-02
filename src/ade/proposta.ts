// A apresentação em 5W2H: o formato, a validação e a versão escrita por regras, que serve de reserva.
// A IA escreve os textos, mas números, prazos, preços e nomes de empresas só entram se vierem do site ou da própria pessoa.
import { contratacoes, inicio, metodo, entregas, motivos, sobre } from "../content/site";
import { buscar } from "./catalogo";
import { maior, nomesDosPortes, type Porte } from "./orcamento";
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
  /** Escolhidos pela IA ou pelas regras. Deles saem as provas e a estimativa. */
  tipo: Tipo;
  comDesign: boolean;
  /** Define as horas da estimativa. null: o site mostra só o valor da hora. */
  porte: Porte | null;
  /** O problema da pessoa, em poucas palavras. Vai também na mensagem do WhatsApp. */
  intent: string;
  titulo: string;
  abertura: string;
  respostas: Record<Pergunta, Resposta>;
  /** Códigos do catálogo que sustentam a apresentação */
  provas: { servico: string; casos: string[]; tecnologias: string[]; contrato: string };
  /** Pergunta de qualificação, com respostas prontas */
  pergunta: { texto: string; opcoes: string[] } | null;
}

/** O tipo de projeto decide o serviço e a forma de contratar. A IA só escolhe o tipo e o porte. */
const plano = (servico: string, contrato: string) => ({ servico, contrato });
const planos = {
  site: plano("svc-02", "con-02"),
  sistema: plano("svc-02", "con-02"),
  plataforma: plano("svc-02", "con-02"),
  automacao: plano("svc-03", "con-02"),
  time: plano("svc-02", "con-01"),
  consultoria: plano("svc-01", "con-02"),
  sociedade: plano("svc-01", "con-03"),
  design: plano("svc-04", "con-02"),
  marca: plano("svc-05", "con-02"),
  marketing: plano("svc-06", "con-02"),
};
export type Tipo = keyof typeof planos;
export const tipos = Object.keys(planos) as Tipo[];

const objeto = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const PROIBIDO =
  /[<>{}]|https?:|www\.|R\$|%|\breais\b|garant(?:ia|id|o\b|imos)|desconto|promocao|gratis|gratuit|sem custo|ultimas vagas|\b(?:uma?|duas?|dois|tres|quatro|cinco|seis|sete|oito|nove|dez|doze|poucos|poucas)\s+(?:horas?|dias?|semanas?|mes|meses|anos?)\b|\b(?:primeir|segund|terceir|proxim)[oa]s? (?:horas?|dias?|semanas?|mes|meses)\b/i;
/** Resultado ou cliente anterior: isso só aparece nos projetos e nas avaliações do site */
const FEITO_ANTES = /\bja (?:ajud|entreg|reduz|resolv|atend|fiz|cri|melhor|trabalh|implement|desenvolv)|\b(?:ajudei|reduzi|atendi)\b|\b(?:outr[oa]s|divers[oa]s|varias|varios|muit[oa]s) (?:unidades|empresas|clientes|clinicas|equipes|times|lojas|negocios|projetos)|meus clientes/;
const NUMEROS_DO_SITE = new Set([...inicio.fatos.map((f) => f.valor.replace(/\D/g, "")), "1.0"]);
const numeros = (t: string) => t.match(/\d+(?:[.,]\d+)*/g) ?? [];

/** O trabalho é por hora e progressivo: o Luis não vende uma versão fechada */
const POR_VERSAO = /\bmvps?\b|\b(primeira|1a) (versao|entrega)\b|\bversao (mais )?(basica|minima|inicial|simples|enxuta|essencial)\b/;
/** Confere um texto escrito pela IA */
export function textoSeguro(x: unknown, max: number, frases: string[]): x is string {
  if (typeof x !== "string" || !x.trim() || x.length > max || PROIBIDO.test(simples(x)) || FEITO_ANTES.test(simples(x))) return false;
  const pedido = frases.join(" ");
  const dela = new Set(numeros(pedido));
  if (numeros(x).some((n) => !NUMEROS_DO_SITE.has(n) && !dela.has(n))) return false;
  // As empresas aparecem só na lista do site, para a IA não atribuir um trabalho a elas
  return !inicio.empresas.some(({ nome }) => new RegExp(`\\b${simples(nome)}\\b`).test(simples(x)) && !simples(pedido).includes(simples(nome)));
}
const contratoDe = (c: string) => contratacoes[Number(c.slice(-1)) - 1];
const comoDe = (contrato: string): Resposta => {
  const c = contratoDe(contrato);
  return { titulo: c.nome, texto: `${c.texto} ${c.itens.slice(0, 2).join(". ")}. ${entregas.reuniao}` };
};

/** Junta a resposta da IA com a reserva, campo a campo. Aceita só o começo: as perguntas que ainda não vieram ficam com a reserva. Devolve null se pouco se aproveitar. */
export function conferir(x: unknown, frases: string[]): Proposta | null {
  if (!objeto(x) || !objeto(x.respostas) || !tipos.includes(x.tipo as Tipo)) return null;
  const p = propor({ frases }, { tipo: x.tipo as Tipo, comDesign: x.comDesign === true, porte: nomesDosPortes.find((n) => n === x.porte) })!;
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
    if (r === undefined) continue;
    // Título e texto andam juntos: se um não serve, os dois vêm da reserva
    if (objeto(r) && textoSeguro(r.titulo, 120, frases) && textoSeguro(r.texto, 620, frases) && !(q === "quanto" && /\bhoras?\b/i.test(r.texto)) && !((q === "oque" || q === "quanto") && POR_VERSAO.test(simples(`${r.titulo} ${r.texto}`)))) p.respostas[q] = { titulo: r.titulo.trim(), texto: r.texto.trim() };
    else trocados++;
  }
  if (trocados > 3) return null;

  const q = x.pergunta;
  const opcoes = objeto(q) && Array.isArray(q.opcoes) ? q.opcoes.filter((o): o is string => typeof o === "string" && o.length <= 70 && !PROIBIDO.test(simples(o))) : [];
  // Já respondida, ou conversa longa o bastante: melhor chamar para o WhatsApp
  const nova = objeto(q) && textoSeguro(q.texto, 160, frases) && frases.length < 4 && !frases.some((f) => f.startsWith(q.texto as string));
  p.pergunta = nova && opcoes.length >= 2 ? { texto: q.texto as string, opcoes: opcoes.slice(0, 4) } : null;
  return p;
}

const POR_ASSUNTO: [string, Tipo][] = [
  ["sociedade", "sociedade"],
  ["reforço para o time", "time"],
  ["uma ideia nova", "sistema"],
  ["aplicativo", "sistema"],
  ["clínica e saúde", "sistema"],
  ["loja e estoque", "sistema"],
  ["escola e cursos", "sistema"],
  ["pagamentos", "sistema"],
  ["gestão agrícola", "sistema"],
  ["esporte", "sistema"],
  ["integração de sistemas", "automacao"],
  ["inteligência artificial e automação", "automacao"],
  ["sistema que já existe", "sistema"],
  ["site", "site"],
  ["consultoria e mentoria", "consultoria"],
  ["marca e identidade", "marca"],
  ["design e experiência de uso", "design"],
  ["marketing e divulgação", "marketing"],
];
const SO_DESIGN: Tipo[] = ["design", "marca", "marketing"];

/** O que a IA já decidiu. Sem isso, as regras decidem pelo texto. */
interface Escolha {
  tipo: Tipo;
  comDesign: boolean;
  porte?: Porte;
}
/** Só estes tipos têm horas informadas pelo Luis */
const COM_PORTE: Tipo[] = ["site", "sistema", "plataforma", "automacao"];
/** O porte mais comum de cada tipo. Vale como mínimo, para o mesmo pedido não mudar de faixa. */
const porteComum = (tipo: Tipo, t: string): Porte => (tipo === "plataforma" ? "grande" : tipo === "site" || /crm simples|landing|institucional/.test(t) ? "basico" : "simples");
/** O menor porte que o texto da pessoa permite, para a IA não baixar o preço de um projeto grande */
const porteDoTexto = (t: string): Porte => {
  if (/multi[ -]?(tenant|agente|empresa)|\bfilia(l|is)\b|\bmatriz\b|(rede|plataforma) de clinicas|(varias|diversas) (clinicas|unidades)|orquestra/.test(t)) return "complexo";
  if (/\b(erps?|e-?commerces?|lojas?|sistemas?|plataformas?)( \w+)? grandes?\b|\bgrandes? (erps?|e-?commerces?)|integrac\w+ complexas?/.test(t)) return "grande";
  if (/e-?commerce|loja (virtual|online)|marketplace|\bats\b|\berps?\b|pagamento/.test(t)) return "simples";
  return "basico";
};
/** Escreve a apresentação com textos do site. Sem entender o pedido, devolve null. */
export function propor(pedido: Pedido, escolha?: Escolha): Proposta | null {
  const pagina = montar(pedido);
  if (!pagina && !escolha) return null;
  const assuntos = ler(pedido).temas.filter((t) => t.tipo === "assunto");
  const nomes = assuntos.map((t) => t.nome);
  const todos = simples(pedido.frases.join(" "));
  const tipo = escolha?.tipo ?? POR_ASSUNTO.find(([nome]) => nomes.includes(nome))?.[1] ?? "sistema";
  const comDesign = escolha?.comDesign || /design/.test(todos);

  const { servico, contrato } = planos[tipo];
  const s = buscar(servico)!;
  // Só entra como prova o que as regras ligam ao assunto. Sem um caso parecido, vale o que dizem do trabalho.
  const ligados = [...new Set(assuntos.flatMap((t) => t.ids))].filter((id) => /^(cas|spt|avl)/.test(id) && buscar(id)).sort((a, b) => Number(a.startsWith("avl")) - Number(b.startsWith("avl")));
  const casos = tipo === "time" ? ["emp-01"] : ligados.length ? ligados.slice(0, 2) : ["avl-03"];

  return {
    mode: "5w2h",
    locale: "pt-BR",
    tipo,
    comDesign,
    porte: COM_PORTE.includes(tipo) ? maior(maior(porteDoTexto(todos), porteComum(tipo, todos)), escolha?.porte ?? "basico") : null,
    intent: pagina?.intent ?? "o seu projeto",
    titulo: "Veja como posso resolver isso com você",
    abertura: "Separei o que faço, como trabalho e quanto custa, para você decidir com calma se faz sentido conversar.",
    respostas: {
      oque: { titulo: s.titulo, texto: s.corpo.split(". ")[0].replace(/\.$/, "") + "." },
      porque: { titulo: "Um parceiro, não só um sistema", texto: motivos[1].texto },
      quem: { titulo: "Você fala direto comigo", texto: sobre[0] },
      onde: SO_DESIGN.includes(tipo)
        ? { titulo: "Onde o seu público já está", texto: "No celular, no computador e nas redes sociais. A nossa conversa começa pelo WhatsApp." }
        : { titulo: "No celular, no computador ou na nuvem", texto: "Faço aplicativos para Android e iOS, sistemas web e plataformas em nuvem. A nossa conversa começa pelo WhatsApp." },
      quando: { titulo: "Uma versão de cada vez", texto: metodo },
      como: comoDe(contrato),
      quanto: { titulo: "Você escolhe o ritmo", texto: "O trabalho é por hora e progressivo: o projeto avança a cada reunião. O preço depende do tamanho do projeto, e o ritmo muda só o prazo." },
    },
    provas: { servico, casos, tecnologias: tipo === "time" ? ["tec-01", "tec-02"] : [], contrato },
    pergunta: null,
  };
}
