import { convocatoriasGrado, modalidadesGrado, pasosPropuesta } from "../../data/convocatorias.js";
import { store } from "../store.js";
import { formatoTexto, mostrarAviso } from "../components/ui.js";
import { icono } from "../components/icons.js";

function renderPropuestas(contenedor) {
  const convocatoriaId = contenedor.querySelector("#convocatoria-select").value;
  const propuestas = store.getProposals().filter((propuesta) => propuesta.convocatoriaId === convocatoriaId);
  const contenedorLista = contenedor.querySelector("#proposal-results");
  contenedorLista.innerHTML = propuestas.length
    ? propuestas.map((propuesta) => `<article class="proposal-card"><h3>${formatoTexto(propuesta.titulo)}</h3><p>${formatoTexto(propuesta.modalidad)} · ${formatoTexto(propuesta.fecha)} · ${formatoTexto(propuesta.estado)}</p><p>${formatoTexto(propuesta.descripcion)}</p></article>`).join("")
    : `<p class="proposal-empty">No tienes propuestas inscritas en esta convocatoria.</p>`;
}

export function render(contenedor) {
  const opcionesConvocatoria = convocatoriasGrado.map((convocatoria) => `
    <option value="${convocatoria.id}">${convocatoria.nombre}</option>
  `).join("");
  contenedor.innerHTML = `
    <p class="proposal-intro">Consulta el estado de tus propuestas de grado y registra una nueva para una convocatoria disponible.</p>
    <div class="proposal-toolbar">
      <label class="field proposal-select"><span>Convocatoria de grado</span>
        <select id="convocatoria-select">${opcionesConvocatoria}</select>
      </label>
      <button class="btn btn-primary" type="button" id="new-proposal">${icono("plus", "button-icon")} Nueva propuesta</button>
    </div>
    <section class="proposal-list-panel">
      <h2>MIS PROPUESTAS</h2>
      <ol class="proposal-steps">${pasosPropuesta.map((paso) => `<li>${formatoTexto(paso)}</li>`).join("")}</ol>
      <div id="proposal-results" aria-live="polite"></div>
    </section>
    <dialog class="course-dialog proposal-dialog" id="proposal-dialog" aria-labelledby="proposal-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow">Convocatoria de grado</span><h2 id="proposal-dialog-title">Nueva propuesta</h2></div>
        <button class="icon-button" id="close-proposal" type="button" aria-label="Cerrar formulario">${icono("close")}</button>
      </div>
      <form id="proposal-form"><div class="form-grid">
        <label class="field field-full"><span>Modalidad</span><select name="modalidad" required><option value="">Selecciona modalidad</option>${modalidadesGrado.map((modalidad) => `<option>${formatoTexto(modalidad)}</option>`).join("")}</select></label>
        <label class="field field-full"><span>Título de la propuesta</span><input name="titulo" required minlength="8" maxlength="120"></label>
        <label class="field field-full"><span>Descripción</span><textarea name="descripcion" required minlength="20" maxlength="1000"></textarea></label>
      </div>
      <div class="form-actions"><button class="btn btn-outline" type="button" id="cancel-proposal">Cancelar</button><button class="btn btn-primary" type="submit">Guardar propuesta</button></div>
      </form>
    </dialog>`;
  const selector = contenedor.querySelector("#convocatoria-select");
  const dialogo = contenedor.querySelector("#proposal-dialog");
  selector.addEventListener("change", () => renderPropuestas(contenedor));
  contenedor.querySelector("#new-proposal").addEventListener("click", () => dialogo.showModal());
  contenedor.querySelector("#close-proposal").addEventListener("click", () => dialogo.close());
  contenedor.querySelector("#cancel-proposal").addEventListener("click", () => dialogo.close());
  contenedor.querySelector("#proposal-form").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const form = evento.currentTarget;
    if (!form.reportValidity()) return;
    const datos = new FormData(form);
    const anteriores = store.getProposals();
    const actualizadas = store.addProposal({
      convocatoriaId: selector.value,
      modalidad: String(datos.get("modalidad")),
      titulo: String(datos.get("titulo")).trim(),
      descripcion: String(datos.get("descripcion")).trim()
    });
    if (actualizadas.length === anteriores.length) {
      mostrarAviso("No fue posible guardar la propuesta en este navegador.");
      return;
    }
    form.reset();
    dialogo.close();
    renderPropuestas(contenedor);
    mostrarAviso("La propuesta quedó registrada en esta demostración.");
  });
  renderPropuestas(contenedor);
}
