import { estudiante } from "../../data/estudiante.js";
import { requisitosMatricula } from "../../data/requisitos.js";
import { encabezado } from "../components/ui.js";
import { icono } from "../components/icons.js";

function renderRequisito(requisito, indice) {
  const estadoClase = requisito.estado === "Sin cargar" ? "status-unloaded" : "status-approved";
  const accion = requisito.ayuda
    ? `<button class="text-link requirement-help" type="button" data-requirement="${indice}">¿Qué debo subir?</button>`
    : "";
  const detalle = requisito.detalle ? `<span class="requirement-detail">${requisito.detalle}</span>` : "";
  const documento = requisito.documento
    ? `<span class="document-link">${icono("eye", "icon")} ${requisito.documento}</span>`
    : "";
  return `<article class="card requirement-card ${requisito.obligatorio ? "is-required" : "is-optional"}">
    <div class="requirement-copy"><div class="requirement-title">${requisito.nombre}${requisito.obligatorio ? '<span class="required-mark" aria-label="Obligatorio">*</span>' : ""}</div>
      ${requisito.ayuda ? accion : ""}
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
      <button class="button requirements-submit" type="button">Enviar para revisión</button>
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
      dialogo.querySelector("#requirement-dialog-title").textContent = requisito.nombre;
      dialogo.querySelector("#requirement-description").textContent = requisito.ayuda;
      dialogo.showModal();
    });
  });
  contenedor.querySelector("#close-requirement-dialog").addEventListener("click", () => dialogo.close());
}
