import { estudiante } from "../../data/estudiante.js";
import { periodos } from "../../data/periodos.js";
import { notasSemestre } from "../../data/notas.js";
import { icono } from "../components/icons.js";

export function render(contenedor) {
  const creditos = notasSemestre.reduce((suma, curso) => suma + curso.creditos, 0);
  const filas = notasSemestre.map((curso) => `
    <tr>
      <td><strong>${curso.nombre.toLocaleUpperCase("es-CO")}</strong><small>${curso.codigo} · ${curso.horasSemana} h/sem</small></td>
      <td>${curso.creditos}</td><td>${curso.primerParcial}</td><td>${curso.segundoParcial}</td>
      <td>${curso.examenFinal}</td><td class="${Number(curso.acumulado) < 3 ? "grade grade-low" : "grade"}">${curso.acumulado}</td>
      <td>${curso.faltas}</td><td>${curso.estado}</td>
    </tr>`).join("");
  const opcionesPeriodos = periodos.map((periodo) => `
    <option value="${periodo.codigo}" ${periodo.codigo === estudiante.periodo ? "selected" : ""}>${periodo.codigo}</option>
  `).join("");

  contenedor.innerHTML = `
    <div class="grades-toolbar">
      <label class="period-field"><span>Periodo</span><select id="grades-period">${opcionesPeriodos}</select></label>
      <button class="button button-outline" id="download-report" type="button">${icono("download", "button-icon")} Descargar boletín (PDF)</button>
    </div>
    <p class="notice grades-notice"><strong>Periodo en curso:</strong> las notas son parciales y el resultado final aún no está definido.</p>
    <section class="grades-section" id="grades-data">
      <h2>INFORMACIÓN DEL ESTUDIANTE</h2>
      <div class="table-wrap">
        <table class="student-grade-summary"><caption class="sr-only">Información del estudiante</caption>
          <thead><tr><th>Programa</th><th>Plan</th><th>Semestre</th><th>Estado</th><th>Prom. ponderado</th><th>Prom. semestre</th><th>Créditos</th></tr></thead>
          <tbody><tr>
            <td><strong>${estudiante.programa.toLocaleUpperCase("es-CO")}</strong></td><td>${estudiante.plan}</td>
            <td>${estudiante.semestreTexto.toLocaleUpperCase("es-CO")} - ${estudiante.grupo}</td>
            <td><span class="status-pill status-enrolled">${estudiante.estado}</span></td><td><strong>2.33</strong></td><td><strong>2.3</strong></td><td><strong>${creditos}</strong></td>
          </tr></tbody>
        </table>
      </div>
    </section>
    <section class="grades-section">
      <h2>UNIDADES DE FORMACIÓN</h2>
      <div class="table-wrap">
        <table class="grades-table"><caption class="sr-only">Notas parciales del semestre ${estudiante.semestre}</caption>
          <thead><tr><th>Unidad de formación</th><th>Créd.</th><th>1.er parcial</th><th>2.º parcial</th><th>Examen final</th><th>Acum.</th><th>Faltas</th><th>Estado</th></tr></thead>
          <tbody>${filas}</tbody>
        </table>
      </div>
      <p class="grades-footnote">La definitiva se calcula con el peso de cada corte. Las notas por debajo de 3,0 aparecen resaltadas.</p>
    </section>`;
    const selectorPeriodo = contenedor.querySelector("#grades-period");
    selectorPeriodo.addEventListener("change", () => {
      const disponible = selectorPeriodo.value === estudiante.periodo;
      contenedor.querySelector("#grades-data").hidden = !disponible;
      contenedor.querySelector(".grades-notice").innerHTML = disponible
        ? "<strong>Periodo en curso:</strong> las notas son parciales y el resultado final aún no está definido."
        : "No hay calificaciones de demostración para el periodo seleccionado.";
    });
    contenedor.querySelector("#download-report").addEventListener("click", () => window.print());
}
