// Botão do chat e seu balão: um clique abre a conversa; segurar e arrastar (ou as setas do teclado) muda o lugar até a próxima carga.
import { arrumar, largar, manter, recolher } from "./dica";
import { $ } from "./dom";

const limitar = (n: number) => Math.min(1, Math.max(0, n));

export function iniciarBotao(abrir: () => void) {
  const botao = $("fab");
  const dica = $("dica");
  let lugar = { x: 0.5, y: 0.5 };
  let inicio: { id: number; peloBalao: boolean; px: number; py: number; dx: number; dy: number } | undefined;
  let arrastou = false;
  let segurar: number | undefined;

  const colocar = (x: number, y: number) => {
    lugar = { x: limitar(x), y: limitar(y) };
    botao.classList.add("movido");
    // Na raiz, para o balão da dica acompanhar o botão
    const raiz = document.documentElement.style;
    raiz.setProperty("--fx", String(lugar.x));
    raiz.setProperty("--fy", String(lugar.y));
    $("chat").classList.toggle("esq", lugar.x < 0.5);
    // Arrastado pelo balão, ele segue debaixo do dedo, sem trocar de lado no caminho
    if (!inicio?.peloBalao) arrumar();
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
    if (inicio?.peloBalao) largar();
    inicio = undefined;
    botao.classList.remove("solto");
  };
  const pegar = () => {
    arrastou = true;
    botao.classList.add("solto");
    if (!inicio?.peloBalao) recolher();
    else if (!botao.classList.contains("movido")) dica.classList.add("embaixo");
  };

  for (const alca of [botao, dica]) {
    const noFechar = (e: Event) => (e.target as Element).closest("#dica-x") !== null;
    alca.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      arrastou = false;
      if (noFechar(e)) return;
      const peloBalao = alca === dica;
      inicio = { id: e.pointerId, peloBalao, px: e.clientX, py: e.clientY, dx: e.clientX - botao.offsetLeft, dy: e.clientY - botao.offsetTop };
      alca.setPointerCapture(e.pointerId);
      if (peloBalao) manter();
      segurar = window.setTimeout(pegar, 350);
    });
    alca.addEventListener("pointermove", (e) => {
      if (e.pointerId !== inicio?.id) return;
      if (!arrastou) {
        if (Math.hypot(e.clientX - inicio.px, e.clientY - inicio.py) < 6) return;
        pegar();
      }
      irPara(e.clientX - inicio.dx, e.clientY - inicio.dy);
    });
    alca.addEventListener("pointerup", soltar);
    alca.addEventListener("pointercancel", soltar);
    alca.addEventListener("contextmenu", (e) => inicio && e.preventDefault());
    alca.addEventListener("click", (e) => {
      // Soltar depois de arrastar não abre o chat (detail 0 = Enter ou espaço)
      if (noFechar(e) || (arrastou && e.detail !== 0)) return;
      abrir();
    });
  }
  // No centro, o botão fica sobre links e textos: sem isto, o navegador arrastaria o link de baixo no lugar do botão
  for (const tipo of ["dragstart", "selectstart"]) document.addEventListener(tipo, (e) => inicio && e.preventDefault());
  botao.addEventListener("keydown", (e) => {
    const passo = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
    if (!passo) return;
    e.preventDefault();
    irPara(botao.offsetLeft + passo[0], botao.offsetTop + passo[1]);
  });

  // Nas páginas com campo de texto, o botão começa no canto para não cobrir o que a pessoa escreve
  const noCanto = document.body.classList.contains("chat-canto");
  if (noCanto) colocar(1, 1);

  // O lugar escolhido vale só até a próxima carga: toda página abre com o botão no centro da tela.
  // Ao voltar pelo histórico, o navegador pode devolver a página como estava; aqui ela também recomeça.
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    botao.classList.remove("movido");
    for (const nome of ["--fx", "--fy"]) document.documentElement.style.removeProperty(nome);
    $("chat").classList.remove("esq");
    arrumar();
    if (noCanto) colocar(1, 1);
  });
}
