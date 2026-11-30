import { cursosSemestre } from "../../data/cursos.js";
import { estudiante } from "../../data/estudiante.js";
import { bloquesHorario, dias, formatearRangoHorario, franjas } from "../../data/horario.js";
import { periodoActual, periodos } from "../../data/periodos.js";
import { icono } from "../components/icons.js";

function saludoPorHora() {
  const hora = new Date().getHours();
  if (hora < 12 && hora >= 5) return "Buenos días";
  if (hora < 19 && hora >= 12) return "Buenas tardes";
  return "Buenas noches";
}

function crearCeldaHorario(dia, franja, indiceFranja, bloquesDia, cursosPorCodigo) {
  const bloque = bloquesDia.find((item) => item.inicio === franja.inicio);
  if (bloque) {
    const curso = cursosPorCodigo.get(bloque.codigoCurso);
    const rowspan = franjas.filter((item) => item.inicio >= bloque.inicio && item.inicio < bloque.fin).length;
    return `<td class="schedule-cell schedule-cell-filled" rowspan="${rowspan}">
      <button class="schedule-course" type="button" data-course-code="${curso.codigo}" data-color="${curso.color}"
        aria-label="Ver detalle de ${curso.nombre}, ${dia.nombre}, ${bloque.inicio} a ${bloque.fin}">
        <strong>${curso.nombre}</strong><span>${curso.docente}${bloque.aula ? ` · ${bloque.aula}` : ""}</span>
      </button>
    </td>`;
  }

  const ocupado = bloquesDia.some((item) => item.inicio < franja.inicio && item.fin > franja.inicio);
  const celdasGrises = dia.indice >= 1 && dia.indice < 6
    && ["19:30", "20:45", "21:45"].includes(franja.inicio);
  return ocupado ? "" : `<td class="schedule-cell${celdasGrises ? " schedule-cell-empty-muted" : ""}" data-slot="${dia.codigo}-${indiceFranja}"></td>`;
}

function crearFilasHorario(diasTabla) {
  const cursosPorCodigo = new Map(cursosSemestre.map((curso) => [curso.codigo, curso]));
  return franjas.map((franja, indiceFranja) => `
    <tr>
      <th scope="row">${franja.etiqueta}</th>
      ${diasTabla.map((dia) => crearCeldaHorario(
          dia,
          franja,
          indiceFranja,
          bloquesHorario.filter((bloque) => bloque.dia === dia.codigo),
          cursosPorCodigo
        )).join("")}
    </tr>`).join("");
}

export function render(contenedor) {
  const diaActual = new Date().getDay();
  const diasTabla = dias.filter((dia) => dia.indice !== 0 || diaActual === 0);
  const opcionesPeriodos = periodos.map((periodo) => `
    <option value="${periodo.codigo}" ${periodo.codigo === periodoActual ? "selected" : ""}>${periodo.codigo} · ${periodo.estado.toLocaleLowerCase("es-CO")}</option>
  `).join("");
  contenedor.innerHTML = `
    <section class="card student-welcome" aria-label="Resumen del estudiante">
      <strong class="welcome-greeting">${saludoPorHora()}, ${estudiante.nombre.split(" ")[0]}</strong>
      <p class="student-welcome-meta">${estudiante.programa} · ${estudiante.semestreTexto.toLocaleUpperCase("es-CO")} - ${estudiante.grupo} · Periodo ${estudiante.periodo} · Estado: <strong>${estudiante.estado}</strong></p>
    </section>
    <section class="schedule-panel space-before">
      <div class="schedule-toolbar">
        <h2>Horario de clases</h2>
        <div class="schedule-actions">
          <label class="field period-field"><span>Periodo</span>
            <select id="period-select" aria-label="Seleccionar periodo">${opcionesPeriodos}</select>
          </label>
          <button class="button button-quiet" id="pdf-button" type="button" aria-label="Imprimir horario o guardarlo como PDF">${icono("download", "button-icon")} <span>PDF</span></button>
        </div>
      </div>
      <p class="notice period-notice" id="period-notice" hidden>El horario de demostración está disponible para el periodo ${periodoActual}.</p>
      <div class="table-wrap schedule-table-wrap" id="schedule-table-wrap">
        <table class="schedule-table">
          <caption class="sr-only">Horario semanal de clases por día y franja horaria</caption>
          <thead><tr><th scope="col">Hora</th>${diasTabla.map((dia) => `
            <th scope="col" class="${dia.indice === diaActual ? "is-today" : ""}">${dia.nombre}${dia.indice === diaActual ? " · hoy" : ""}</th>
          `).join("")}</tr></thead>
          <tbody>${crearFilasHorario(diasTabla)}</tbody>
        </table>
      </div>
      <p class="schedule-footnote">Las horas seguidas de una misma unidad se muestran unidas.</p>
    </section>
    <dialog class="course-dialog" id="course-dialog" aria-labelledby="course-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow" data-dialog-code></span><h2 id="course-dialog-title" data-dialog-title></h2></div>
        <button class="icon-button" type="button" data-dialog-close aria-label="Cerrar detalle">${icono("close")}</button>
      </div>
      <dl class="course-detail-list">
        <div><dt>Docente</dt><dd data-dialog-teacher></dd></div>
        <div><dt>Créditos</dt><dd data-dialog-credits></dd></div>
        <div><dt>Horas por semana</dt><dd data-dialog-hours></dd></div>
        <div><dt>Horario</dt><dd data-dialog-schedule></dd></div>
        <div><dt>Salón</dt><dd data-dialog-room></dd></div>
      </dl>
    </dialog>`;

  const dialogo = contenedor.querySelector("#course-dialog");
  contenedor.querySelectorAll(".schedule-course").forEach((boton) => {
    boton.addEventListener("click", () => {
      const curso = cursosSemestre.find((item) => item.codigo === boton.dataset.courseCode);
      const bloques = bloquesHorario.filter((item) => item.codigoCurso === curso.codigo);
      dialogo.querySelector("[data-dialog-code]").textContent = curso.codigo;
      dialogo.querySelector("[data-dialog-title]").textContent = curso.nombre;
      dialogo.querySelector("[data-dialog-teacher]").textContent = curso.docente;
      dialogo.querySelector("[data-dialog-credits]").textContent = String(curso.creditos);
      dialogo.querySelector("[data-dialog-hours]").textContent = `${curso.horasSemana} h`;
      dialogo.querySelector("[data-dialog-schedule]").textContent = bloques.map((bloque) => {
        const dia = dias.find((item) => item.codigo === bloque.dia);
        return `${dia.nombre}, ${formatearRangoHorario(bloque.inicio, bloque.fin)}`;
      }).join(" · ");
      dialogo.querySelector("[data-dialog-room]").textContent = bloques.map((bloque) => bloque.aula).join(", ");
      dialogo.showModal();
    });
  });
  dialogo.querySelector("[data-dialog-close]").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("cancel", (evento) => {
    evento.preventDefault();
    dialogo.close();
  });
  dialogo.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && dialogo.open) dialogo.close();
  });
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });

  const selectorPeriodo = contenedor.querySelector("#period-select");
  selectorPeriodo.addEventListener("change", () => {
    const periodoDisponible = selectorPeriodo.value === periodoActual;
    contenedor.querySelector("#schedule-table-wrap").hidden = !periodoDisponible;
    contenedor.querySelector("#period-notice").hidden = periodoDisponible;
  });
  contenedor.querySelector("#pdf-button").addEventListener("click", () => window.print());
}
