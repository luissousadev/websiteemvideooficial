export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
export const dialogo = (id: string) => $<HTMLDialogElement>(id);
export const todos = <T extends HTMLElement = HTMLElement>(s: string, em: ParentNode = document) => [
  ...em.querySelectorAll<T>(s),
];
export const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
export const telaLarga = () => innerWidth > 700;

export function criar<K extends keyof HTMLElementTagNameMap>(tag: K, classe = "", texto?: string) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

let relogio: number | undefined;
export function avisar(texto: string) {
  const t = $("tst");
  t.textContent = texto;
  t.hidden = false;
  clearTimeout(relogio);
  relogio = window.setTimeout(() => (t.hidden = true), 3800);
}
