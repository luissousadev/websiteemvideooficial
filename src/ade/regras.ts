// Montagem por regras: lê o pedido, reconhece os temas e escolhe o conteúdo do catálogo.
// NÃO é um modelo de IA. Serve para a experiência funcionar sem custo e continua como reserva quando houver um modelo.
import { buscar, catalogo, doGrupo, type Publico } from "./catalogo";
import { componentes, type Apresentacao, type Componente } from "./contrato";
import { nomeDe, personas } from "./personas";

export interface Pedido {
  /** O pedido inicial e, na ordem, cada ajuste feito depois */
  frases: string[];
}
type Nivel = "curto" | "medio" | "completo";
interface Tema {
  nome: string;
  re: RegExp;
  ids: string[];
  /** Assunto do projeto (o que a pessoa tem ou quer) ou informação pedida (preço, prazo, avaliações) */
  tipo: "assunto" | "informacao";
}

const assunto = (nome: string, re: RegExp, ...ids: string[]): Tema => ({ nome, re, ids, tipo: "assunto" });
const informacao = (nome: string, re: RegExp, ...ids: string[]): Tema => ({ nome, re, ids, tipo: "informacao" });

/** As expressões comparam com o texto sem acentos e em minúsculas */
export const temas: Tema[] = [
  assunto("uma ideia nova", /\bideias?\b|startup|\bmvp\b|do zero|do papel|empreend|fundador/, "svc-01", "svc-02", "spt-01", "con-02", "con-03", "avl-01"),
  assunto("aplicativo", /aplicativo|\bapps?\b|android|\bios\b|mobile/, "svc-02", "spt-01", "tec-03", "avl-02"),
  assunto("sistema web", /sistema|plataforma|\bsaas\b|software|\bweb\b|\bats\b|recrutamento/, "svc-02"),
  assunto("site", /\bsites?\b|landing|e-?commerce|loja virtual|pagina na internet/, "svc-02", "cas-08"),
  assunto("loja e estoque", /\blojas?\b|estoque|varejo|comercio|\bvendas?\b/, "cas-01", "svc-02"),
  assunto("clínica e saúde", /clinic|medic[oa]|saude|consultorio|odonto|dentista|hospital|pacient|prontuario/, "cas-02", "cas-05", "svc-02", "avl-05"),
  assunto("escola e cursos", /escol|aluno|professor|\bcursos?\b|educac|ensino/, "cas-03", "svc-02", "avl-04"),
  assunto("pagamentos", /pagament|\bpix\b|gateway|carteira digital|fintech/, "cas-04", "cas-06", "svc-02", "avl-06"),
  assunto("esporte", /esport|futebol|\btrader/, "cas-07", "svc-02"),
  assunto("gestão agrícola", /agricol|\bagro|fazenda|produtor rural/, "svc-02", "avl-03"),
  assunto("inteligência artificial e automação", /\bia\b|inteligencia artificial|chat ?bot|\bbots?\b|assistente virtual|automa[ct]|automatiz|\brpa\b|preditiv|trabalho (manual|repetitivo)/, "svc-03", "avl-06"),
  assunto("integração de sistemas", /integra[rcd]|integracoes|\bapis?\b|\berp\b|\bcrm\b|conectar|nao conv|copiando|copiar dados|planilha|digitar|trabalho manual/, "svc-03", "svc-02"),
  assunto("sistema que já existe", /legado|moderniz|refator|sistema (antigo|velho|lento)|manutencao|auditoria|seguranca/, "svc-02", "svc-01", "tec-02"),
  assunto("reforço para o time", /reforc|nao da conta das entregas|\btimes?\b(?! de vendas)|equipe (de ti\b|tecnica|de tecnologia|de desenv|de dev)|terceiriz|outsourcing|squad|\bcto\b|desenvolvedor(es)? para/, "con-01", "emp-01", "tec-01", "tec-02", "tec-03", "svc-01"),
  assunto("marca e identidade", /\bmarca\b|logotipo|\blogo\b|identidade visual|branding|brandbook|pitch/, "svc-05"),
  assunto("design e experiência de uso", /\bux\b|\bui\b|\bdesign|prototip|figma|dashboard/, "svc-04"),
  assunto("marketing e divulgação", /marketing|trafego|redes? sociai?s?|anuncio|campanha|divulg/, "svc-06"),
  assunto("sociedade", /\bsoci[oa]\b|sociedade|equity/, "con-03"),
  assunto("consultoria e mentoria", /consultoria|mentor|palestra|workshop|estrateg/, "svc-01", "sob-03"),

  informacao("preços", /\bprecos?\b|quanto (custa|fica|sai|cobra)|valor(es)?\b|orcamento|investimento|\bcusto/, ...doGrupo("rit")),
  informacao("formas de contratar", /contrat|comparar|\bopcoes\b/, ...doGrupo("con")),
  informacao("como funciona o projeto", /etapa|prazo|quanto tempo|como (voce )?(trabalha|funciona)|processo de trabalho|metodo|\bbeta\b/, ...doGrupo("etp")),
  informacao("projetos feitos", /projetos?\b(?! de| do| meu)|portfolio|\bcases?\b|exemplos|ja (fez|criou)/, ...doGrupo("cas")),
  informacao("avaliações", /avaliac|depoiment|confi[ae]|referencia|quem ja (trabalhou|contratou)|upwork|workana/, ...doGrupo("avl")),
  informacao("tecnologias", /tecnologia|\bstack\b|linguage(m|ns)|framework/, ...doGrupo("tec")),
  informacao("experiência", /experiencia(?! d[eo] us)|trajetoria|quem e (voce|o luis)|sobre (voce|o luis)|curriculo|historia|formacao/, "sob-01", "sob-03", ...doGrupo("fat"), "emp-01"),
  informacao("contato", /\bcontatos?\b|whats|telefone|linkedin|instagram|falar com/, ...doGrupo("ctt")),
  informacao("serviços", /\bservicos?\b|o que (voce|o luis) faz/, ...doGrupo("svc").slice(0, 3)),
];

const niveis: [Nivel, RegExp][] = [
  ["curto", /resumo|resumid|rapid[oa]|direto ao ponto|objetiv[oa]|sem enrolar|so o essencial/],
  ["completo", /detalh|complet[oa]|aprofund|tudo sobre/],
];
/** "sem preço", "não quero ver preços": o tema sai da página */
const NEGADO = /(?:\bsem|\bnao (?:quero|preciso|tenho|mostr\w*)|\bexceto)(?: (?!mas\b|e\b|so\b)[\w-]+){0,3} $/;
/** "tire os preços" vale só para informações: "tirar uma ideia do papel" é um pedido */
const TIRADO = /\btir(?:e|ar|a)(?: [\w-]+){0,2} $/;
const COMUNS = new Set("para como quem esta mais muito quero queria preciso precisa precisar tenho temos fazer ajuda sobre minha minhas meus voce esse essa isso pelo pela com uma uns que meu projeto projetos sistema empresa negocio trabalho pessoas ainda onde quando qual quais gostaria saber entender conhecer luis sousa tecnica tecnico rapida completa inclua".split(" "));

export const simples = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const palavras = (t: string) => simples(t).match(/[a-z#.]{4,}|c#/g) ?? [];

/** Busca textual: palavras raras do pedido ("Flutter", "palestras") apontam direto para o item que as cita */
const PROCURAVEIS = ["svc", "cas", "spt", "tec", "con", "avl"];
const indice = catalogo.filter((x) => buscar(x.id) && PROCURAVEIS.includes(x.id.slice(0, 3))).map((x) => ({ id: x.id, termos: new Set(palavras([x.titulo, x.corpo, ...x.tags].join(" "))) }));
function procurar(frase: string) {
  const achados: string[] = [];
  const termos: string[] = [];
  for (const p of new Set(palavras(frase))) {
    // Palavra comum, ou já coberta por um tema
    if (COMUNS.has(p) || temas.some((t) => t.re.test(p)) || niveis.some(([, re]) => re.test(p))) continue;
    const ids = indice.filter((x) => x.termos.has(p)).map((x) => x.id);
    if (ids.length < 1 || ids.length > 5) continue;
    termos.push(p);
    achados.push(...ids);
  }
  return { achados, termos };
}

interface Leitura {
  temas: Tema[];
  fora: Tema[];
  nivel: Nivel;
  achados: string[];
  termos: string[];
}
/** Lê o pedido e os ajustes na ordem: o que foi dito por último vale mais */
export function ler({ frases }: Pedido): Leitura {
  const dentro = new Map<Tema, number>();
  const fora = new Set<Tema>();
  const achados: string[] = [];
  const termos: string[] = [];
  let nivel: Nivel = "medio";
  frases.forEach((frase, n) => {
    const t = simples(frase);
    nivel = niveis.find(([, re]) => re.test(t))?.[0] ?? nivel;
    for (const tema of temas) {
      const m = tema.re.exec(t);
      if (!m) continue;
      const antes = `${t.slice(0, m.index).trimEnd()} `;
      if (NEGADO.test(antes) || (tema.tipo === "informacao" && TIRADO.test(antes))) {
        dentro.delete(tema);
        fora.add(tema);
      } else {
        fora.delete(tema);
        if (!dentro.has(tema)) dentro.set(tema, n * 1000 + m.index);
      }
    }
    const busca = procurar(frase);
    achados.push(...busca.achados);
    termos.push(...busca.termos);
  });
  const ordenados = [...dentro].sort((a, b) => a[1] - b[1]).map(([t]) => t);
  return { temas: ordenados, fora: [...fora], nivel, achados, termos };
}

const grupoDe = (id: string) => id.slice(0, 3);
const componenteDe = (id: string) =>
  (Object.keys(componentes) as Componente[]).find((c) => (componentes[c].grupos as readonly string[]).includes(grupoDe(id)))!;
/** Estes só fazem sentido inteiros */
const INTEIROS = ["process_steps", "pricing", "facts"] as Componente[];
const LIMITE: Record<Nivel, number> = { curto: 1, medio: 3, completo: 8 };
const ORDEM: Componente[] = [
  "service_cards",
  "case_study",
  "client_story",
  "engagement_models",
  "tech_stack",
  "about",
  "companies",
  "facts",
  "process_steps",
  "pricing",
  "testimonials",
  "contact_channels",
];

/** Monta a página. Sem nenhum tema reconhecido, devolve null: a tela pergunta em vez de chutar. */
export function montar(pedido: Pedido): Apresentacao | null {
  const l = ler(pedido);
  if (!l.temas.length && !l.achados.length) return null;

  const pontos = new Map<string, number>();
  const somar = (id: string, n: number) => pontos.set(id, (pontos.get(id) ?? 0) + n);
  const pedidos = new Set<Componente>();
  for (const t of l.temas) {
    t.ids.forEach((id, i) => somar(id, (t.tipo === "assunto" ? 10 : 4) - i * 0.5));
    if (t.tipo === "informacao") pedidos.add(componenteDe(t.ids[0]));
  }
  for (const id of l.achados) somar(id, 6);

  const assuntos = l.temas.filter((t) => t.tipo === "assunto");
  // Complementos: uma prova e o método, quando há um projeto em vista
  if (assuntos.some((t) => t.nome === "sistema web") && ![...pontos.keys()].some((id) => grupoDe(id) === "cas"))
    ["cas-01", "cas-02"].forEach((id) => somar(id, 2));
  if (assuntos.length && l.nivel !== "curto") {
    doGrupo("etp").forEach((id) => somar(id, 1));
    if (![...pontos.keys()].some((id) => grupoDe(id) === "avl")) ["avl-01", "avl-03"].forEach((id) => somar(id, 1));
  }
  if (assuntos.length && l.nivel === "completo") [...doGrupo("rit"), ...doGrupo("con")].forEach((id) => somar(id, 1));

  const tirar = new Set(l.fora.filter((t) => t.tipo === "informacao").map((t) => componenteDe(t.ids[0])));
  const porComponente = new Map<Componente, string[]>();
  for (const [id] of [...pontos].filter(([id]) => buscar(id)).sort((a, b) => b[1] - a[1])) {
    const c = componenteDe(id);
    if (!tirar.has(c)) porComponente.set(c, [...(porComponente.get(c) ?? []), id]);
  }

  // No resumo, entra o que foi pedido com todas as letras e o essencial do assunto
  const essenciais: Componente[] = ["service_cards", "case_study", "engagement_models"];
  const sections = [...porComponente]
    .filter(([c]) => l.nivel !== "curto" || pedidos.has(c) || (assuntos.length ? essenciais.includes(c) : true))
    .map(([component, ids]) => {
      if (INTEIROS.includes(component)) return { component, contentIds: doGrupo(componentes[component].grupos[0]) };
      const limite = component === "case_study" && l.nivel === "medio" ? 4 : component === "testimonials" && l.nivel === "medio" ? 2 : LIMITE[l.nivel];
      return { component, contentIds: ids.slice(0, limite) };
    });

  // Assunto primeiro, depois o que foi pedido, depois os complementos
  const lista = [...pedidos];
  const peso = (c: Componente) => {
    const doAssunto = assuntos.length > 0 && assuntos.some((t) => t.ids.some((id) => componenteDe(id) === c)) && c !== "testimonials";
    if (doAssunto && !pedidos.has(c)) return ORDEM.indexOf(c);
    return pedidos.has(c) ? 100 + lista.indexOf(c) : 200 + ORDEM.indexOf(c);
  };
  sections.sort((a, b) => peso(a.component) - peso(b.component));
  if (!sections.length) return null;

  const nomes = l.temas.length ? l.temas.slice(0, 5).map((t) => t.nome) : [...new Set(l.termos)].slice(0, 4);
  const querPreco = pedidos.has("pricing");
  return {
    mode: "generative",
    intent: nomes.join(" + "),
    locale: "pt-BR",
    sections: sections.slice(0, 8),
    cta: querPreco ? { action: "quote", label: "Pedir um orçamento" } : { action: "contact", label: "Chamar no WhatsApp" },
  };
}

/** Junta as jornadas de dois ou mais perfis, sem repetir conteúdo */
export function combinar(ids: Publico[]): Apresentacao | null {
  const escolhidas = personas.filter((p) => ids.includes(p.id));
  if (!escolhidas.length) return null;
  const mapa = new Map<Componente, string[]>();
  // Uma seção de cada perfil por vez, para nenhum ficar só no fim da página
  const maior = Math.max(...escolhidas.map((p) => p.secoes.length));
  for (let i = 0; i < maior; i++)
    for (const p of escolhidas) {
      const s = p.secoes[i];
      if (s) mapa.set(s.component, [...new Set([...(mapa.get(s.component) ?? []), ...s.contentIds])].slice(0, 8));
    }
  const ultimas: Componente[] = ["process_steps", "pricing"];
  const sections = [...mapa]
    .map(([component, contentIds]) => ({ component, contentIds: INTEIROS.includes(component) ? contentIds : contentIds.sort() }))
    .sort((a, b) => ultimas.indexOf(a.component) - ultimas.indexOf(b.component))
    .slice(0, 8);
  return {
    mode: "persona",
    intent: escolhidas.map(nomeDe).join(" + "),
    locale: "pt-BR",
    sections,
    cta: { action: "contact", label: "Chamar no WhatsApp" },
  };
}
