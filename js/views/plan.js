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
  const terminos = semestresPlan.map((semestre) => {
    const creditos = semestre.unidades.reduce((suma, unidad) => suma + unidad.creditos, 0);
    const aprobadasSemestre = semestre.unidades.filter((unidad) => unidad.estado === "Aprobada").length;
    const porcentaje = semestre.unidades.length ? Math.round((aprobadasSemestre / semestre.unidades.length) * 100) : 0;
    const filas = semestre.unidades.map((unidad) => `
      <tr>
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
      <button class="button button-outline" id="print-plan" type="button">${icono("plan", "button-icon")} Malla académica</button>
    </header>
    <section class="plan-overview" aria-label="Resumen de avance del plan">
      <div class="plan-donut" role="progressbar" aria-label="Avance del plan" aria-valuenow="${avance}" aria-valuemin="0" aria-valuemax="100" style="--avance:${avance}%">
        <span><strong>${avance}</strong><small>%</small></span><label>Avance del plan</label>
      </div>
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
    <section class="semester-list" aria-label="Unidades por semestre">${terminos}</section>`;
  contenedor.querySelector("#print-plan").addEventListener("click", () => window.print());
}
