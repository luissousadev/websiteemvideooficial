// Botão do chat: um clique abre a conversa; segurar e arrastar (ou as setas do teclado) muda o lugar até a próxima carga.
import { recolher } from "./dica";
import { $ } from "./dom";

const limitar = (n: number) => Math.min(1, Math.max(0, n));

export function iniciarBotao(abrir: () => void) {
  const botao = $("fab");
  let lugar = { x: 0.5, y: 0.5 };
  let inicio: { id: number; px: number; py: number; dx: number; dy: number } | undefined;
  let arrastou = false;
  let segurar: number | undefined;

  const colocar = (x: number, y: number) => {
    lugar = { x: limitar(x), y: limitar(y) };
    botao.classList.add("movido");
    // Na raiz, para o balão da dica acompanhar o botão
    const raiz = document.documentElement.style;
    raiz.setProperty("--fx", String(lugar.x));
    raiz.setProperty("--fy", String(lugar.y));
    for (const id of ["chat", "dica"]) $(id).classList.toggle("esq", lugar.x < 0.5);
  };
  /** Recebe o canto do botão em pixels e guarda como fração da área livre */
  const irPara = (esquerda: number, topo: number) => {
    const c = getComputedStyle(botao);
    const lado = botao.offsetWidth;
    const margem = (nome: string) => parseFloat(c.getPropertyValue(nome));
    const esq = margem("--esq");
    const cima = margem("--cima");
    const { clientWidth: largura, clientHeight: altura } = document.documentElement;
    const direita = Math.max(12, innerWidth * 0.02);
    colocar(
      (esquerda - esq) / Math.max(1, largura - esq - direita - lado),
      (topo - cima) / Math.max(1, altura - cima - margem("--baixo") - lado),
    );
  };
  const soltar = () => {
    clearTimeout(segurar);
    inicio = undefined;
    botao.classList.remove("solto");
  };
  const pegar = () => {
    arrastou = true;
    botao.classList.add("solto");
    recolher();
  };

  botao.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    arrastou = false;
    inicio = { id: e.pointerId, px: e.clientX, py: e.clientY, dx: e.clientX - botao.offsetLeft, dy: e.clientY - botao.offsetTop };
    botao.setPointerCapture(e.pointerId);
    segurar = window.setTimeout(pegar, 350);
  });
  botao.addEventListener("pointermove", (e) => {
    if (e.pointerId !== inicio?.id) return;
    if (!arrastou) {
      if (Math.hypot(e.clientX - inicio.px, e.clientY - inicio.py) < 6) return;
      pegar();
    }
    irPara(e.clientX - inicio.dx, e.clientY - inicio.dy);
  });
  botao.addEventListener("pointerup", soltar);
  botao.addEventListener("pointercancel", soltar);
  botao.addEventListener("contextmenu", (e) => inicio && e.preventDefault());
  // No centro, o botão fica sobre links e textos: sem isto, o navegador arrastaria o link de baixo no lugar do botão
  for (const tipo of ["dragstart", "selectstart"]) document.addEventListener(tipo, (e) => inicio && e.preventDefault());
  botao.addEventListener("click", (e) => {
    // Soltar depois de arrastar não abre o chat (detail 0 = Enter ou espaço)
    if (arrastou && e.detail !== 0) return;
    abrir();
  });
  botao.addEventListener("keydown", (e) => {
    const passo = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
    if (!passo) return;
    e.preventDefault();
    irPara(botao.offsetLeft + passo[0], botao.offsetTop + passo[1]);
  });

  // O lugar escolhido vale só até a próxima carga: toda página abre com o botão no centro da tela.
  // Ao voltar pelo histórico, o navegador pode devolver a página como estava; aqui ela também recomeça.
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    botao.classList.remove("movido");
    for (const nome of ["--fx", "--fy"]) document.documentElement.style.removeProperty(nome);
    for (const id of ["chat", "dica"]) $(id).classList.remove("esq");
  });
}
