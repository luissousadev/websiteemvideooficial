// As jornadas por perfil. Cada uma nasce de algo que o site já oferece (campo `evidencia`).
// Os campos de documentação (evidencia, necessidades, indicador, prioridade) não aparecem na tela.
import { contratacoes, especialidades, etapas, reais, ritmos, servicos, servicosDeDesign } from "../content/site";
import { doGrupo, type Publico } from "./catalogo";
import type { Acao, Secao } from "./contrato";

export interface Persona {
  id: Publico;
  /** Endereço: /perfis/<slug> */
  slug: string;
  /** O objetivo, na voz de quem visita */
  rotulo: [string, string];
  publico: string;
  promessa: string;
  evidencia: string;
  necessidades: string[];
  duvidas: { pergunta: string; resposta: string }[];
  secoes: Secao[];
  cta: { action: Acao; label: string; titulo: [string, string]; mensagem: string };
  indicador: string;
  prioridade: 1 | 2 | 3;
}

const [terceirizacao, , socio] = contratacoes;
const designFlex = reais(ritmos[0].precos.Design);

export const personas: Persona[] = [
  {
    id: "ideia",
    slug: "tirar-ideia-do-papel",
    rotulo: ["Quero tirar uma ideia", "do papel"],
    publico: "Para quem empreende e quer transformar uma ideia em produto.",
    promessa: "Ajudo você a decidir o que construir primeiro e acompanho cada versão, do protótipo ao lançamento.",
    evidencia:
      "Serviço “Estratégia & Consultoria” (“Ajudo quem empreende a decidir o que construir”), MVPs, pitch decks, a forma de contratar “Sócio” e a avaliação do SPOT (“foi como ter um cofundador técnico”).",
    necessidades: ["Saber por onde começar", "Ver o produto antes de investir em tudo", "Ter alguém técnico de confiança por perto"],
    duvidas: [
      { pergunta: "E se eu ainda não souber o que construir?", resposta: servicos[0].resumo },
      {
        pergunta: "Dá para ver funcionando antes do produto final?",
        resposta: `Dá. Primeiro vem o ${etapas[0].nome}, com o visual das telas. Depois, o ${etapas[1].nome}: ${etapas[1].texto.toLowerCase()}`,
      },
      { pergunta: "Você pode entrar como sócio?", resposta: `Essa opção existe. ${socio.texto} ${socio.itens[3]}.` },
    ],
    secoes: [
      { component: "process_steps", contentIds: doGrupo("etp") },
      { component: "client_story", contentIds: ["spt-01"] },
      { component: "testimonials", contentIds: ["avl-01", "avl-02"] },
      { component: "service_cards", contentIds: ["svc-01", "svc-02", "svc-04"] },
      { component: "engagement_models", contentIds: ["con-02", "con-03"] },
      { component: "pricing", contentIds: doGrupo("rit") },
    ],
    cta: {
      action: "contact",
      label: "Contar a minha ideia",
      titulo: ["Me conte a sua ideia", "em poucas linhas"],
      mensagem: "Oi, Luis! Vim pelo seu site, pela página para tirar uma ideia do papel. Quero te contar a minha.",
    },
    indicador: "Conversas no WhatsApp que começam com a mensagem desta página",
    prioridade: 1,
  },
  {
    id: "negocio",
    slug: "organizar-meu-negocio",
    rotulo: ["Quero organizar", "o meu negócio"],
    publico: "Para quem cuida de uma empresa e precisa de um sistema ou de menos trabalho manual.",
    promessa: "Crio sistemas de gestão, conecto os que não conversam e automatizo o trabalho repetitivo.",
    evidencia:
      "Cinco projetos de gestão no portfólio (estoque, clínicas, escola, pagamentos e odontologia) e o serviço “Integrações e IA” (“Conecto sistemas que não conversam e automatizo o trabalho repetitivo”).",
    necessidades: ["Ver um caso parecido com o seu", "Aproveitar os sistemas que já usa", "Saber quanto custa antes de conversar"],
    duvidas: [
      {
        pergunta: "Você já fez algo para um negócio como o meu?",
        resposta: "Já criei sistemas para rede de lojas, clínicas, escola, clínica odontológica e intermediadora de pagamentos. Alguns estão logo abaixo.",
      },
      {
        pergunta: "Já uso outros sistemas. Dá para aproveitar?",
        resposta: `${servicos[2].resumo} Também integro APIs, ERP e CRM e modernizo sistemas legados.`,
      },
      {
        pergunta: "E depois que estiver no ar?",
        resposta: "Manutenção, suporte e evolução de sistemas também estão entre os meus serviços.",
      },
    ],
    secoes: [
      { component: "case_study", contentIds: ["cas-01", "cas-02", "cas-03", "cas-04"] },
      { component: "service_cards", contentIds: ["svc-02", "svc-03"] },
      { component: "testimonials", contentIds: ["avl-03", "avl-05"] },
      { component: "pricing", contentIds: doGrupo("rit") },
      { component: "process_steps", contentIds: doGrupo("etp") },
    ],
    cta: {
      action: "quote",
      label: "Pedir um orçamento",
      titulo: ["Me conte o que hoje", "toma o seu tempo"],
      mensagem: "Oi, Luis! Vim pelo seu site, pela página para organizar o meu negócio. Quero um orçamento.",
    },
    indicador: "Pedidos de orçamento no WhatsApp com a mensagem desta página",
    prioridade: 1,
  },
  {
    id: "time",
    slug: "reforcar-meu-time",
    rotulo: ["Preciso de reforço", "no meu time"],
    publico: "Para quem lidera tecnologia e precisa de experiência técnica com integração rápida.",
    promessa: "Atuo como extensão do seu time, com autonomia, e sigo as regras do seu ecossistema.",
    evidencia:
      "A forma de contratar “Terceirização” (“Para quem precisa de reforço técnico com integração rápida”), o item “CTO as a Service”, as tecnologias listadas e as 18 empresas que já contrataram o Luis.",
    necessidades: ["Conferir a experiência e as tecnologias", "Entender como funciona a contratação", "Não ganhar mais uma frente para gerir"],
    duvidas: [
      { pergunta: "Vou ter mais trabalho de gestão?", resposta: `${terceirizacao.itens.slice(0, 3).join(". ")}.` },
      {
        pergunta: "Com quais tecnologias você trabalha?",
        resposta: especialidades.map((e) => `${e.titulo}: ${e.tecnologias.join(", ")}`).join(". ") + ".",
      },
      {
        pergunta: "Você ajuda com um sistema que já existe?",
        resposta: "Sim. Faço refatoração e modernização de sistemas legados, e auditoria de performance e segurança.",
      },
    ],
    secoes: [
      { component: "companies", contentIds: ["emp-01"] },
      { component: "facts", contentIds: doGrupo("fat") },
      { component: "tech_stack", contentIds: doGrupo("tec") },
      { component: "engagement_models", contentIds: ["con-01", "con-02"] },
      { component: "case_study", contentIds: ["cas-04", "cas-06"] },
      { component: "service_cards", contentIds: ["svc-01", "svc-02", "svc-03"] },
      { component: "pricing", contentIds: doGrupo("rit") },
    ],
    cta: {
      action: "contact",
      label: "Falar sobre o meu time",
      titulo: ["Me conte onde o seu time", "precisa de reforço"],
      mensagem: "Oi, Luis! Vim pelo seu site, pela página de reforço técnico. Quero falar sobre o meu time.",
    },
    indicador: "Conversas no WhatsApp que começam com a mensagem desta página",
    prioridade: 2,
  },
  {
    id: "marca",
    slug: "cuidar-da-minha-marca",
    rotulo: ["Quero cuidar da marca", "e da divulgação"],
    publico: "Para quem precisa de design, identidade visual ou de mais gente conhecendo o produto.",
    promessa: "Cuido da experiência de uso, da identidade visual e da divulgação do seu produto.",
    evidencia:
      "Três dos seis grupos da página Serviços (UX/UI, Marca e Marketing) e o preço de Design separado em cada ritmo de entrega.",
    necessidades: ["Saber o que está incluído", "Contratar só a parte de design, se for o caso", "Ver o preço de design"],
    duvidas: [
      {
        pergunta: "Posso contratar só o design?",
        resposta: `Cada ritmo de entrega tem um preço só para design, a partir de ${designFlex} por semana.`,
      },
      { pergunta: "Você também cuida da divulgação?", resposta: `Sim: ${servicosDeDesign[2].itens.join(", ").toLowerCase().replace("meta ads e google ads", "Meta Ads e Google Ads")}.` },
      { pergunta: "Você faz apresentação para investidores?", resposta: "Faço pitch decks para startups e empreendedores." },
    ],
    secoes: [
      { component: "service_cards", contentIds: ["svc-04", "svc-05", "svc-06"] },
      { component: "case_study", contentIds: ["cas-08"] },
      { component: "pricing", contentIds: doGrupo("rit") },
      { component: "testimonials", contentIds: ["avl-01", "avl-03"] },
    ],
    cta: {
      action: "contact",
      label: "Falar sobre a minha marca",
      titulo: ["Me conte como a sua marca", "quer ser vista"],
      mensagem: "Oi, Luis! Vim pelo seu site, pela página de marca e divulgação. Quero falar sobre a minha marca.",
    },
    indicador: "Conversas no WhatsApp que começam com a mensagem desta página",
    prioridade: 3,
  },
];

export const nomeDe = (p: Persona) => p.rotulo.join(" ");
