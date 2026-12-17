export type EscalaVisual = "100" | "110" | "120";
export type TemaVisual = "claro" | "oscuro";

const CLAVE_ESCALA = "veterinaria-escala-visual";
const CLAVE_TEMA = "veterinaria-tema-visual";


export function obtenerEscalaVisual(): EscalaVisual {
  const guardada = localStorage.getItem("veterinaria-escala-visual");

  if (guardada === "110" || guardada === "120") {
    return guardada;
  }

  return "100";
}

export function aplicarEscalaVisual(escala: EscalaVisual): void {
  document.documentElement.style.zoom = `${Number(escala) / 100}`;
  localStorage.setItem(CLAVE_ESCALA, escala);
}


export function obtenerTemaVisual(): TemaVisual {
  const guardado = localStorage.getItem(CLAVE_TEMA);

  if (guardado === "claro" || guardado === "oscuro") {
    return guardado;
  }

  return "oscuro";
}


export function aplicarTemaVisual(tema: TemaVisual): void {
  document.documentElement.dataset.theme =
    tema === "oscuro" ? "dark" : "light";

  localStorage.setItem(CLAVE_TEMA, tema);
}