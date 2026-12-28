// TODO O CONTEÚDO DO SITE FICA AQUI.
//
// Itens com `rascunho: true` aparecem só no `npm run dev`. No site publicado eles somem,
// então nenhum texto de exemplo vai ao ar. Preencheu? Apague a linha `rascunho`.
import type { ImageMetadata } from "astro";
import unisales from "../assets/unisales.jpg";

interface Rascunho {
  rascunho?: boolean;
}
export const visiveis = <T extends Rascunho>(lista: T[]) => lista.filter((x) => import.meta.env.DEV || !x.rascunho);

export const site = {
  nome: "Luis Sousa",
  titulo: "Luis Sousa | Engenheiro de software",
  descricao:
    "Engenheiro de software com mais de 22 anos em tecnologia. Consultoria, aplicativos, sistemas web, integrações e IA.",
};

export const contatos = {
  whatsapp: "5511996727868",
  whatsappTexto: "(11) 99672-7868",
  instagram: "https://www.instagram.com/luissousa.dev",
  instagramTexto: "@luissousa.dev",
  linkedin: "https://www.linkedin.com/in/luis-sousa-dev/",
  linkedinTexto: "luis-sousa-dev",
};
export const linkWhatsapp = (mensagem = "") =>
  `https://wa.me/${contatos.whatsapp}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

export const inicio = {
  texto:
    "Sou Luis Sousa, engenheiro de software com duas décadas de experiência em tecnologia e desenvolvimento de software. Conhecido como o Mago do Código, ajudo empreendedores a traduzir ideias em soluções sólidas, escaláveis e humanas.",
};

export const servicos = [
  {
    area: "Empreendedorismo",
    titulo: "Estratégia & Consultoria",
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
    area: "Engenharia de Software",
    titulo: "Soluções digitais",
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
    itens: [
      "Assistentes virtuais e chatbots",
      "IA para análise preditiva",
      "Automação de processos de negócios",
      "Fine-tuning de modelos para solução",
    ],
  },
];

export const diferenciais = [
  {
    icone: "hand-pointer",
    texto:
      "Criamos soluções digitais únicas, sob medida, que traduzem a essência do seu negócio em sistemas vivos, sustentáveis e funcionais.",
  },
  {
    icone: "window-maximize",
    texto:
      "Desenvolvimento de plataformas web e aplicativos que unem estratégia e tecnologia. Da ideia inicial ao produto pronto, com visão de futuro.",
  },
  {
    icone: "code",
    texto:
      "Não resolvo apenas problemas técnicos. Entrego clareza, organização e inovação para que seu negócio cresça de forma estruturada e escalável.",
  },
];

export interface Projeto extends Rascunho {
  nome: string;
  tipo: string;
  /** O desafio, o que você construiu e o resultado */
  texto?: string;
  /** Com o link preenchido, aparece o botão "visitar projeto" */
  link?: string;
  imagem?: ImageMetadata;
  alt?: string;
}
export const projetos: Projeto[] = [
  {
    nome: "Projeto UniSales",
    tipo: "Website institucional",
    imagem: unisales,
    alt: "Notebook com o site da UniSales aberto",
  },
  {
    nome: "Projeto 2",
    tipo: "Tipo de projeto",
    texto: "Exemplo: conte aqui o desafio do cliente, o que você construiu e o resultado.",
    rascunho: true,
  },
];

export interface Depoimento extends Rascunho {
  nome: string;
  perfil: string;
  texto: string;
}
/** Sem nenhum depoimento publicado, a seção e o item do menu somem. */
export const depoimentos: Depoimento[] = [1, 2, 3].map(() => ({
  nome: "Nome do cliente",
  perfil: "Exemplo",
  texto: "Espaço para um depoimento real: o que o cliente precisava, o que você entregou e o que mudou.",
  rascunho: true,
}));

export const sobre = [
  "Sou engenheiro de software com mais de 22 anos de experiência em tecnologia e 16 dedicados ao desenvolvimento de sistemas.",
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
  ["Transformando caos digital em soluções com propósito.", "Eu sou Luis Sousa, engenheiro de software."],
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
  ["Um dos projetos: o site da UniSales."],
  ["E o seu projeto, qual é?"],
];

export const menu = [
  { nome: "Home", link: "/", icone: "house" },
  { nome: "Sobre", link: "/sobre", icone: "user" },
  { nome: "Serviços", link: "/#servicos", icone: "hand-pointer" },
  { nome: "Portfólio", link: "/#portfolio", icone: "table-cells-large" },
  ...(visiveis(depoimentos).length ? [{ nome: "Depoimentos", link: "/#depoimentos", icone: "comment" }] : []),
  { nome: "Contatos", link: "/contatos", icone: "phone" },
];
