// Conversa com o assistente. Ela continua ao trocar de página e some ao fechar a aba.
import icone from "../assets/luis-icone.jpg";
import { iniciarBotao } from "./botao";
import { recolher, iniciarDica } from "./dica";
import { montarRecado, respostas, type Opcao, type Pedido } from "../content/conversa";
import { linkWhatsapp, servicos } from "../content/site";
import { $, avisar, criar, telaLarga, todos } from "./dom";
import { entender } from "./entender";

interface Mensagem {
  visitante?: boolean;
  texto: string;
  detalhe?: string;
  lista?: string[];
  recado?: string;
  opcoes?: Opcao[];
}

const CHAVE = "conversa-luis";
const log = $("log");
const campo = $<HTMLInputElement>("q");
let mensagens: Mensagem[] = [];
let pedido: Pedido = {};
let digitando: number | undefined;

const rolar = () => (log.scrollTop = log.scrollHeight);
const guardar = () => {
  try {
    sessionStorage.setItem(CHAVE, JSON.stringify({ mensagens, pedido, aberto: !$("chat").hidden }));
  } catch {
    // Sem armazenamento, o chat só não continua na próxima página
  }
};

function rosto() {
  const i = criar("img");
  i.src = icone.src;
  i.alt = "";
  return i;
}

function balao(m: Mensagem) {
  if (m.visitante) return criar("div", "me", m.texto);
  const linha = criar("div", "it");
  const b = criar("div", "bub");
  b.append(criar("p", "", m.texto));
  if (m.detalhe) b.append(criar("p", "", m.detalhe));
  if (m.lista) {
    const ul = criar("ul");
    ul.append(...m.lista.map((x) => criar("li", "", x)));
    b.append(ul);
  }
  if (m.recado) b.append(criar("blockquote", "", m.recado));
  linha.append(rosto(), b);
  return linha;
}

function opcao(o: Opcao) {
  if (o.link || o.acao === "whatsapp") {
    const a = criar("a", o.acao === "whatsapp" ? "wa" : "", o.texto);
    a.href = o.link ?? linkWhatsapp(montarRecado(pedido));
    if (o.acao) {
      a.target = "_blank";
      a.rel = "noopener";
    } else if (!telaLarga()) a.addEventListener("click", () => mostrar(false));
    return a;
  }
  const b = criar("button", "", o.texto);
  b.addEventListener("click", () => escolher(o));
  return b;
}

function pintarOpcoes() {
  const ocupado = digitando !== undefined;
  $("chips").replaceChildren(...(ocupado ? [] : (mensagens.at(-1)?.opcoes ?? [])).map(opcao));
  $<HTMLButtonElement>("send").disabled = ocupado;
}

function adicionar(m: Mensagem) {
  mensagens.push(m);
  log.append(balao(m));
  pintarOpcoes();
  rolar();
  guardar();
}

function responder(nome: string) {
  const r = respostas[nome];
  const linha = criar("div", "it");
  const pontos = criar("div", "bub dots");
  pontos.append(criar("i"), criar("i"), criar("i"));
  linha.append(rosto(), pontos);
  log.append(linha);
  digitando = window.setTimeout(
    () => {
      digitando = undefined;
      linha.remove();
      const { texto, detalhe, lista, opcoes } = r;
      adicionar({ texto, detalhe, lista, opcoes, recado: r.recado ? montarRecado(pedido) : undefined });
    },
    Math.min(1400, 600 + r.texto.length * 7),
  );
  pintarOpcoes();
  rolar();
}

function escolher(o: Opcao) {
  if (digitando !== undefined) return;
  if (o.acao === "copiar") {
    navigator.clipboard.writeText(montarRecado(pedido)).then(
      () => avisar("Mensagem copiada."),
      () => avisar("Selecione o texto da mensagem para copiar."),
    );
    return;
  }
  pedido = { ...pedido, ...o.guarda };
  adicionar({ visitante: true, texto: o.texto });
  responder(o.vai!);
  if (telaLarga()) campo.focus();
}

function mostrar(aberto: boolean) {
  $("chat").hidden = !aberto;
  $("fab").hidden = aberto;
  if (aberto) {
    recolher();
    rolar();
  }
  guardar();
}

/** Abre o chat. Com uma opção, já entra no assunto. */
export function abrirChat(o?: Opcao) {
  mostrar(true);
  if (digitando === undefined) {
    if (o) escolher(o);
    else if (!mensagens.length) responder("inicio");
  }
  (telaLarga() ? campo : $("cx")).focus();
}
export const conversar = () => abrirChat({ texto: "Vamos conversar", vai: "tipo" });

export function iniciarChat() {
  iniciarBotao(() => abrirChat());
  iniciarDica(() => abrirChat());
  $("cx").addEventListener("click", () => {
    mostrar(false);
    $("fab").focus();
  });
  $("chat").addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("cx").click();
  });
  $("re").addEventListener("click", () => {
    clearTimeout(digitando);
    mensagens = [];
    pedido = {};
    log.replaceChildren();
    responder("inicio");
  });
  $("say").addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = campo.value.trim();
    if (!texto || digitando !== undefined) return;
    campo.value = "";
    adicionar({ visitante: true, texto });
    responder(entender(texto));
  });
  for (const b of todos("[data-conversar]")) b.addEventListener("click", conversar);
  for (const b of todos("[data-servico]"))
    b.addEventListener("click", () => {
      const tipo = servicos[Number(b.dataset.servico)].titulo;
      abrirChat({ texto: `Quero falar sobre ${tipo}`, vai: "prazo", guarda: { tipo } });
    });

  // Retoma a conversa da página anterior
  try {
    const d = JSON.parse(sessionStorage.getItem(CHAVE) ?? "null");
    if (!d?.mensagens?.length) return;
    pedido = d.pedido;
    (d.mensagens as Mensagem[]).forEach(adicionar);
    if (d.aberto && telaLarga()) mostrar(true);
    if (mensagens.at(-1)!.visitante) responder("inicio");
  } catch {
    // Nada para retomar
  }
}
