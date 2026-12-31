export function iniciarEmpresas() {
  const botao = document.querySelector<HTMLButtonElement>("#pausa-emp");
  const faixa = document.querySelector<HTMLElement>(".passa");
  if (!botao || !faixa) return;
  botao.addEventListener("click", () => {
    const parado = faixa.classList.toggle("parado");
    botao.classList.toggle("parado", parado);
    botao.setAttribute("aria-label", parado ? "Mover as logos" : "Pausar as logos");
  });
}
