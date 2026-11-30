export function encabezado(etiqueta, titulo, descripcion) {
  return `<div class="page-heading"><div><span class="heading-eyebrow">${etiqueta}</span><h2>${titulo}</h2><p>${descripcion}</p></div></div>`;
}

export function mostrarAviso(mensaje) {
  const region = document.querySelector("#toast-region");
  if (!region) return;
  const aviso = document.createElement("div");
  aviso.className = "toast";
  aviso.setAttribute("role", "status");
  aviso.textContent = mensaje;
  region.append(aviso);
  window.setTimeout(() => aviso.remove(), 3500);
}

export function formatoTexto(valor) {
  const elemento = document.createElement("span");
  elemento.textContent = valor;
  return elemento.innerHTML;
}
