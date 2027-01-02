// TODO O CONTEÚDO DO SITE FICA AQUI.
//
// Itens com `rascunho: true` aparecem só no `npm run dev`. No site publicado eles somem,
// então nenhum texto de exemplo vai ao ar. Preencheu? Apague a linha `rascunho`.
import type { ImageMetadata } from "astro";
import aurora from "../assets/projeto-aurora.jpg";
import bloxtrade from "../assets/projeto-bloxtrade.jpg";
import clinicas from "../assets/projeto-clinicas.jpg";
import escola from "../assets/projeto-escola.jpg";
import estoque from "../assets/projeto-estoque.jpg";
import pagamentos from "../assets/projeto-pagamentos.jpg";
import snyper from "../assets/projeto-snyper.jpg";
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
  workana: "https://www.workana.com/freelancer/6c856043ece86761661c8a75a1ccc951",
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
    { valor: "22+", texto: "anos em tecnologia" },
    { valor: "16+", texto: "anos desenvolvendo sistemas" },
    { valor: "135+", texto: "projetos entregues" },
    { valor: "110+", texto: "feedbacks na Workana e Upwork" },
  ],
  // `logo` é o nome do arquivo em src/assets/empresas (branco, fundo transparente, 2x o tamanho exibido).
  empresas: [
    { nome: "TOTVS", logo: "totvs" },
    { nome: "Capgemini", logo: "capgemini" },
    { nome: "Reachr", logo: "reachr" },
    { nome: "LINX", logo: "linx" },
    { nome: "Mercedes", logo: "mercedes" },
    { nome: "Crefisa", logo: "crefisa" },
    { nome: "GOL Linhas Aéreas", logo: "gol" },
    { nome: "CM Capital", logo: "cm-capital" },
    { nome: "Rede Globo", logo: "globo" },
    { nome: "Banco BTG", logo: "btg" },
    { nome: "Banco ABC", logo: "abc" },
    { nome: "Banco Mercantil", logo: "mercantil" },
    { nome: "Banco Fibra", logo: "fibra" },
    { nome: "Sírio-Libanês", logo: "sirio-libanes" },
    { nome: "WeVets", logo: "wevets" },
    { nome: "iFood", logo: "ifood" },
    { nome: "Prodesp", logo: "prodesp" },
    { nome: "Avansys Tecnologia", logo: "avansys" },
  ],
};

export interface Servico {
  titulo: string;
  resumo: string;
  itens: string[];
}
/** Os cartões da página inicial. As listas completas ficam na página Serviços. */
export const servicos: Servico[] = [
  {
    titulo: "Estratégia & Consultoria",
    resumo: "Ajudo quem empreende a decidir o que construir, em que ordem e com qual tecnologia.",
    itens: [
      "Consultoria em transformação digital",
      "Mentoria para empreendedores em tecnologia",
      "Planejamento e arquitetura de sistemas escaláveis",
      "Auditoria de performance e segurança",
      "Workshops e palestras sobre inovação, IA e futuro do trabalho",
      "Advisory técnico contínuo (CTO as a Service)",
    ],
  },
  {
    titulo: "Soluções digitais",
    resumo: "Construo o produto inteiro: aplicativo, sistema web, banco de dados e nuvem.",
    itens: [
      "Aplicativos para Android, iOS e multiplataforma",
      "Sistemas web, plataformas em nuvem e SaaS",
      "Landing pages e e-commerce",
      "Integração de APIs, ERP e CRM",
      "Prototipagem rápida de MVPs",
      "Manutenção, suporte e evolução de sistemas",
      "Refatoração e modernização de sistemas legados",
    ],
  },
  {
    titulo: "Integrações e IA",
    resumo: "Conecto sistemas que não conversam e automatizo o trabalho repetitivo.",
    itens: [
      "Chatbots e assistentes virtuais",
      "Modelos de IA para análise preditiva e recomendação",
      "Automação de processos de negócios (RPA)",
      "Fine-tuning de modelos e monitoramento com IA",
      "Prototipagem rápida de soluções com IA",
      "Orquestração de agentes inteligentes",
    ],
  },
  {
    titulo: "Design, marca e marketing",
    resumo: "Cuido também da experiência de uso, da identidade visual e da divulgação do produto.",
    itens: ["UX/UI e protótipos", "Dashboards", "Identidade visual", "Pitch decks", "Redes sociais", "Tráfego pago"],
  },
];

/** O quarto serviço, aberto em três na página Serviços */
export const servicosDeDesign: Servico[] = [
  {
    titulo: "UX/UI e experiências digitais",
    resumo: "Telas claras e fáceis de usar, no celular e no computador.",
    itens: [
      "Interfaces intuitivas e responsivas",
      "Fluxogramas e protótipos interativos",
      "Dashboards e visualização de dados",
      "Consultoria de experiência do usuário (UX/UI Review e Research)",
      "Identidade visual digital para softwares",
    ],
  },
  {
    titulo: "Marca e identidade",
    resumo: "A cara e a história do seu negócio.",
    itens: [
      "Identidade visual e brandbook",
      "Logotipos e elementos gráficos",
      "Materiais para redes sociais e apresentações",
      "Storytelling e manifesto de marca, com arquétipos",
      "Pitch decks para startups e empreendedores",
    ],
  },
  {
    titulo: "Marketing e redes sociais",
    resumo: "Para o produto chegar em quem precisa dele.",
    itens: [
      "Gestão estratégica de redes sociais",
      "Criação de conteúdo",
      "Planejamento de campanhas digitais",
      "Tráfego pago (Meta Ads e Google Ads)",
      "Anúncios para lançamentos de produtos e serviços",
    ],
  },
];

export const especialidades = [
  {
    titulo: "Front-end",
    texto: "Interfaces dinâmicas e responsivas, para experiências envolventes.",
    tecnologias: ["React", "Angular", "Next.js"],
  },
  {
    titulo: "Back-end",
    texto: "Sistemas robustos e escaláveis, que sustentam aplicações modernas.",
    tecnologias: ["C#", "Node.js", "Python"],
  },
  {
    titulo: "Mobile",
    texto: "Aplicativos otimizados para desempenho e facilidade de uso.",
    tecnologias: ["Flutter", "Ionic", "Kotlin"],
  },
];

/** Página Como trabalho */
export const metodo =
  "Com escuta, técnica e visão, transformo caos em sistemas concisos. Você acompanha cada versão, da ideia ao lançamento.";
export const etapas = [
  { nome: "Protótipo", texto: "Só o visual: design e simulação das telas, ainda sem funcionar de verdade." },
  { nome: "Funcional simulado", texto: "Já funciona, com dados fictícios, para validar o fluxo e testar a experiência de uso." },
  { nome: "Alpha", texto: "Produto funcional, feito para testes internos e a primeira homologação." },
  { nome: "Beta fechada", texto: "Refinamentos e ajustes depois da validação interna e da primeira homologação com você." },
  { nome: "Beta aberta", texto: "Versão para degustação, com o primeiro grupo de usuários reais." },
  { nome: "Versão 1.0", texto: "Testada, refinada e validada por você. Pronta para um possível lançamento." },
];
/** O valor da hora é sempre o mesmo. O ritmo muda as reuniões de 1 hora por dia. */
export const valorHora = 300;
export const ritmos = [
  {
    nome: "Entrega Flex",
    lema: "O caminho da brasa",
    reunioes: 1,
    texto: "Para quem prefere evoluir com calma.",
    itens: ["Cada entrega é um passo consciente, sem pressa", "O investimento acompanha o ritmo: leve e constante"],
  },
  {
    nome: "Entrega Smart",
    lema: "O caminho da forja",
    reunioes: 2,
    texto: "Para quem busca progresso consistente, com estratégia.",
    itens: ["Fluxo equilibrado entre disciplina e fluidez", "Dedicação moderada, com prioridades no ponto certo"],
  },
  {
    nome: "Entrega Ninja",
    lema: "O caminho da lâmina viva",
    reunioes: 3,
    texto: "Para quem já decidiu realizar.",
    itens: ["Dedicação plena e foco absoluto", "Energia direcionada com precisão, nada disperso"],
  },
];
export const reais = (valor: number) => `R$ ${valor.toLocaleString("pt-BR")}`;
export const reunioesPorDia = (n: number) => `${n} ${n === 1 ? "reunião" : "reuniões"} por dia`;
export const entregas = {
  valor: `O valor é sempre o mesmo: ${reais(valorHora)} por hora. O que muda é quantas reuniões de 1 hora temos por dia, de segunda a sexta.`,
  reuniao: "Em cada reunião eu faço live code: desenvolvo ao vivo, e você acompanha.",
};
export const contratacoes = [
  {
    nome: "Terceirização",
    lema: "Outsourcing",
    texto: "Para quem precisa de reforço técnico com integração rápida.",
    itens: [
      "Atuo como extensão do seu time, com autonomia",
      "Volume de trabalho definido e entrega contínua",
      "Sem complexidade de gestão nem vínculos longos",
      "Entro no seu ecossistema e sigo as suas regras",
    ],
  },
  {
    nome: "Fábrica de realizações",
    lema: "Projeto completo",
    texto: "Para quem quer ir além de tarefas e transformar ideia em produto.",
    itens: [
      "Estratégia, arquitetura, entrega e evolução",
      "Cada ciclo gera algo concreto e funcional",
      "Planejamento, rituais, roadmap e métricas claras",
      "Para quem quer crescimento constante, com método",
    ],
  },
  {
    nome: "Sócio",
    lema: "Equity / skin in the game",
    texto: "Para ideias com propósito, visão e potencial real.",
    itens: [
      "Entro com código, presença e estratégia",
      "Risco, responsabilidade e conquistas compartilhados",
      "Para quem quer construir algo grande",
      "Só acontece com alinhamento de propósito e confiança mútua",
    ],
  },
];

export interface Avaliacao extends Rascunho {
  texto: string;
  autor: string;
  origem: string;
  plataforma: "Upwork" | "Workana";
}
/** As do Upwork são trechos traduzidos; as da Workana são o texto original. Mantenha fiel. */
export const avaliacoes: Avaliacao[] = [
  {
    texto:
      "Trabalhar com o Luis foi como ter um cofundador técnico no time. (…) Ele é confiável, comunica com clareza e se importa em fazer as coisas direito.",
    autor: "Cliente do SPOT",
    origem: "App para iOS",
    plataforma: "Upwork",
  },
  {
    texto:
      "Luis construiu o aplicativo SPOT inteiro do zero, com todas as integrações por trás dele. (…) O resultado é um produto no ar, com usuários reais.",
    autor: "Cliente do SPOT",
    origem: "App para Android",
    plataforma: "Upwork",
  },
  {
    texto:
      "O Luis e sua equipe foram excelentes e atenciosos. (…) Sua atenção aos detalhes e disposição para ajudar foram fundamentais para o sucesso do projeto. Recomendo fortemente!",
    autor: "Cliente",
    origem: "Aplicação de gestão agrícola",
    plataforma: "Workana",
  },
  {
    texto:
      "Primeira etapa da plataforma desenvolvida com sucesso, no prazo estabelecido. As considerações de revisão foram atendidas e entregues rapidamente.",
    autor: "Cliente",
    origem: "Plataforma de cursos online",
    plataforma: "Workana",
  },
  {
    texto:
      "A entrega foi bem rápida. O aplicativo de diagnóstico médico tem nível de dificuldade alta e não tiveram dificuldade para resolver.",
    autor: "Cliente",
    origem: "Aplicativo de diagnóstico médico",
    plataforma: "Workana",
  },
  {
    texto: "Excelente trabalho! Sua habilidade técnica e colaboração foram fundamentais. Estou ansioso para mais projetos juntos.",
    autor: "Cliente",
    origem: "Bot de pagamento no Telegram",
    plataforma: "Workana",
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
    tecnologias: ["React", "C#", "SQL Server", "Azure"],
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
    tecnologias: ["React", "C#", ".NET", "PostgreSQL"],
    imagem: aurora,
  },
  {
    nome: "Bloxtrade",
    texto: "Pagamentos e gestão de carteiras digitais, com histórico de transações e comprovantes.",
    tecnologias: ["Next.js", "C#", ".NET", "PostgreSQL", "Azure"],
    imagem: bloxtrade,
  },
  {
    nome: "Snyper Stats",
    texto: "Estatísticas de futebol para trader esportivo: partidas, times e jogadores.",
    tecnologias: ["React", "C#", "PostgreSQL", "Azure"],
    imagem: snyper,
  },
  { nome: "UniSales", texto: "Website institucional.", imagem: unisales },
];

export const sobre = [
  "Sou Software Developer, bacharel em Ciência da Computação, com mais de 22 anos em tecnologia e mais de 16 dedicados ao desenvolvimento de sistemas.",
  "Minha trajetória começou ainda na adolescência, quando montei uma LAN house com meu pai e aprendi na prática que tecnologia vai muito além do código: é sobre visão, estratégia e impacto real.",
  "Hoje, atuo como consultor, mentor e desenvolvedor estratégico, alguém que conecta o mundo dos negócios ao plano digital. Traduzo ideias complexas em soluções claras, escaláveis e humanas, ajudando empreendedores e empresas a transformarem seus projetos em realidades vivas.",
  "Não sou apenas um programador. Sou o Mago do Código, um facilitador entre o caos e a solução, entre o invisível e o palpável. Minha missão é transformar dores digitais em resultados concretos, com sabedoria, autenticidade e propósito.",
];

export const motivos = [
  {
    titulo: "Por que faço",
    texto: "Por paixão, construo pontes entre ideias e execução, com um dedo no código e outro na intuição.",
  },
  {
    titulo: "Como faço",
    texto: "Com escuta, técnica e visão, vou além do briefing e traduzo o invisível em um caminho preciso.",
  },
  {
    titulo: "Para quem faço",
    texto: "Para quem busca mais que um sistema em produção: um parceiro de visão e ação, que simplifica a confusão.",
  },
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
  { nome: "Serviços", link: "/servicos", icone: "code" },
  { nome: "Como trabalho", link: "/como-trabalho", icone: "circle-check" },
  { nome: "Avaliações", link: "/#avaliacoes", icone: "comment" },
  { nome: "Projetos", link: "/#projetos", icone: "table-cells-large" },
  { nome: "Sobre", link: "/sobre", icone: "user" },
  { nome: "Contato", link: "/contatos", icone: "phone" },
];
