// Fundo da primeira tela: uma malha de sinais de código, iluminada por ondas lentas e pelo mouse.
import { calmo } from "./dom";

const SINAIS = "{}<>/;=()[]+*#&|01";
const PASSO = 30;

export function iniciarCampo() {
  const tela = document.querySelector<HTMLCanvasElement>("#campo");
  const c = tela?.getContext("2d");
  const area = tela?.parentElement;
  if (!tela || !c || !area) return;
  const botao = document.querySelector<HTMLButtonElement>("#pausa");

  let largura = 0;
  let altura = 0;
  let colunas = 0;
  let sinais: string[] = [];
  let mouse = { x: -9999, y: -9999 };
  let tempo = 8;
  let anterior = 0;
  let quadro = 0;
  let visivel = true;
  let pausado = calmo;

  const desenhar = () => {
    c.clearRect(0, 0, largura, altura);
    sinais.forEach((sinal, i) => {
      const x = (i % colunas) * PASSO + PASSO / 2;
      const y = Math.floor(i / colunas) * PASSO + PASSO / 2;
      const onda =
        Math.sin(x * 0.0052 + tempo * 0.42) + Math.sin(y * 0.0085 - tempo * 0.31) + Math.sin((x - y) * 0.0044 + tempo * 0.23);
      const perto = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 170);
      // O centro fica escuro, para o texto continuar fácil de ler
      const borda = Math.min(1, Math.hypot((x - largura / 2) / (largura * 0.46), (y - altura / 2) / (altura * 0.6)) ** 2);
      const luz = Math.max(0, onda / 3) ** 1.3 * (0.12 + borda * 0.88) * 1.15 + perto * 0.5 * (0.3 + borda * 0.7) + 0.07;
      // Azul claro da marca; perto do mouse, mais claro
      c.fillStyle = `rgba(${perto > 0.25 ? "159,232,245" : "61,187,211"},${Math.min(0.85, luz).toFixed(3)})`;
      c.fillText(sinal, x, y);
    });
  };

  const medir = () => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    largura = area.clientWidth;
    altura = area.clientHeight;
    tela.width = largura * escala;
    tela.height = altura * escala;
    c.setTransform(escala, 0, 0, escala, 0, 0);
    c.font = "14px ui-monospace, Menlo, Consolas, monospace";
    c.textAlign = "center";
    c.textBaseline = "middle";
    colunas = Math.ceil(largura / PASSO);
    const total = colunas * Math.ceil(altura / PASSO);
    sinais = Array.from({ length: total }, (_, i) => SINAIS[(i * 7919 + ((i * i) % 13)) % SINAIS.length]);
    desenhar();
  };

  const passo = (agora: number) => {
    quadro = requestAnimationFrame(passo);
    if (agora - anterior < 33) return;
    tempo += Math.min(agora - anterior, 100) / 1000;
    anterior = agora;
    desenhar();
  };
  const atualizar = () => {
    cancelAnimationFrame(quadro);
    if (visivel && !pausado) quadro = requestAnimationFrame(passo);
    botao?.setAttribute("aria-label", pausado ? "Animar o fundo" : "Pausar o fundo");
    botao?.classList.toggle("parado", pausado);
  };

  new ResizeObserver(medir).observe(area);
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    atualizar();
  }).observe(area);
  area.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = tela.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  area.addEventListener("pointerleave", () => (mouse = { x: -9999, y: -9999 }));
  botao?.addEventListener("click", () => {
    pausado = !pausado;
    atualizar();
  });
}
