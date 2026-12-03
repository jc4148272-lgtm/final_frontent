import { estudiante } from "../../data/estudiante.js";
import { datosHistoricos2026_1 } from "../../data/historico-2026-1.js";
import { periodos } from "../../data/periodos.js";
import { notasSemestre } from "../../data/notas.js";
import { store } from "../store.js";
import { icono } from "../components/icons.js";
import { mostrarAviso } from "../components/ui.js";

const clavesOrdenables = ["nombre", "creditos", "primerParcial", "segundoParcial", "examenFinal", "acumulado", "faltas", "estado"];

function mostrarNota(nota) {
  const valor = Number(nota);
  if (!Number.isFinite(valor)) return nota;
  const baja = valor < 3;
  return baja
    ? `<strong class="grade grade-low grade-warning">${icono("alert", "grade-warning-icon")}<span>${nota}</span></strong>`
    : `<strong class="grade">${nota}</strong>`;
}

function filasNotas(cursos) {
  return cursos.map((curso) => `
    <tr>
      <td><strong>${curso.nombre.toLocaleUpperCase("es-CO")}</strong><small>${curso.codigo} · ${curso.horasSemana} h/sem</small></td>
      <td>${curso.creditos}</td><td>${mostrarNota(curso.primerParcial)}</td><td>${mostrarNota(curso.segundoParcial)}</td>
      <td>${mostrarNota(curso.examenFinal)}</td><td>${mostrarNota(curso.acumulado)}</td>
      <td>${curso.faltas}</td><td>${curso.estado}</td>
      <td><button class="btn btn-outline btn-small" type="button" data-grade-detail="${curso.codigo}">Ver desglose</button></td>
    </tr>`).join("");
}

function notasParaPeriodo(periodo) {
  if (periodo === estudiante.periodo) return notasSemestre;
  if (periodo === "2026-1") return datosHistoricos2026_1.notas;
  return [];
}

export function render(contenedor) {
  let orden = { clave: "", ascendente: true };
  const periodoSeleccionado = store.getPeriod();
  let notasActivas = notasParaPeriodo(periodoSeleccionado);
  const promedio = notasActivas.length
    ? (notasActivas.reduce((suma, curso) => suma + Number(curso.acumulado), 0) / notasActivas.length).toFixed(2)
    : "—";
  const creditos = notasActivas.reduce((suma, curso) => suma + curso.creditos, 0);
  const opcionesPeriodos = periodos.map((periodo) => `
    <option value="${periodo.codigo}" ${periodo.codigo === periodoSeleccionado ? "selected" : ""}>${periodo.codigo}</option>
  `).join("");

  contenedor.innerHTML = `
    <div class="grades-toolbar">
      <label class="period-field"><span>Periodo</span><select id="grades-period" aria-label="Seleccionar periodo de notas">${opcionesPeriodos}</select></label>
      <button class="btn btn-outline" id="download-report" type="button">${icono("download", "button-icon")} Descargar boletín (PDF)</button>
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
            <td><span class="status-pill status-enrolled">${estudiante.estado}</span></td>            <td><strong data-grade-average>${promedio}</strong></td><td><strong data-grade-average>${promedio}</strong></td><td><strong data-grade-credits>${creditos}</strong></td>
          </tr></tbody>
        </table>
      </div>
    </section>
    <section class="grades-section">
      <h2>UNIDADES DE FORMACIÓN</h2>
      <div class="table-wrap">
        <table class="grades-table"><caption class="sr-only">Notas parciales del semestre ${estudiante.semestre}</caption>
          <thead><tr>
            ${["Unidad de formación", "Créd.", "1.er parcial", "2.º parcial", "Examen final", "Acum.", "Faltas", "Estado"].map((etiqueta, indice) => `<th scope="col"><button class="grade-sort" type="button" data-sort="${clavesOrdenables[indice]}">${etiqueta} ↕</button></th>`).join("")}
            <th scope="col">Detalle</th>
          </tr></thead>
          <tbody id="grades-rows">${filasNotas(notasActivas)}</tbody>
        </table>
      </div>
      <p class="grades-footnote">La definitiva se calcula con el peso de cada corte. Las notas por debajo de 3,0 se marcan con alerta, negrita y color.</p>
    </section>
    <dialog class="course-dialog grade-dialog" id="grade-dialog" aria-labelledby="grade-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow" data-grade-code></span><h2 id="grade-dialog-title"></h2></div>
        <button class="icon-button" id="close-grade-dialog" type="button" aria-label="Cerrar desglose">${icono("close")}</button>
      </div>
      <dl class="course-detail-list"><div><dt>Primer parcial</dt><dd data-first-grade></dd></div><div><dt>Segundo parcial</dt><dd data-second-grade></dd></div><div><dt>Examen final</dt><dd data-final-grade></dd></div><div><dt>Acumulado</dt><dd data-total-grade></dd></div><div><dt>Faltas</dt><dd data-absences></dd></div></dl>
    </dialog>`;

  const tabla = contenedor.querySelector("#grades-rows");
  const aviso = contenedor.querySelector(".grades-notice");
  const seleccionarPeriodo = contenedor.querySelector("#grades-period");
  const actualizarPeriodo = () => {
    notasActivas = notasParaPeriodo(seleccionarPeriodo.value);
    const disponible = notasActivas.length > 0;
    contenedor.querySelector("#grades-data").hidden = !disponible;
    tabla.closest(".table-wrap").hidden = !disponible;
    const periodo = periodos.find((item) => item.codigo === seleccionarPeriodo.value);
    aviso.innerHTML = disponible
      ? periodo.estado === "en curso"
        ? "<strong>Periodo en curso:</strong> las notas son parciales y el resultado final aún no está definido."
        : `<strong>Periodo ${seleccionarPeriodo.value} finalizado:</strong> se muestran las notas definitivas, incluido el examen final.`
      : "No hay calificaciones de demostración para el periodo seleccionado.";
    contenedor.querySelectorAll("[data-grade-average]").forEach((elemento) => {
      elemento.textContent = disponible
        ? (notasActivas.reduce((suma, curso) => suma + Number(curso.acumulado), 0) / notasActivas.length).toFixed(2)
        : "—";
    });
    contenedor.querySelector("[data-grade-credits]").textContent = String(
      notasActivas.reduce((suma, curso) => suma + curso.creditos, 0)
    );
    tabla.innerHTML = filasNotas(notasActivas);
    contenedor.querySelector(".grades-table caption").textContent =
      `Notas del periodo ${seleccionarPeriodo.value}`;
  };
  seleccionarPeriodo.addEventListener("change", () => {
    if (store.setPeriod(seleccionarPeriodo.value)) actualizarPeriodo();
    else mostrarAviso("No fue posible guardar el periodo seleccionado.");
  });
  actualizarPeriodo();

  contenedor.querySelectorAll("[data-sort]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const { sort: clave } = boton.dataset;
      orden = { clave, ascendente: orden.clave === clave ? !orden.ascendente : true };
      const cursos = [...notasActivas].sort((a, b) => {
        const valorA = a[clave];
        const valorB = b[clave];
        const comparacion = clave === "nombre" || clave === "estado"
          ? String(valorA).localeCompare(String(valorB), "es")
          : Number.parseFloat(valorA) - Number.parseFloat(valorB);
        return orden.ascendente ? comparacion : -comparacion;
      });
      tabla.innerHTML = filasNotas(cursos);
    });
  });
  const dialogo = contenedor.querySelector("#grade-dialog");
  tabla.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-grade-detail]");
    if (!boton) return;
    const curso = notasActivas.find((item) => item.codigo === boton.dataset.gradeDetail);
    dialogo.querySelector("[data-grade-code]").textContent = curso.codigo;
    dialogo.querySelector("#grade-dialog-title").textContent = curso.nombre;
    dialogo.querySelector("[data-first-grade]").textContent = curso.primerParcial;
    dialogo.querySelector("[data-second-grade]").textContent = curso.segundoParcial;
    dialogo.querySelector("[data-final-grade]").textContent = curso.examenFinal;
    dialogo.querySelector("[data-total-grade]").textContent = curso.acumulado;
    dialogo.querySelector("[data-absences]").textContent = String(curso.faltas);
    dialogo.showModal();
  });
  contenedor.querySelector("#close-grade-dialog").addEventListener("click", () => dialogo.close());
  contenedor.querySelector("#download-report").addEventListener("click", () => window.print());
}
