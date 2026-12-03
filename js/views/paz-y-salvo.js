import { pazYSalvo } from "../../data/solicitudes.js";
import { icono } from "../components/icons.js";
import { mostrarAviso } from "../components/ui.js";

export function render(contenedor) {
  const programa = `${pazYSalvo.sede} ${pazYSalvo.programa} (${pazYSalvo.periodo})`;
  contenedor.innerHTML = `
    <section class="clearance-panel">
      <h2>GENERAR PAZ Y SALVO</h2>
      <p>Se genera el paz y salvo del semestre en curso. Elige el programa y la matrícula. Se genera un PDF que debes imprimir y llevar a firmar a cada dependencia.</p>
      <form id="clearance-form">
        <label class="field"><span>Programa académico</span>
          <select id="clearance-program"><option>${programa}</option></select>
        </label>
        <label class="field"><span>Matrícula semestre</span>
          <select id="clearance-term"><option value="${pazYSalvo.periodo}">${pazYSalvo.periodo} ${pazYSalvo.semestre}</option></select>
        </label>
        <button class="btn btn-primary" type="submit">Generar Paz y Salvo</button>
      </form>
      <div id="clearance-result" aria-live="polite"></div>
    </section>`;
  contenedor.querySelector("#clearance-form").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const resultado = contenedor.querySelector("#clearance-result");
    const boton = evento.currentTarget.querySelector('[type="submit"]');
    boton.disabled = true;
    boton.title = "La generación está en curso";
    boton.classList.add("is-loading");
    boton.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Generando...</span>';
    window.setTimeout(() => {
      resultado.innerHTML = `<div class="clearance-result"><p>El paz y salvo para <strong>${programa}</strong> está listo para imprimir y firmar en las dependencias correspondientes.</p>
        <button class="btn btn-outline" id="print-clearance" type="button">${icono("download", "button-icon")} Imprimir / Guardar PDF</button></div>`;
      resultado.querySelector("#print-clearance").addEventListener("click", () => window.print());
      boton.disabled = false;
      boton.removeAttribute("title");
      boton.classList.remove("is-loading");
      boton.textContent = "Generar Paz y Salvo";
      mostrarAviso("Paz y Salvo generado. Ya puedes imprimir o guardar el PDF.");
    }, 850);
  });
}
