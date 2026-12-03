import { tiposSolicitud, solicitudesDemostracion } from "../../data/solicitudes.js";
import { store } from "../store.js";
import { icono } from "../components/icons.js";
import { formatoTexto, mostrarAviso } from "../components/ui.js";

function solicitudesVisibles() {
  const guardadas = store.getRequests().map((solicitud) => ({
    ...solicitud,
    numero: solicitud.numero || String(solicitud.id).slice(-5),
    adjunto: Boolean(solicitud.adjunto),
    observacion: solicitud.observacion || "Tu solicitud fue recibida y está pendiente de revisión."
  }));
  return [...guardadas, ...solicitudesDemostracion];
}

function renderLista(contenedor) {
  const filtro = contenedor.querySelector("#request-filter").value;
  const todas = solicitudesVisibles();
  const solicitudes = todas.filter((solicitud) =>
    !filtro || solicitud.tipo.toLocaleLowerCase("es-CO").includes(filtro.toLocaleLowerCase("es-CO"))
  );
  contenedor.querySelector('#request-filter option[value=""]').textContent = `Todas (${todas.length})`;
  const lista = contenedor.querySelector("#requests-list");
  lista.innerHTML = solicitudes.length ? solicitudes.map((solicitud) => {
    const claseEstado = solicitud.estado === "Aprobada" ? "status-approved" : solicitud.estado === "Rechazada" ? "status-rejected" : "status-pending";
    return `<article class="request-card ${claseEstado}">
      <header><div><h3>${formatoTexto(solicitud.tipo)}</h3><span>N.º ${formatoTexto(solicitud.numero)} · ${formatoTexto(solicitud.fecha)}</span></div>
        <strong class="status-pill ${claseEstado}">${formatoTexto(solicitud.estado)}</strong>
      </header>
      <p>${formatoTexto(solicitud.detalle)}</p>
      <details class="request-details"><summary>${icono("chevron", "request-chevron")} Ver detalle <span>${solicitud.adjunto ? "Con documento adjunto" : "Sin documento adjunto"}</span></summary>
        <p>${formatoTexto(solicitud.observacion)}</p>
      </details>
    </article>`;
  }).join("") : `<p class="requests-empty">No hay solicitudes para el tipo seleccionado.</p>`;
}

export function render(contenedor) {
  const solicitudes = solicitudesVisibles();
  const opciones = tiposSolicitud.map((tipo) => `<option value="${tipo}">${tipo}</option>`).join("");
  contenedor.innerHTML = `
    <div class="requests-toolbar">
      <p>Todo lo que puedes pedir y el estado de lo que ya pediste, en un solo lugar.</p>
      <label class="field request-filter"><span>Tipo</span><select id="request-filter"><option value="">Todas (${solicitudes.length})</option>${opciones}</select></label>
      <button class="btn btn-primary" type="button" id="new-request">${icono("plus", "button-icon")} Nueva solicitud</button>
    </div>
    <section class="requests-list" id="requests-list" aria-label="Mis solicitudes"></section>
    <dialog class="course-dialog request-dialog" id="request-dialog" aria-labelledby="request-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow">Servicios en línea</span><h2 id="request-dialog-title">Nueva solicitud</h2></div>
        <button class="icon-button" id="close-request" type="button" aria-label="Cerrar formulario">${icono("close")}</button>
      </div>
      <form id="request-form"><div class="form-grid">
        <div class="field field-full"><label for="request-type">Tipo de solicitud</label><select id="request-type" name="tipo" required><option value="">Selecciona el trámite</option>${opciones}</select></div>
        <div class="field field-full"><label for="request-detail">Detalle</label><textarea id="request-detail" name="detalle" minlength="5" maxlength="500" required placeholder="Cuéntanos qué necesitas"></textarea></div>
      </div><div class="form-actions"><button class="btn btn-outline" type="button" id="cancel-request">Cancelar</button><button class="btn btn-primary" type="submit">Radicar solicitud</button></div></form>
    </dialog>`;

  const dialogo = contenedor.querySelector("#request-dialog");
  contenedor.querySelector("#request-filter").addEventListener("change", () => renderLista(contenedor));
  contenedor.querySelector("#new-request").addEventListener("click", () => dialogo.showModal());
  contenedor.querySelector("#close-request").addEventListener("click", () => dialogo.close());
  contenedor.querySelector("#cancel-request").addEventListener("click", () => dialogo.close());
  contenedor.querySelector("#request-form").addEventListener("submit", (evento) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);
    const anteriores = store.getRequests();
    const actualizadas = store.addRequest({ tipo: `Solicitud de ${datos.get("tipo").toLocaleLowerCase("es-CO")}`, detalle: String(datos.get("detalle")).trim() });
    if (actualizadas.length === anteriores.length) {
      mostrarAviso("No fue posible guardar la solicitud. Revisa el almacenamiento disponible en tu navegador.");
      return;
    }
    formulario.reset();
    dialogo.close();
    renderLista(contenedor);
    mostrarAviso("Tu solicitud quedó registrada en este navegador.");
  });
  renderLista(contenedor);
}
