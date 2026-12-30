// Menu do celular, carrosséis e filtro da linha do tempo.
import { $ } from "./dom";

export function iniciarPagina() {
  const nav = $("nav");
  const botao = $("mb");
  const menu = (aberto: boolean) => {
    nav.classList.toggle("aberto", aberto);
    document.body.classList.toggle("menu", aberto);
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };
  botao.addEventListener("click", () => menu(!nav.classList.contains("aberto")));
  document.addEventListener("click", (e) => {
    const alvo = e.target as Element;
    if (alvo.closest("#nav a") || !alvo.closest("#top")) menu(false);
  });
  addEventListener("keydown", (e) => e.key === "Escape" && menu(false));

  // Linha do tempo: com os dois ligados, mostra tudo
  const linha = document.getElementById("lt");
  if (!linha) return;
  const ligado = { e: true, t: true };
  const filtrar = (k: "e" | "t") => {
    const outro = k === "e" ? "t" : "e";
    if (ligado.e && ligado.t) ligado[outro] = false;
    else if (ligado[k]) ligado[outro] = true;
    else {
      ligado[k] = true;
      ligado[outro] = false;
    }
    $("fe").setAttribute("aria-pressed", String(ligado.e));
    $("ft2").setAttribute("aria-pressed", String(ligado.t));
    linha.className = `lt${ligado.e && ligado.t ? "" : ligado.e ? " so-e" : " so-t"}`;
  };
  $("fe").addEventListener("click", () => filtrar("e"));
  $("ft2").addEventListener("click", () => filtrar("t"));
}
