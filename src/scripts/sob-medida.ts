// Tela da página sob medida: recebe o problema, pede a apresentação em 5W2H e preenche os espaços já prontos no HTML.
// Nenhum texto vira HTML, e nada é guardado: recarregar a página apaga tudo.
import type { Publico } from "../ade/catalogo";
import type { Apresentacao } from "../ade/contrato";
import { estimar } from "../ade/orcamento";
import { compor, temModelo, type Resultado } from "../ade/orquestrar";
import { perguntas, type Pergunta, type Proposta } from "../ade/proposta";
import { combinar } from "../ade/regras";
import { linkWhatsapp } from "../content/site";
import { $, todos } from "./dom";
import { receber } from "./recado";

const COMO: Record<Resultado["origem"], string> = {
  regras: "Regras do próprio site reconheceram o assunto e juntaram textos que já estão nas páginas. Não houve uso de um modelo de IA.",
  modelo: "Uma IA escreveu esta apresentação para o seu problema, com base no conteúdo do site. Os projetos, as avaliações e os preços vêm do site, e o valor médio é calculado por ele.",
  reserva: "A IA não respondeu como deveria, então regras do próprio site montaram a apresentação com textos das páginas.",
};

const molde = (seletor: string) => {
  const t = document.querySelector<HTMLTemplateElement>(seletor);
  return t ? (document.importNode(t.content, true) as DocumentFragment) : undefined;
};
const conteudos = (ids: string[]) => ids.flatMap((id) => molde(`template[data-conteudo="${id}"]`) ?? []);

export function iniciarSobMedida() {
  const campo = $<HTMLTextAreaElement>("ade-texto");
  let frases: string[] = [];
  let vez = 0;
  const espera = $<HTMLDialogElement>("ade-espera");
  // Esc desiste do pedido e devolve a página como estava
  espera.addEventListener("cancel", () => {
    vez++;
    $("ade-status").textContent = "Pedido cancelado.";
  });

  const ver = (qual: "proposta" | "pagina" | "duvida" | "") => {
    for (const x of ["proposta", "pagina", "duvida"]) $(`ade-${x}`).hidden = qual !== x;
    $("ade-exemplos").hidden = qual === "proposta" || qual === "pagina";
    $("ade-detalhes").hidden = qual !== "proposta" && qual !== "pagina";
  };
  const focar = (e: HTMLElement, mostrar = e) => {
    e.focus({ preventScroll: true });
    mostrar.scrollIntoView({ block: "start" });
  };
  const explicar = (como: string, dados: unknown) => {
    $("ade-como").textContent = como;
    const contrato = document.getElementById("ade-contrato");
    if (contrato) contrato.textContent = JSON.stringify(dados, null, 2);
  };

  function apresentar(p: Proposta, { origem, faltam }: Resultado, primeira: boolean) {
    $("p-intencao").textContent = p.intent;
    $("p-titulo").textContent = p.titulo;
    $("p-abertura").textContent = p.abertura;
    const provas: Partial<Record<Pergunta, string[]>> = {
      oque: [p.provas.servico],
      porque: p.provas.casos,
      onde: p.provas.tecnologias,
      como: [p.provas.contrato],
    };
    for (const q of perguntas) {
      const secao = $(`r-${q}`);
      const falta = faltam.includes(q);
      secao.classList.toggle("falta", falta);
      if (falta) {
        secao.querySelector("[data-titulo]")!.textContent = "";
        secao.querySelector("[data-texto]")!.textContent = "";
      } else {
        secao.querySelector("[data-titulo]")!.textContent = p.respostas[q].titulo;
        secao.querySelector("[data-texto]")!.textContent = p.respostas[q].texto;
      }
      const ids = provas[q];
      if (ids) secao.querySelector("[data-prova]")!.replaceChildren(...conteudos(ids));
      if (q === "porque") {
        const rotulo = document.createElement("p");
        rotulo.className = "rotulo";
        rotulo.textContent = ids![0].startsWith("emp") ? "Empresas que já me contrataram" : ids![0].startsWith("avl") ? "O que dizem do meu trabalho" : "Já fiz algo nessa linha";
        secao.querySelector("[data-prova]")!.prepend(rotulo);
      }
      secao.classList.toggle("sozinha", ids?.length === 0);
    }
    const { rotulo, valor, conta, aviso } = estimar(p.porte);
    $("p-valor").textContent = valor;
    $("p-conta").textContent = conta;
    $("p-rotulo").textContent = rotulo;
    $("p-aviso").textContent = aviso;

    // A conversa já chega ao WhatsApp com o problema e a estimativa
    const link = linkWhatsapp(`Oi, Luis! Vi no seu site como você pode me ajudar com: ${p.intent}. ${rotulo}: ${valor}. Quero conversar.`);
    for (const a of todos<HTMLAnchorElement>("[data-zap], [data-zap-final] [data-final]")) a.href = link;

    $("p-pergunta").hidden = !p.pergunta;
    $("p-sem-pergunta").hidden = !!p.pergunta;
    if (p.pergunta) {
      const { texto, opcoes } = p.pergunta;
      $("p-pergunta-texto").textContent = texto;
      $("p-opcoes").replaceChildren(
        ...opcoes.map((o) => {
          const li = document.createElement("li");
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = o;
          b.addEventListener("click", () => ajustar(`${texto} ${o}`));
          li.append(b);
          return li;
        }),
      );
    }
    $("ade-voltar").hidden = frases.length < 2;
    explicar(COMO[origem], p);
    $("ade-status").textContent = faltam.length ? "O começo da apresentação está pronto. O resto está chegando." : "Apresentação pronta.";
    // O resto só preenche os espaços: quem já começou a ler não sai do lugar
    if (!primeira) return;
    for (const a of todos(".indice a")) a.removeAttribute("aria-current");
    document.querySelector(".indice ol")!.scrollTo({ left: 0 });
    ver("proposta");
    focar($("p-titulo"), document.querySelector<HTMLElement>(".capa")!);
  }

  function juntar(p: Apresentacao) {
    const partes = p.sections.flatMap((s) => {
      const secao = molde(`template[data-secao="${s.component}"]`);
      const grade = secao?.querySelector("[data-grade]");
      if (!secao || !grade) return [];
      grade.append(...conteudos(s.contentIds));
      return [secao];
    });
    $("ade-secoes").replaceChildren(...partes);
    $("ade-intencao").textContent = p.intent;
    document.querySelector<HTMLAnchorElement>("#ade-final [data-final]")!.href = linkWhatsapp(`Oi, Luis! Vi no seu site os perfis: ${p.intent}. Quero conversar.`);
    explicar("O site juntou as seções dos perfis que você marcou, sem repetir conteúdo.", p);
    ver("pagina");
    focar($("ade-intencao"), document.querySelector<HTMLElement>(".cabeca")!);
  }

  async function pedir(novas: string[]) {
    const minha = ++vez;
    $("ade-status").textContent = "Preparando a sua apresentação.";
    // Sem IA a resposta é imediata, e a tela de espera só piscaria
    if (temModelo && !espera.open) espera.showModal();
    let primeira = true;
    for await (const r of compor({ frases: novas })) {
      // Chegou um pedido mais novo, ou a pessoa desistiu, enquanto este esperava
      if (minha !== vez) return;
      if (primeira) {
        espera.close();
        frases = novas;
      }
      if (r.proposta) apresentar(r.proposta, r, primeira);
      else break;
      primeira = false;
    }
    if (!primeira) return;
    ver("duvida");
    $("ade-status").textContent = "Não entendi o problema. Escreva com outras palavras ou escolha uma das opções.";
    focar(document.querySelector<HTMLElement>("#ade-duvida h2")!);
  }
  const comecar = (texto: string) => {
    const t = texto.trim();
    if (!t) return;
    campo.value = t;
    void pedir([t]);
  };
  /** O relato fica sempre; dos ajustes, valem os últimos */
  const ajustar = (texto: string) => {
    const t = texto.trim().slice(0, 400);
    if (t) void pedir([frases[0], ...[...frases.slice(1), t].slice(-11)]);
  };

  $("ade-form").addEventListener("submit", (e) => {
    e.preventDefault();
    comecar(campo.value);
  });
  for (const b of todos("[data-frase]")) b.addEventListener("click", () => comecar(b.dataset.frase!));
  for (const b of todos("[data-ajuste]")) b.addEventListener("click", () => ajustar(b.dataset.ajuste!));
  $("ade-refinar").addEventListener("submit", (e) => {
    e.preventDefault();
    const ajuste = $<HTMLInputElement>("ade-ajuste");
    ajustar(ajuste.value);
    ajuste.value = "";
  });
  $("ade-voltar").addEventListener("click", () => void pedir(frases.slice(0, -1)));
  $("ade-reiniciar").addEventListener("click", () => {
    vez++;
    frases = [];
    campo.value = "";
    ver("");
    scrollTo({ top: 0 });
    campo.focus({ preventScroll: true });
  });

  // O índice acompanha a leitura
  const indice = new Map(todos<HTMLAnchorElement>(".indice a").map((a) => [a.hash.slice(1), a]));
  const olho = new IntersectionObserver(
    (vistos) => {
      for (const v of vistos)
        if (v.isIntersecting) {
          for (const a of indice.values()) a.removeAttribute("aria-current");
          const atual = indice.get(v.target.id)!;
          atual.setAttribute("aria-current", "true");
          const trilho = atual.closest("ol")!;
          trilho.scrollTo({ left: atual.offsetLeft - trilho.clientWidth / 2 + atual.offsetWidth / 2 });
        }
    },
    { rootMargin: "-45% 0px -50%" },
  );
  for (const s of todos("[data-resposta]")) olho.observe(s);

  if (temModelo)
    $("ade-aviso").textContent =
      "O seu texto vai para a Groq, o serviço que roda a IA que escreve a apresentação. Não escreva dados pessoais. Este site não guarda o texto.";

  const perfis = new URLSearchParams(location.search).getAll("perfil") as Publico[];
  const juntos = perfis.length ? combinar(perfis) : null;
  if (juntos) juntar(juntos);
  else comecar(receber());
}
