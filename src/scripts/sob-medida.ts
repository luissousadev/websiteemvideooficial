// Tela da página sob medida: recebe o pedido, chama a montagem e desenha com os moldes (<template>) já prontos no HTML.
// Nenhum texto do pedido vira HTML, e nada é guardado: recarregar a página apaga tudo.
import type { Publico } from "../ade/catalogo";
import type { Apresentacao } from "../ade/contrato";
import { compor, temModelo, type Resultado } from "../ade/orquestrar";
import { combinar } from "../ade/regras";
import { linkWhatsapp } from "../content/site";
import { $, todos } from "./dom";
import { receber } from "./recado";

const COMO: Record<Resultado["origem"] | "perfis", string> = {
  regras: "Regras do próprio site reconheceram os temas do seu pedido e escolheram o conteúdo ligado a eles. Não houve uso de um modelo de IA.",
  modelo: "Uma IA leu o seu pedido e escolheu quais partes do site mostrar. Ela não escreve os textos das seções.",
  reserva: "A IA não respondeu como deveria, então regras do próprio site escolheram o conteúdo.",
  perfis: "O site juntou as seções dos perfis que você marcou, sem repetir conteúdo.",
};

const molde = (seletor: string) => {
  const t = document.querySelector<HTMLTemplateElement>(seletor);
  return t ? (document.importNode(t.content, true) as DocumentFragment) : undefined;
};

export function iniciarSobMedida() {
  const campo = $<HTMLTextAreaElement>("ade-texto");
  let frases: string[] = [];
  let vez = 0;

  const ver = (qual: "pagina" | "duvida" | "") => {
    $("ade-pagina").hidden = qual !== "pagina";
    $("ade-duvida").hidden = qual !== "duvida";
    $("ade-exemplos").hidden = qual === "pagina";
  };
  const focar = (e: HTMLElement) => {
    e.focus({ preventScroll: true });
    e.scrollIntoView({ block: "start" });
  };

  function desenhar(p: Apresentacao, origem: keyof typeof COMO) {
    const partes = p.sections.flatMap((s) => {
      const secao = molde(`template[data-secao="${s.component}"]`);
      const grade = secao?.querySelector("[data-grade]");
      if (!secao || !grade) return [];
      for (const id of s.contentIds) grade.append(molde(`template[data-conteudo="${id}"]`) ?? "");
      return [secao];
    });
    $("ade-secoes").replaceChildren(...partes);

    const dePerfis = origem === "perfis";
    $("ade-modo").textContent = dePerfis ? "Perfis combinados" : "Entendi que você procura";
    $("ade-intencao").textContent = p.intent;
    $("ade-ajustes").hidden = dePerfis;
    $("ade-voltar").hidden = dePerfis || frases.length < 2;
    $("ade-como").textContent = COMO[origem];
    const final = document.querySelector<HTMLAnchorElement>("#ade-final [data-final]")!;
    final.querySelector("span")!.textContent = p.cta.label;
    const pedido = p.cta.action === "quote" ? "Quero um orçamento." : "Quero conversar.";
    final.href = linkWhatsapp(`Oi, Luis! Montei uma página sob medida no seu site (${p.intent}). ${pedido}`);
    const contrato = document.getElementById("ade-contrato");
    if (contrato) contrato.textContent = JSON.stringify(p, null, 2);

    ver("pagina");
    $("ade-status").textContent = `Página montada com ${partes.length} ${partes.length === 1 ? "seção" : "seções"}.`;
    $("ade-intencao").focus({ preventScroll: true });
    document.querySelector(".cabeca")!.scrollIntoView({ block: "start" });
  }

  async function pedir(novas: string[]) {
    const minha = ++vez;
    $("ade-status").textContent = "Montando a sua página.";
    document.body.classList.add("ade-montando");
    const { pagina, origem } = await compor({ frases: novas });
    // Chegou um pedido mais novo enquanto este esperava
    if (minha !== vez) return;
    document.body.classList.remove("ade-montando");
    frases = novas;
    if (pagina) return desenhar(pagina, origem);
    ver("duvida");
    $("ade-status").textContent = "Não encontrei conteúdo para esse pedido. Escolha uma das opções.";
    focar(document.querySelector<HTMLElement>("#ade-duvida h2")!);
  }
  const comecar = (texto: string) => {
    const t = texto.trim();
    if (!t) return;
    campo.value = t;
    void pedir([t]);
  };
  const ajustar = (texto: string) => texto.trim() && void pedir([...frases, texto.trim()]);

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
    document.body.classList.remove("ade-montando");
    frases = [];
    campo.value = "";
    ver("");
    $("ade-secoes").replaceChildren();
    history.replaceState(null, "", location.pathname);
    scrollTo({ top: 0 });
    campo.focus({ preventScroll: true });
  });

  if (temModelo)
    $("ade-aviso").textContent =
      "Versão de teste: o seu texto vai para a Groq, o serviço que roda a IA, e ela escolhe quais partes do site mostrar. Não escreva dados pessoais. Este site não guarda o texto.";

  const perfis = new URLSearchParams(location.search).getAll("perfil") as Publico[];
  const juntos = perfis.length ? combinar(perfis) : null;
  if (juntos) desenhar(juntos, "perfis");
  else comecar(receber());
}
