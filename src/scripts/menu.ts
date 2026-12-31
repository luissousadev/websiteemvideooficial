// Na página inicial, o item marcado no menu acompanha a seção que está na tela.
import { todos } from "./dom";

/** Seção da página inicial e o item do menu que ela acende */
const SECOES: Record<string, string> = {
  "#home": "/",
  "#servicos": "/servicos",
  "#etapas": "/como-trabalho",
  "#avaliacoes": "/#avaliacoes",
  "#projetos": "/#projetos",
  ".chamada": "/contatos",
};

export function iniciarMenu() {
  if (!document.querySelector("#home")) return;
  const itens = todos<HTMLAnchorElement>("#nav a");
  const secoes = Object.entries(SECOES).flatMap(([seletor, link]) => {
    const secao = document.querySelector(seletor);
    return secao ? [{ secao, link }] : [];
  });
  let marcado = "";
  let quadro = 0;

  const marcar = () => {
    quadro = 0;
    const { scrollHeight, clientHeight } = document.documentElement;
    const noFim = scrollY > 0 && scrollY + clientHeight >= scrollHeight - 4;
    const linha = clientHeight * 0.4;
    const atual = noFim ? secoes.at(-1) : (secoes.findLast(({ secao }) => secao.getBoundingClientRect().top <= linha) ?? secoes[0]);
    if (!atual || atual.link === marcado) return;
    marcado = atual.link;
    for (const a of itens) {
      const ativo = a.getAttribute("href") === marcado;
      a.classList.toggle("ativo", ativo);
      if (a.getAttribute("aria-current") === "page") continue;
      if (ativo) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  };
  const pedir = () => (quadro ||= requestAnimationFrame(marcar));
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  marcar();
}
