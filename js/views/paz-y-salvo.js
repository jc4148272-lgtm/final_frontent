import { pazYSalvo } from "../../data/solicitudes.js";
import { icono } from "../components/icons.js";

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
        <button class="button" type="submit">Generar Paz y Salvo</button>
      </form>
      <div id="clearance-result" aria-live="polite"></div>
    </section>`;
  contenedor.querySelector("#clearance-form").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const resultado = contenedor.querySelector("#clearance-result");
    resultado.innerHTML = `<div class="clearance-result"><p>El paz y salvo para <strong>${programa}</strong> está listo para imprimir y firmar en las dependencias correspondientes.</p>
      <button class="button button-outline" id="print-clearance" type="button">${icono("download", "button-icon")} Imprimir / Guardar PDF</button></div>`;
    resultado.querySelector("#print-clearance").addEventListener("click", () => window.print());
  });
}
