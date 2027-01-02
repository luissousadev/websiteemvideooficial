// Balão junto do botão do chat (embaixo no centro da tela, ao lado depois de arrastar): convida para a conversa e conta que dá para arrastar.
// Fica 5 segundos na tela, some por 5 e volta. Quem fecha no × não o vê mais surgir sozinho naquela visita.
// No computador, também aparece ao passar o mouse ou focar o botão.
import { $, calmo, telaLarga, todos } from "./dom";

const CHAVE = "balao-fechado";
const ESPERA = 2500;
/** Tamanho aproximado do balão */
const LARGURA = 135;
const ALTURA = 105;
const DURACAO = 5000;
const INTERVALO = 5000;
/** Abaixo desta largura o balão quase sempre fica sobre o conteúdo */
const temEspaco = () => innerWidth >= 1300;

let ciclo: number | undefined;
let parado = false;
let preso = false;
let rolou = 0;

function esconder() {
  $("dica").hidden = true;
  agendar(INTERVALO);
}
function esconderEm(ms: number) {
  clearTimeout(ciclo);
  if (preso) return;
  ciclo = window.setTimeout(esconder, ms);
}
function mostrar() {
  clearTimeout(ciclo);
  if ($("dica").hidden) arrumar();
  $("dica").hidden = false;
}

/** Põe o balão do lado de dentro da tela, conforme o lugar do botão */
export function arrumar() {
  const { classList } = $("dica");
  classList.remove("embaixo");
  classList.toggle("esq", $("chat").classList.contains("esq"));
}
/** A pessoa pegou o balão: ele fica na tela enquanto durar */
export function manter() {
  preso = true;
  clearTimeout(ciclo);
}
/** A pessoa soltou o balão: se ficou inteiro na tela, espera um pouco antes de sair */
export function largar() {
  preso = false;
  const { left, right, top, bottom } = $("dica").getBoundingClientRect();
  const { clientWidth, clientHeight } = document.documentElement;
  esconderEm(left < 0 || top < 0 || right > clientWidth || bottom > clientHeight ? 0 : 2500);
}

function podeSurgir() {
  const botao = $("fab");
  if (botao.hidden || document.hidden || document.body.classList.contains("menu")) return false;
  if (botao.classList.contains("solto") || document.querySelector("dialog[open]")) return false;
  // A pessoa está escrevendo: nada aparece por cima
  if (document.activeElement?.matches("textarea, input")) return false;
  // Sem espaço ao lado do conteúdo: só com a página parada
  if (!temEspaco() && performance.now() - rolou < 700) return false;
  // No centro da tela, lugar em que o botão começa, o balão abre embaixo dele e sempre cabe
  if (!botao.classList.contains("movido")) return true;
  const { left, right, top, bottom } = botao.getBoundingClientRect();
  const aEsquerda = !$("dica").classList.contains("esq");
  const x = aEsquerda ? left - 16 - LARGURA : right + 16;
  if (x < 0 || x + LARGURA > document.documentElement.clientWidth) return false;
  return !cobreTopo(x, x + LARGURA, (top + bottom) / 2);
}

/** O balão taparia o nome, a apresentação ou os botões do topo da página inicial? */
function cobreTopo(esquerda: number, direita: number, meio: number) {
  return todos(".hero h1, .hero p, .hero .btn").some((e) => {
    const trecho = document.createRange();
    trecho.selectNodeContents(e);
    const r = e.matches(".btn") ? e.getBoundingClientRect() : trecho.getBoundingClientRect();
    const dentro = Math.min(r.bottom, meio + ALTURA / 2) - Math.max(r.top, meio - ALTURA / 2);
    // A caixa do texto é mais alta que as letras: um leve encontro não conta
    return direita > r.left && esquerda < r.right && dentro > (e.matches("h1") ? 32 : 4);
  });
}

function agendar(ms: number) {
  clearTimeout(ciclo);
  if (parado) return;
  ciclo = window.setTimeout(() => {
    arrumar();
    if (!podeSurgir()) return agendar(1000);
    mostrar();
    esconderEm(DURACAO);
    // Com movimento reduzido, aparece uma vez só, sem ir e voltar
    if (calmo) parado = true;
  }, ms);
}

/** Tira o balão da frente: o chat abriu ou o botão está sendo arrastado */
export const recolher = esconder;

export function iniciarDica() {
  const botao = $("fab");
  const dica = $("dica");

  $("dica-x").addEventListener("click", () => {
    parado = true;
    try {
      sessionStorage.setItem(CHAVE, "1");
    } catch {
      // Sem armazenamento, o balão volta na próxima página
    }
    if (dica.contains(document.activeElement)) botao.focus({ preventScroll: true });
    esconder();
  });

  for (const e of [botao, dica]) {
    e.addEventListener("pointerenter", (p) => {
      if (p.pointerType !== "mouse" || p.buttons || (e === dica && dica.hidden)) return;
      if (e === dica || telaLarga()) mostrar();
    });
    e.addEventListener("pointerleave", (p) => {
      if (p.pointerType === "mouse" && !dica.hidden) esconderEm(400);
    });
    e.addEventListener("focusin", () => {
      if (e === dica || (telaLarga() && botao.matches(":focus-visible"))) mostrar();
    });
    e.addEventListener("focusout", () => {
      if (!dica.hidden) esconderEm(200);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || dica.hidden) return;
    if (dica.contains(document.activeElement)) botao.focus({ preventScroll: true });
    esconder();
  });
  let ultima = scrollY;
  addEventListener(
    "scroll",
    () => {
      rolou = performance.now();
      // Em telas estreitas, sai do caminho quando a pessoa rola a página
      if (dica.hidden) ultima = scrollY;
      else if (!temEspaco() && Math.abs(scrollY - ultima) > 80) esconder();
    },
    { passive: true },
  );

  try {
    parado = sessionStorage.getItem(CHAVE) === "1";
  } catch {
    // Segue mostrando
  }
  agendar(ESPERA);
}
