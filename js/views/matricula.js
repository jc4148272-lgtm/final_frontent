import { estudiante } from "../../data/estudiante.js";
import { requisitosMatricula } from "../../data/requisitos.js";
import { encabezado, mostrarAviso } from "../components/ui.js";
import { icono } from "../components/icons.js";

function renderRequisito(requisito, indice) {
  const estadoClase = requisito.estado === "Sin cargar" ? "status-unloaded" : "status-approved";
  const accion = requisito.ayuda
    ? `<button class="text-link requirement-help" type="button" data-requirement="${indice}">¿Qué debo subir?</button>`
    : "";
  const detalle = requisito.detalle ? `<span class="requirement-detail">${requisito.detalle}</span>` : "";
  const documento = requisito.documento
    ? `<button class="text-link document-link" type="button" data-preview="${indice}">${icono("eye", "icon")} ${requisito.documento}</button>`
    : "";
  const cargaOtros = !requisito.obligatorio
    ? `<label class="upload-other"><span>Adjuntar archivo (PDF, JPG o PNG; máximo 1.5 MB)</span><input type="file" data-upload accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"></label>`
    : "";
  return `<article class="card requirement-card ${requisito.obligatorio ? "is-required" : "is-optional"}">
    <div class="requirement-copy"><div class="requirement-title">${requisito.nombre}${requisito.obligatorio ? '<span class="required-mark" aria-label="Obligatorio">*</span>' : ""}</div>
      ${requisito.ayuda ? accion : ""}${cargaOtros}
    </div>
    <div class="requirement-meta">${detalle}${documento}<span class="status-pill ${estadoClase}">${requisito.estado}</span></div>
  </article>`;
}

export function render(contenedor) {
  const requisitos = requisitosMatricula.requisitos
    .map(renderRequisito)
    .join("");
  const obligatorios = requisitosMatricula.requisitos.filter((requisito) => requisito.obligatorio);
  const cargados = obligatorios.filter((requisito) => requisito.estado === "Aprobado").length;
  const porcentaje = obligatorios.length ? Math.round((cargados / obligatorios.length) * 100) : 0;

  contenedor.innerHTML = `${encabezado("Matrícula", "Requisitos de matrícula", `${estudiante.programa} · ${estudiante.periodo} · ${estudiante.semestreTexto.toUpperCase()}`)}
    <section class="requirements-view">
      <div class="requirements-overview">
        <div class="requirements-overview-main">
          <div class="requirements-count">
            <strong>${cargados} <span>de ${obligatorios.length}</span></strong>
            <span>obligatorios cargados</span>
          </div>
          <div class="progress-track" role="progressbar" aria-label="Requisitos de matrícula cargados" aria-valuenow="${porcentaje}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-fill" style="--progress:${porcentaje}%"></div>
          </div>
        </div>
        <div class="requirements-general"><span>Estado general</span><strong class="status-pill status-approved">${requisitosMatricula.estadoGeneral}</strong></div>
      </div>
      <p class="notice requirements-notice"><strong>El cargue está cerrado.</strong> El plazo para cargar los documentos terminó el ${requisitosMatricula.fechaCierre}.</p>
      <p class="requirements-guidance">${requisitosMatricula.documentos}</p>
      <div class="requirement-list">${requisitos}</div>
      <span class="disabled-action" title="El plazo de cargue está cerrado">
        <button class="btn btn-primary requirements-submit" type="button" disabled title="El plazo de cargue está cerrado" aria-describedby="submit-disabled-reason">Enviar para revisión</button>
      </span>
      <span class="sr-only" id="submit-disabled-reason">El plazo de cargue está cerrado.</span>
    </section>
    <dialog class="course-dialog" id="requirement-dialog" aria-labelledby="requirement-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow">Requisito de matrícula</span><h2 id="requirement-dialog-title"></h2></div>
        <button class="icon-button" id="close-requirement-dialog" type="button" aria-label="Cerrar">${icono("close")}</button>
      </div>
      <p id="requirement-description"></p>
    </dialog>`;

  const dialogo = contenedor.querySelector("#requirement-dialog");
  contenedor.querySelectorAll("[data-requirement]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const requisito = requisitosMatricula.requisitos[Number(boton.dataset.requirement)];
      dialogo.querySelector(".eyebrow").textContent = "Instrucciones para cargar";
      dialogo.querySelector("#requirement-dialog-title").textContent = requisito.nombre;
      dialogo.querySelector("#requirement-description").textContent = requisito.ayuda;
      dialogo.showModal();
    });
  });
  contenedor.querySelectorAll("[data-preview]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const requisito = requisitosMatricula.requisitos[Number(boton.dataset.preview)];
      dialogo.querySelector(".eyebrow").textContent = "Vista previa del documento";
      dialogo.querySelector("#requirement-dialog-title").textContent = requisito.documento;
      dialogo.querySelector("#requirement-description").textContent = `Vista previa simulada de «${requisito.documento}». Este prototipo no carga documentos al servidor.`;
      dialogo.showModal();
    });
  });
  contenedor.querySelector("[data-upload]").addEventListener("change", (evento) => {
    const archivo = evento.currentTarget.files[0];
    if (!archivo) return;
    const tiposPermitidos = ["application/pdf", "image/jpeg", "image/png"];
    if (!tiposPermitidos.includes(archivo.type) || archivo.size > 1.5 * 1024 * 1024) {
      evento.currentTarget.value = "";
      mostrarAviso("Archivo no válido. Selecciona un PDF, JPG o PNG de máximo 1.5 MB.");
      return;
    }
    const requisitoOtros = contenedor.querySelector(".requirement-card.is-optional");
    requisitoOtros.querySelector(".status-pill").textContent = "Listo para cargar";
    requisitoOtros.querySelector(".status-pill").className = "status-pill status-approved";
    const nombreArchivo = requisitoOtros.querySelector("[data-upload-name]");
    if (nombreArchivo) nombreArchivo.textContent = archivo.name;
    else {
      const nombre = document.createElement("span");
      nombre.className = "requirement-detail";
      nombre.dataset.uploadName = "";
      nombre.textContent = archivo.name;
      requisitoOtros.querySelector(".requirement-meta").prepend(nombre);
    }
    mostrarAviso("Archivo validado. La carga se simula localmente en este prototipo.");
  });
  contenedor.querySelector("#close-requirement-dialog").addEventListener("click", () => dialogo.close());
}
