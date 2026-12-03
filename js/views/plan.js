import { estudiante } from "../../data/estudiante.js";
import { semestresPlan } from "../../data/plan.js";
import { icono } from "../components/icons.js";

export function render(contenedor) {
  const unidades = semestresPlan.flatMap((semestre) => semestre.unidades);
  const creditosTotales = unidades.reduce((suma, unidad) => suma + unidad.creditos, 0);
  const aprobadas = unidades.filter((unidad) => unidad.estado === "Aprobada");
  const enCurso = unidades.filter((unidad) => unidad.estado === "En curso");
  const creditosAprobados = aprobadas.reduce((suma, unidad) => suma + unidad.creditos, 0);
  const creditosEnCurso = enCurso.reduce((suma, unidad) => suma + unidad.creditos, 0);
  const creditosPorCursar = creditosTotales - creditosAprobados - creditosEnCurso;
  const avance = creditosTotales ? Math.round((creditosAprobados / creditosTotales) * 100) : 0;
  const resumenMalla = semestresPlan.map((semestre) => `<li><strong>${semestre.numero}.° semestre:</strong> ${semestre.unidades.map((unidad) => unidad.nombre).join(", ")}</li>`).join("");
  const terminos = semestresPlan.map((semestre) => {
    const creditos = semestre.unidades.reduce((suma, unidad) => suma + unidad.creditos, 0);
    const aprobadasSemestre = semestre.unidades.filter((unidad) => unidad.estado === "Aprobada").length;
    const porcentaje = semestre.unidades.length ? Math.round((aprobadasSemestre / semestre.unidades.length) * 100) : 0;
    const filas = semestre.unidades.map((unidad) => `
      <tr data-unit-status="${unidad.estado}">
        <td><strong>${unidad.nombre.toLocaleUpperCase("es-CO")}</strong><small>${unidad.codigo || ""}${unidad.periodo ? ` · ${unidad.periodo}` : ""}</small></td>
        <td>${unidad.creditos}</td><td>${unidad.nota || "—"}</td>
        <td><span class="status-pill ${unidad.estado === "Aprobada" ? "status-approved" : "status-in-progress"}">${unidad.estado}</span></td>
      </tr>`).join("");
    const estadoSemestre = aprobadasSemestre === semestre.unidades.length ? "Completo" : "En curso";
    return `<details class="semester-accordion" id="semestre-${semestre.numero}" ${semestre.numero === estudiante.semestre ? "open" : ""}>
      <summary>
        <strong>${["Primer", "Segundo", "Tercer", "Cuarto", "Quinto", "Sexto"][semestre.numero - 1]} semestre</strong>
        ${estadoSemestre === "Completo" ? '<span class="status-pill status-approved">Completo</span>' : ""}
        <span class="semester-progress"><span class="semester-progress-bar"><span style="--progress:${porcentaje}%"></span></span>${aprobadasSemestre} de ${semestre.unidades.length} unidades · ${aprobadasSemestre === semestre.unidades.length ? creditos : semestre.unidades.filter((unidad) => unidad.estado === "Aprobada").reduce((suma, unidad) => suma + unidad.creditos, 0)} de ${creditos} créditos</span>
      </summary>
      <div class="table-wrap">
        <table><caption class="sr-only">Unidades del ${semestre.numero}° semestre</caption>
          <thead><tr><th>Unidad de formación</th><th>Créd.</th><th>Nota</th><th>Estado</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
      </div>
    </details>`;
  }).join("");

  contenedor.innerHTML = `
    <header class="plan-program-header">
      <div><h2>${estudiante.programa.toLocaleUpperCase("es-CO")}</h2><p>Plan de estudios ${estudiante.plan}</p></div>
      <button class="btn btn-outline" id="print-plan" type="button">${icono("plan", "button-icon")} Malla académica</button>
    </header>
    <label class="field plan-status-filter"><span>Filtrar unidades por estado</span>
      <select id="plan-filter"><option value="">Todos los estados</option><option>Aprobada</option><option>En curso</option><option>Por cursar</option></select>
    </label>
    <section class="plan-overview" aria-label="Resumen de avance del plan">
      <div class="plan-donut" role="progressbar" aria-label="Avance del plan" aria-valuenow="${avance}" aria-valuemin="0" aria-valuemax="100" style="--avance:${avance}%">
        <span><strong>${avance}</strong><small>%</small></span><label>Avance del plan</label>
      </div>
      <div class="progress-track plan-linear-progress" role="progressbar" aria-label="Créditos aprobados del plan" aria-valuenow="${avance}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="--progress:${avance}%"></div></div>
      <div class="plan-metric"><strong>${creditosAprobados}<small> / ${creditosTotales}</small></strong><span>Créditos aprobados</span></div>
      <div class="plan-metric"><strong>${creditosEnCurso}</strong><span>Créditos por cursar</span></div>
      <div class="plan-metric"><strong>${aprobadas.length}</strong><span>Unidades aprobadas</span></div>
      <div class="plan-metric"><strong>${enCurso.length}</strong><span>Unidades en curso</span></div>
      <div class="plan-metric"><strong>${semestresPlan.flatMap((semestre) => semestre.unidades).filter((unidad) => unidad.estado === "Por cursar").length}</strong><span>Unidades por cursar</span></div>
      <div class="plan-segmented-bar" role="img" aria-label="${creditosAprobados} créditos aprobados, ${creditosEnCurso} en curso y ${creditosPorCursar} por cursar">
        <span class="segment-approved" style="--segment:${creditosTotales ? creditosAprobados / creditosTotales * 100 : 0}%"></span>
        <span class="segment-current" style="--segment:${creditosTotales ? creditosEnCurso / creditosTotales * 100 : 0}%"></span>
        <span class="segment-pending" style="--segment:${creditosTotales ? creditosPorCursar / creditosTotales * 100 : 0}%"></span>
      </div>
      <div class="plan-legend"><span><i class="segment-approved"></i>Aprobados: ${creditosAprobados} créditos</span><span><i class="segment-current"></i>En curso: ${creditosEnCurso} créditos</span><span><i class="segment-pending"></i>Por cursar: ${creditosPorCursar} créditos</span></div>
    </section>
    <section class="semester-list" aria-label="Unidades por semestre">${terminos}</section>
    <dialog class="course-dialog plan-dialog" id="plan-dialog" aria-labelledby="plan-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow">Plan ${estudiante.plan}</span><h2 id="plan-dialog-title">Malla académica</h2></div>
        <button class="icon-button" id="close-plan-dialog" type="button" aria-label="Cerrar malla académica">${icono("close")}</button>
      </div>
      <p>El plan contiene ${unidades.length} unidades y ${creditosTotales} créditos:</p>
      <ul class="malla-summary">${resumenMalla}</ul>
      <button class="btn btn-outline" id="print-plan-grid" type="button">${icono("download", "button-icon")} Imprimir malla</button>
    </dialog>`;
  const dialogo = contenedor.querySelector("#plan-dialog");
  contenedor.querySelector("#print-plan").addEventListener("click", () => dialogo.showModal());
  contenedor.querySelector("#close-plan-dialog").addEventListener("click", () => dialogo.close());
  contenedor.querySelector("#print-plan-grid").addEventListener("click", () => window.print());
  contenedor.querySelector("#plan-filter").addEventListener("change", (evento) => {
    const estado = evento.currentTarget.value;
    contenedor.querySelectorAll("[data-unit-status]").forEach((fila) => {
      fila.hidden = Boolean(estado) && fila.dataset.unitStatus !== estado;
    });
  });
}
