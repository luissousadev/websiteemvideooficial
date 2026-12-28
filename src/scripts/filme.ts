// "Assistir em vídeo" e "Ler em texto".
import iconePausa from "../icons/pause.svg?raw";
import iconePlay from "../icons/play.svg?raw";
import { falasDoVideo } from "../content/site";
import { $, criar, dialogo, todos } from "./dom";

const DUR = 4000; // milissegundos por frase
const falas = falasDoVideo.flatMap((f, cena) => f.map((texto) => ({ cena, texto })));
const relogio = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

let atual = 0;
let tempo = 0;
let tocando = false;
let cenaAtual = -1;
let anterior = 0;
let narrar = false;
let voz: SpeechSynthesisVoice | undefined;

const calar = () => voz && speechSynthesis.cancel();
function falar() {
  calar();
  if (!narrar || !tocando || !voz) return;
  const u = new SpeechSynthesisUtterance(falas[atual].texto);
  u.voice = voz;
  u.lang = voz.lang;
  speechSynthesis.speak(u);
}

function progresso() {
  const pos = atual + Math.min(1, tempo / DUR);
  let inicio = 0;
  todos("#sg b").forEach((b, i) => {
    const n = falasDoVideo[i].length;
    b.style.width = `${Math.max(0, Math.min(1, (pos - inicio) / n)) * 100}%`;
    inicio += n;
  });
  $("tm").textContent = `${relogio((pos * DUR) / 1000)} / ${relogio((falas.length * DUR) / 1000)}`;
}

function pintar() {
  $("film").classList.toggle("off", !tocando);
  $("fp").innerHTML = tocando ? iconePausa : iconePlay;
  $("fp").setAttribute("aria-label", tocando ? "Pausar" : "Reproduzir");
}

function irPara(i: number) {
  const fim = i >= falas.length;
  atual = fim ? falas.length - 1 : i;
  tempo = fim ? DUR : 0;
  if (fim) {
    tocando = false;
    calar();
  }
  const { cena, texto } = falas[atual];
  if (cena !== cenaAtual) {
    cenaAtual = cena;
    const modelo = document.querySelectorAll<HTMLTemplateElement>("template[data-cena]")[cena];
    $("fs").replaceChildren(modelo.content.cloneNode(true));
  }
  $("fy").replaceChildren(
    ...(fim ? "Vamos conversar?" : texto).split(" ").flatMap((p, j) => {
      const s = criar("span", "", p);
      s.style.animationDelay = `${j * 70}ms`;
      return j ? [" ", s] : [s];
    }),
  );
  $("fe2").hidden = !fim;
  pintar();
  progresso();
  if (!fim) falar();
}

function assistir(i = 0) {
  dialogo("texto").close();
  tocando = true;
  if (!dialogo("film").open) {
    cenaAtual = -1;
    dialogo("film").showModal();
    requestAnimationFrame(quadro);
  }
  irPara(i);
  $("fp").focus();
}

function quadro(agora: number) {
  if (!dialogo("film").open) return;
  const passou = Math.min(100, agora - anterior);
  anterior = agora;
  if (tocando) {
    tempo += passou;
    // Espera a narração terminar, por no máximo 4 segundos
    const falando = narrar && speechSynthesis.speaking && tempo < DUR + 4000;
    if (tempo >= DUR && !falando) irPara(atual + 1);
    else progresso();
  }
  requestAnimationFrame(quadro);
}

export function iniciarFilme(conversar: () => void) {
  for (const b of todos("[data-filme]")) b.addEventListener("click", () => assistir());
  for (const b of todos("[data-texto]"))
    b.addEventListener("click", () => {
      dialogo("film").close();
      dialogo("texto").showModal();
      $("texto").scrollTop = 0;
    });
  $("tx").addEventListener("click", () => dialogo("texto").close());
  $("fx").addEventListener("click", () => dialogo("film").close());
  $("fq").addEventListener("click", () => {
    dialogo("film").close();
    conversar();
  });
  $("fp").addEventListener("click", () => {
    if (!$("fe2").hidden) return assistir();
    tocando = !tocando;
    pintar();
    if (tocando) falar();
    else calar();
  });
  $("sg").addEventListener("click", (e) => {
    const b = (e.target as Element).closest("button");
    if (b) assistir(falas.findIndex((f) => f.cena === Number(b.dataset.c)));
  });
  $("film").addEventListener("close", () => {
    tocando = false;
    calar();
  });

  // Narração: só aparece se o navegador tiver uma voz em português
  if (!("speechSynthesis" in window)) return;
  const procurar = () => {
    const v = speechSynthesis.getVoices();
    voz = v.find((x) => /^pt[-_]BR/i.test(x.lang)) ?? v.find((x) => /^pt/i.test(x.lang));
    $("fv").hidden = !voz;
  };
  procurar();
  speechSynthesis.addEventListener?.("voiceschanged", procurar);
  $("fv").addEventListener("click", () => {
    narrar = !narrar;
    $("fv").textContent = narrar ? "Desligar narração" : "Ligar narração";
    $("fv").setAttribute("aria-pressed", String(narrar));
    if (narrar) {
      tempo = 0;
      falar();
    } else calar();
  });
}
