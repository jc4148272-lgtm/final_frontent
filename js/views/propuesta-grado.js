import { convocatoriasGrado } from "../../data/convocatorias.js";

export function render(contenedor) {
  const opcionesConvocatoria = convocatoriasGrado.map((convocatoria) => `
    <option value="${convocatoria.id}">${convocatoria.nombre}</option>
  `).join("");
  contenedor.innerHTML = `
    <p class="proposal-intro">Consulta el estado de tus propuestas de grado (modalidad de grado), con las observaciones de cada etapa.</p>
    <div class="field proposal-select">
      <label for="convocatoria-select">Convocatoria de grado</label>
      <select id="convocatoria-select">${opcionesConvocatoria}</select>
    </div>
    <section class="proposal-list-panel">
      <h2>MIS PROPUESTAS</h2>
      <p class="proposal-empty">No tienes propuestas inscritas en esta convocatoria.</p>
    </section>`;
}
