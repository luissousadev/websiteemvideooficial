// Roteiro do assistente: o que ele responde e para onde cada opção leva.
import { contatos, contratacoes, etapas, reais, ritmos, semana, servicos } from "./site";

export interface Pedido {
  tipo?: string;
  prazo?: string;
}
export interface Opcao {
  texto: string;
  /** Nome de outra resposta */
  vai?: string;
  /** Página do site */
  link?: string;
  acao?: "whatsapp" | "copiar";
  /** Guarda a escolha no pedido de orçamento */
  guarda?: Pedido;
}
export interface Resposta {
  texto: string;
  detalhe?: string;
  lista?: string[];
  /** Mostra a mensagem de orçamento pronta */
  recado?: boolean;
  opcoes: Opcao[];
}

const orcamento: Opcao = { texto: "Quero um orçamento", vai: "tipo" };
const oQueFaz: Opcao = { texto: "O que ele faz?", vai: "servicos" };
const abrirContatos: Opcao = { texto: "Abrir contatos", link: "/contatos" };
const outra: Opcao = { texto: "Outra pergunta", vai: "inicio" };
const principais: Opcao[] = [
  { texto: "O que o Luis faz?", vai: "servicos" },
  { texto: "Qual a experiência dele?", vai: "experiencia" },
  { texto: "Como ele trabalha?", vai: "metodo" },
  { texto: "Ver projetos", vai: "projetos" },
  orcamento,
];

export const respostas: Record<string, Resposta> = {
  inicio: { texto: "Oi! Eu sou a versão IA do Luis Sousa. O que você quer saber?", opcoes: principais },
  servicos: {
    texto: "Ele trabalha em quatro frentes. Qual combina com você?",
    opcoes: servicos.map((s, i) => ({ texto: s.titulo, vai: `servico${i}` })),
  },
  ...Object.fromEntries(
    servicos.map((s, i) => [
      `servico${i}`,
      {
        texto: `Em ${s.titulo}, ele faz:`,
        lista: s.itens,
        opcoes: [
          { texto: "Quero isso", vai: "prazo", guarda: { tipo: s.titulo } },
          { texto: "Ver outra frente", vai: "servicos" },
        ],
      },
    ]),
  ),
  metodo: {
    texto: "O projeto evolui em versões, da ideia ao lançamento:",
    lista: etapas.map((e) => e.nome),
    opcoes: [{ texto: "Ver cada etapa", link: "/como-trabalho" }, { texto: "Formas de contratar", vai: "contratar" }, orcamento],
  },
  contratar: {
    texto: "Dá para contratar o Luis de três formas:",
    lista: contratacoes.map((c) => `${c.nome}: ${c.texto}`),
    opcoes: [{ texto: "Ver detalhes", link: "/como-trabalho#contratar" }, orcamento],
  },
  experiencia: {
    texto: "São mais de 22 anos em tecnologia e mais de 16 em desenvolvimento de sistemas.",
    detalhe: "Já passou por empresas como TOTVS, Capgemini e Reachr, e fundou a Undefined Technology.",
    opcoes: [
      { texto: "Ver avaliações", vai: "avaliacoes" },
      { texto: "Ver a trajetória", link: "/sobre" },
      oQueFaz,
    ],
  },
  avaliacoes: {
    texto: "São mais de 110 feedbacks na Workana e no Upwork.",
    detalhe: "As do Upwork são do SPOT, um app de aluguel de cadeiras de praia no Rio de Janeiro.",
    opcoes: [
      { texto: "Ler as avaliações", link: "/#avaliacoes" },
      { texto: "Ver projetos", vai: "projetos" },
      orcamento,
    ],
  },
  projetos: {
    texto: "Ele já criou sistemas para clínicas, escolas, lojas, pagamentos e estatísticas esportivas, além do app SPOT.",
    opcoes: [
      { texto: "Ver no site", link: "/#projetos" },
      { texto: "Quero um projeto assim", vai: "prazo", guarda: { tipo: "Soluções digitais" } },
    ],
  },
  preco: {
    texto: `O valor é por semana e depende do ritmo de entrega. ${semana.reuniao} ${semana.hora}`,
    lista: ritmos.map(
      (r) => `${r.nome}: design ${reais(r.precos.Design)}, desenvolvimento ${reais(r.precos.Desenvolvimento)}`,
    ),
    opcoes: [{ texto: "Comparar os ritmos", link: "/como-trabalho#ritmos" }, orcamento, oQueFaz],
  },
  tipo: {
    texto: "Vamos lá! Do que você precisa?",
    opcoes: [
      ...servicos.map((s) => ({ texto: s.titulo, vai: "prazo", guarda: { tipo: s.titulo } })),
      { texto: "Ainda não sei", vai: "prazo", guarda: { tipo: "Ainda não sei, quero ajuda para definir" } },
    ],
  },
  prazo: {
    texto: "E para quando?",
    opcoes: ["O quanto antes", "Nos próximos meses", "Estou só pesquisando"].map((p) => ({
      texto: p,
      vai: "recado",
      guarda: { prazo: p },
    })),
  },
  recado: {
    texto: "Pronto! Sua mensagem para o Luis:",
    recado: true,
    opcoes: [
      { texto: "Enviar pelo WhatsApp", acao: "whatsapp" },
      { texto: "Copiar mensagem", acao: "copiar" },
      outra,
    ],
  },
  contato: {
    texto: `O jeito mais direto é o WhatsApp: ${contatos.whatsappTexto}.`,
    detalhe: `Ele também está no Instagram, ${contatos.instagramTexto}, e no LinkedIn.`,
    opcoes: [abrirContatos, orcamento],
  },
  robo: {
    texto: "Sou um assistente de IA, não o Luis em pessoa. Para falar com ele, use os contatos.",
    opcoes: [abrirContatos, outra],
  },
  valeu: { texto: "Por nada! Se surgir outra dúvida, é só chamar.", opcoes: principais },
  naosei: {
    texto: "Isso eu não sei responder, e prefiro não chutar. Melhor perguntar direto ao Luis.",
    opcoes: [abrirContatos, oQueFaz, { texto: "Qual a experiência dele?", vai: "experiencia" }],
  },
};

export const montarRecado = (p: Pedido) =>
  `Oi, Luis! Vim pelo seu site. Preciso de: ${p.tipo ?? "quero conversar"}. ` +
  `Prazo: ${(p.prazo ?? "a combinar").toLowerCase()}. Podemos conversar?`;
