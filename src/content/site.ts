// TODO O CONTEÚDO DO SITE FICA AQUI.
//
// Itens com `rascunho: true` aparecem só no `npm run dev`. No site publicado eles somem,
// então nenhum texto de exemplo vai ao ar. Preencheu? Apague a linha `rascunho`.
import type { ImageMetadata } from "astro";
import aurora from "../assets/projeto-aurora.jpg";
import clinicas from "../assets/projeto-clinicas.jpg";
import escola from "../assets/projeto-escola.jpg";
import estoque from "../assets/projeto-estoque.jpg";
import pagamentos from "../assets/projeto-pagamentos.jpg";
import unisales from "../assets/unisales.jpg";

interface Rascunho {
  rascunho?: boolean;
}
export const visiveis = <T extends Rascunho>(lista: T[]) =>
  lista.filter((x) => import.meta.env.DEV || !x.rascunho);

export const site = {
  nome: "Luis Sousa",
  titulo: "Luis Sousa | Software Developer",
  descricao:
    "Software Developer com mais de 22 anos em tecnologia. Consultoria, aplicativos, sistemas web, integrações e IA.",
};

export const contatos = {
  whatsapp: "5511996727868",
  whatsappTexto: "(11) 99672-7868",
  instagram: "https://www.instagram.com/luissousa.dev",
  instagramTexto: "@luissousa.dev",
  linkedin: "https://www.linkedin.com/in/luis-sousa-dev/",
  linkedinTexto: "luis-sousa-dev",
  github: "https://github.com/luissousadev",
  upwork: "https://www.upwork.com/freelancers/~01cd650e550a80cf68",
};
export const linkWhatsapp = (mensagem = "") =>
  `https://wa.me/${contatos.whatsapp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

/** Primeira tela: quem é e o que faz, em uma leitura rápida */
export const inicio = {
  cargo: "Software Developer",
  texto:
    "Transformo ideias em aplicativos, sistemas web e soluções com inteligência artificial. Do primeiro rascunho ao produto no ar.",
  fatos: [
    { valor: "22+ anos", texto: "em tecnologia" },
    { valor: "16 anos", texto: "desenvolvendo sistemas" },
    { valor: "5 estrelas", texto: "nas 2 avaliações do Upwork" },
  ],
  empresas: ["TOTVS", "Capgemini", "Reachr", "Undefined Technology"],
};

export const servicos = [
  {
    area: "Empreendedorismo",
    titulo: "Estratégia & Consultoria",
    resumo: "Ajudo quem empreende a decidir o que construir, em que ordem e com qual tecnologia.",
    itens: [
      "Consultoria em transformação digital",
      "Mentoria para empreendedores",
      "Planejamento e arquitetura de sistemas",
      "Performance e segurança em software",
      "Workshops e palestras sobre inovação",
      "Palestra sobre IA e futuro do trabalho",
    ],
  },
  {
    area: "Desenvolvimento de Software",
    titulo: "Soluções digitais",
    resumo: "Construo o produto inteiro: aplicativo, sistema web, banco de dados e nuvem.",
    itens: [
      "Criação de aplicativos móveis",
      "Desenvolvimento de sistemas Web",
      "Integração de APIs e automação",
      "Prototipagem rápida de MVPs",
      "Manutenção e evolução de sistemas",
    ],
  },
  {
    area: "Automação e performance",
    titulo: "Integrações e IA",
    resumo: "Conecto sistemas que não conversam e automatizo o trabalho repetitivo.",
    itens: [
      "Assistentes virtuais e chatbots",
      "IA para análise preditiva",
      "Automação de processos de negócios",
      "Fine-tuning de modelos para solução",
    ],
  },
];

export interface Avaliacao extends Rascunho {
  texto: string;
  autor: string;
  origem: string;
}
/** Trechos traduzidos das avaliações públicas no Upwork. Mantenha fiel ao original. */
export const avaliacoes: Avaliacao[] = [
  {
    texto:
      "Trabalhar com o Luis foi como ter um cofundador técnico no time. (…) Ele é confiável, comunica com clareza e se importa em fazer as coisas direito.",
    autor: "Cliente do SPOT",
    origem: "App para iOS",
  },
  {
    texto:
      "Luis construiu o aplicativo SPOT inteiro do zero, com todas as integrações por trás dele. (…) O resultado é um produto no ar, com usuários reais.",
    autor: "Cliente do SPOT",
    origem: "App para Android",
  },
];
export const casoSpot =
  "O SPOT aluga cadeiras de praia por armários inteligentes no Rio de Janeiro. Fiz o aplicativo para Android e iOS, os pagamentos e a comunicação com os armários.";

export interface Projeto extends Rascunho {
  nome: string;
  texto: string;
  tecnologias?: string[];
  imagem: ImageMetadata;
  link?: string;
}
export const projetos: Projeto[] = [
  {
    nome: "Gestão de estoque e vendas",
    texto: "Controle de estoque e vendas para uma rede de lojas de celulares e acessórios.",
    tecnologias: ["Next.js", "C#", "PostgreSQL"],
    imagem: estoque,
  },
  {
    nome: "MedTrand",
    texto: "Agendamento online, financeiro, RH e estoque para redes de clínicas.",
    tecnologias: ["React", "C#", "SQL Server"],
    imagem: clinicas,
  },
  {
    nome: "Gestão escolar",
    texto: "Professores, alunos e responsáveis acompanham atividades e notas no mesmo lugar.",
    tecnologias: ["React", "C#", "PostgreSQL"],
    imagem: escola,
  },
  {
    nome: "Intermediadora de pagamentos",
    texto: "Gestão de transações para empresas que operam como gateway de pagamento.",
    tecnologias: ["React", "C#", "Azure"],
    imagem: pagamentos,
  },
  {
    nome: "IA Aurora",
    texto: "Agenda, prescrições e prontuários de clínicas odontológicas em um só painel.",
    tecnologias: ["React", "C#", "PostgreSQL"],
    imagem: aurora,
  },
  { nome: "UniSales", texto: "Website institucional.", imagem: unisales },
];

export const sobre = [
  "Sou Software Developer com mais de 22 anos de experiência em tecnologia e 16 dedicados ao desenvolvimento de sistemas.",
  "Minha trajetória começou ainda na adolescência, quando montei uma LAN house com meu pai e aprendi na prática que tecnologia vai muito além do código: é sobre visão, estratégia e impacto real.",
  "Hoje, atuo como consultor, mentor e desenvolvedor estratégico, alguém que conecta o mundo dos negócios ao plano digital. Traduzo ideias complexas em soluções claras, escaláveis e humanas, ajudando empreendedores e empresas a transformarem seus projetos em realidades vivas.",
  "Não sou apenas um programador. Sou o Mago do Código, um facilitador entre o caos e a solução, entre o invisível e o palpável. Minha missão é transformar dores digitais em resultados concretos, com sabedoria, autenticidade e propósito.",
];

export interface Marco extends Rascunho {
  titulo: string;
  texto: string;
}
const exemplo = (titulo: string): Marco => ({
  titulo,
  texto: "Exemplo: conte o ano, o que aconteceu e o que mudou.",
  rascunho: true,
});
/** Cada linha da linha do tempo junta um marco de cada lista, na ordem. */
export const linhaDoTempo: { empreendedorismo: Marco[]; carreira: Marco[] } = {
  empreendedorismo: [
    {
      titulo: "Undefined Technology",
      texto:
        "Com a necessidade de mentorar e montar times para operações, fundei a Undefined para servir como incubadora e aceleradora de talentos.",
    },
    exemplo("Marco de empreendedorismo"),
    exemplo("Marco de empreendedorismo"),
  ],
  carreira: [
    {
      titulo: "A Ciência da Computação",
      texto:
        "Na faculdade, descobri que software é mais do que código: é sobre transformar ideias em soluções reais, unindo lógica, estratégia e propósito.",
    },
    exemplo("Marco da carreira tec"),
    exemplo("Marco da carreira tec"),
  ],
};

/** Frases do "Assistir em vídeo", na ordem das cenas de components/Filme.astro */
export const falasDoVideo = [
  ["Transformando caos digital em soluções com propósito.", "Eu sou Luis Sousa, Software Developer."],
  [
    "São mais de 22 anos em tecnologia.",
    "Tudo começou em uma LAN house, com meu pai.",
    "Hoje sou consultor, mentor e desenvolvedor.",
  ],
  [
    "Consultoria para quem empreende.",
    "Aplicativos, sistemas web e MVPs.",
    "Chatbots, automação e inteligência artificial.",
  ],
  ["Já criei sistemas para clínicas, escolas e lojas."],
  ["E o seu projeto, qual é?"],
];

export const menu = [
  { nome: "Home", link: "/", icone: "house" },
  { nome: "O que faço", link: "/#servicos", icone: "code" },
  { nome: "Avaliações", link: "/#avaliacoes", icone: "comment" },
  { nome: "Projetos", link: "/#projetos", icone: "table-cells-large" },
  { nome: "Sobre", link: "/sobre", icone: "user" },
  { nome: "Contato", link: "/contatos", icone: "phone" },
];
