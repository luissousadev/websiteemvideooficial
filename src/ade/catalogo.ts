// Catálogo da experiência adaptativa (ADE): cada pedaço de conteúdo do site, com um código.
// Os textos vêm todos de content/site.ts. Aqui não se escreve conteúdo novo, só se dá código, público e palavras de busca.
import {
  avaliacoes,
  casoSpot,
  contatos,
  contratacoes,
  especialidades,
  etapas,
  inicio,
  motivos,
  projetos,
  ritmos,
  servicos,
  servicosDeDesign,
  sobre,
} from "../content/site";

export type Publico = "ideia" | "negocio" | "time" | "marca";
export interface Item {
  id: string;
  titulo: string;
  corpo: string;
  tags: string[];
  publicos: Publico[];
  idioma: "pt-BR";
  /** Página do site de onde o conteúdo vem */
  fonte: string;
  revisao: string;
  visibilidade: "publico" | "privado";
  status: "publicado" | "rascunho";
}

/** Mude a data quando revisar os textos de content/site.ts */
const REVISAO = "2027-01-01";
const TODOS: Publico[] = ["ideia", "negocio", "time", "marca"];
export const codigo = (grupo: string, i: number) => `${grupo}-${String(i + 1).padStart(2, "0")}`;

type Dados = Pick<Item, "titulo" | "corpo"> & Partial<Pick<Item, "tags" | "status">>;
const grupo = (nome: string, fonte: string, lista: Dados[], publicos: Publico[][] = []): Item[] =>
  lista.map((x, i) => ({
    id: codigo(nome, i),
    tags: [],
    publicos: publicos[i] ?? TODOS,
    idioma: "pt-BR",
    fonte,
    revisao: REVISAO,
    visibilidade: "publico",
    status: "publicado",
    ...x,
  }));
const situacao = (x: { rascunho?: boolean }) => (x.rascunho ? "rascunho" : "publicado") as Item["status"];

/** svc-01 a 03: software. svc-04 a 06: design, marca e marketing */
export const listaDeServicos = [...servicos.slice(0, 3), ...servicosDeDesign];

export const catalogo: Item[] = [
  ...grupo(
    "svc",
    "/servicos",
    listaDeServicos.map((s) => ({ titulo: s.titulo, corpo: [s.resumo, ...s.itens].join(". ") })),
    [["ideia", "time"], ["ideia", "negocio"], ["negocio"], ["marca", "ideia"], ["marca"], ["marca"]],
  ),
  ...grupo(
    "cas",
    "/#projetos",
    projetos.map((p) => ({ titulo: p.nome, corpo: p.texto, tags: p.tecnologias ?? [], status: situacao(p) })),
    [["negocio"], ["negocio"], ["negocio"], ["negocio", "time"], ["negocio"], ["ideia", "time"], ["ideia"], ["marca"]],
  ),
  ...grupo(
    "avl",
    "/#avaliacoes",
    avaliacoes.map((a) => ({ titulo: `${a.autor}, ${a.origem}`, corpo: a.texto, tags: [a.plataforma], status: situacao(a) })),
    [["ideia"], ["ideia"], ["negocio"], ["negocio"], ["negocio"], ["negocio"]],
  ),
  ...grupo("spt", "/#avaliacoes", [{ titulo: "SPOT", corpo: casoSpot }], [["ideia"]]),
  ...grupo(
    "tec",
    "/servicos",
    especialidades.map((e) => ({ titulo: e.titulo, corpo: e.texto, tags: e.tecnologias })),
    [["time"], ["time"], ["time", "ideia"]],
  ),
  ...grupo("etp", "/como-trabalho", etapas.map((e) => ({ titulo: e.nome, corpo: e.texto }))),
  ...grupo("rit", "/como-trabalho#ritmos", ritmos.map((r) => ({ titulo: r.nome, corpo: [r.texto, ...r.itens].join(". ") }))),
  ...grupo(
    "con",
    "/como-trabalho#contratar",
    contratacoes.map((c) => ({ titulo: c.nome, corpo: [c.lema, c.texto, ...c.itens].join(". ") })),
    [["time"], ["ideia", "negocio"], ["ideia"]],
  ),
  ...grupo("fat", "/", inicio.fatos.map((f) => ({ titulo: `${f.valor} ${f.texto}`, corpo: "" }))),
  ...grupo("emp", "/", [{ titulo: "Empresas que já me contrataram", corpo: inicio.empresas.map((e) => e.nome).join(", ") }], [["time"]]),
  ...grupo("sob", "/sobre", [
    ...sobre.map((texto) => ({ titulo: "Sobre", corpo: texto })),
    ...motivos.map((m) => ({ titulo: m.titulo, corpo: m.texto })),
  ]),
  ...grupo("ctt", "/contatos", [
    { titulo: "WhatsApp", corpo: contatos.whatsappTexto },
    { titulo: "LinkedIn", corpo: contatos.linkedinTexto },
    { titulo: "Instagram", corpo: contatos.instagramTexto },
  ]),
];

const porId = new Map(catalogo.map((x) => [x.id, x]));
/** Só devolve o que é público e está publicado */
export function buscar(id: string): Item | undefined {
  const x = porId.get(id);
  return x?.visibilidade === "publico" && x.status === "publicado" ? x : undefined;
}
/** Todos os códigos publicados de um grupo, na ordem do site */
export const doGrupo = (nome: string) => catalogo.filter((x) => x.id.startsWith(`${nome}-`) && buscar(x.id)).map((x) => x.id);
