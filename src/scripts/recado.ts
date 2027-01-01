// Leva o texto da página inicial até a página sob medida, sem pôr no endereço. É lido uma vez e apagado.
const CHAVE = "pedido-ade";

export function entregar(texto: string) {
  try {
    if (texto.trim()) sessionStorage.setItem(CHAVE, texto.trim());
  } catch {
    // Sem armazenamento, a pessoa escreve de novo na outra página
  }
}
export function receber() {
  try {
    const texto = sessionStorage.getItem(CHAVE) ?? "";
    sessionStorage.removeItem(CHAVE);
    return texto;
  } catch {
    return "";
  }
}
