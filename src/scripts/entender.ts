// Entendimento SIMULADO por palavras-chave: recebe a frase e devolve o nome da resposta.
// Para ligar uma IA de verdade, troque por uma chamada a um endpoint no servidor
// (nunca coloque a chave da API no código do navegador).
const regras: [RegExp, string][] = [
  [/robo|humano|pessoa de verdade|voce e (uma )?(ia|real|o luis)/, "robo"],
  [/quanto custa|preco|valor|orcamento|cobra/, "preco"],
  [/contato|whats|telefone|email|e-mail|linkedin|instagram|falar com/, "contato"],
  [/como (ele |voce |o luis )?(trabalh|funciona)|metodo|etapa|processo de trabalho|\bbeta\b|\balpha\b/, "metodo"],
  [/contrat|terceiriz|outsourcing|socio|equity/, "contratar"],
  [/design|\bux\b|\bui\b|branding|\bmarca\b|logotipo|marketing|rede social|redes sociais|trafego/, "servico3"],
  [/chatbot|\bia\b|inteligencia|automac|preditiv/, "servico2"],
  [/avaliac|depoiment|review|confi|estrela|upwork|workana/, "avaliacoes"],
  [/totvs|capgemini|reachr|undefined|empresas/, "experiencia"],
  [/projeto|portfolio|case|trabalhos/, "projetos"],
  [/aplicativo|\bapp|sistema|site|mvp|\bapi/, "servico1"],
  [/mentor|consult|palestra|workshop|estrateg/, "servico0"],
  [/experien|anos|trajet|historia|quem e|sobre|carreira/, "experiencia"],
  [/servico|faz|trabalha|ajuda/, "servicos"],
  [/obrigad|valeu/, "valeu"],
  [/^(oi|ola|bom dia|boa tarde|boa noite|opa|e ai)\b/, "inicio"],
];

export function entender(frase: string): string {
  const t = frase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return regras.find(([r]) => r.test(t))?.[1] ?? "naosei";
}
