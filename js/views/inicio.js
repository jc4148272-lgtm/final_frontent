import { cursosSemestre } from "../../data/cursos.js";
import { estudiante } from "../../data/estudiante.js";
import { bloquesHorario, dias, formatearRangoHorario, franjas } from "../../data/horario.js";
import { datosHistoricos2026_1 } from "../../data/historico-2026-1.js";
import { notasSemestre } from "../../data/notas.js";
import { periodoActual, periodos } from "../../data/periodos.js";
import { store } from "../store.js";
import { icono } from "../components/icons.js";
import { mostrarAviso } from "../components/ui.js";

function saludoPorHora() {
  const hora = new Date().getHours();
  if (hora < 12 && hora >= 5) return "Buenos días";
  if (hora < 19 && hora >= 12) return "Buenas tardes";
  return "Buenas noches";
}

function abreviarDocente(nombre) {
  const nombres = nombre.trim().split(/\s+/);
  const apellido = nombres[nombres.length - 1].toLocaleLowerCase("es-CO");
  return `${nombres[0].replace(/\.$/, "")[0]}. ${apellido[0].toLocaleUpperCase("es-CO")}${apellido.slice(1)}`;
}

function datosParaPeriodo(periodo) {
  if (periodo === periodoActual) return { cursos: cursosSemestre, bloquesHorario, notas: notasSemestre };
  if (periodo === "2026-1") return datosHistoricos2026_1;
  return null;
}

function crearCeldaHorario(dia, franja, indiceFranja, bloquesDia, cursosPorCodigo) {
  const bloque = bloquesDia.find((item) => item.inicio === franja.inicio);
  if (bloque) {
    const curso = cursosPorCodigo.get(bloque.codigoCurso);
    const rowspan = franjas.filter((item) => item.inicio >= bloque.inicio && item.inicio < bloque.fin).length;
    return `<td class="schedule-cell schedule-cell-filled" rowspan="${rowspan}">
      <button class="schedule-course" type="button" data-course-code="${curso.codigo}" data-color="${curso.color}"
        aria-label="Ver detalle de ${curso.nombre}, ${dia.nombre}, ${bloque.inicio} a ${bloque.fin}">
        <strong>${curso.nombre}</strong>
        <span class="schedule-course-compact">${abreviarDocente(curso.docente)} · ${bloque.aulaCorta}</span>
        <span class="schedule-print-details">${curso.docente} · ${bloque.aula}</span>
      </button>
    </td>`;
  }
  const ocupado = bloquesDia.some((item) => item.inicio < franja.inicio && item.fin > franja.inicio);
  const celdasGrises = dia.indice >= 1 && dia.indice < 6
    && ["19:30", "20:45", "21:45"].includes(franja.inicio);
  return ocupado ? "" : `<td class="schedule-cell${celdasGrises ? " schedule-cell-empty-muted" : ""}" data-slot="${dia.codigo}-${indiceFranja}"></td>`;
}

function crearFilasHorario(diasTabla, bloquesPeriodo, cursosPeriodo) {
  const cursosPorCodigo = new Map(cursosPeriodo.map((curso) => [curso.codigo, curso]));
  return franjas.map((franja, indiceFranja) => `
    <tr>
      <th scope="row">${franja.etiqueta}</th>
      ${diasTabla.map((dia) => crearCeldaHorario(
        dia,
        franja,
        indiceFranja,
        bloquesPeriodo.filter((bloque) => bloque.dia === dia.codigo),
        cursosPorCodigo
      )).join("")}
    </tr>`).join("");
}

function crearFilaTooltip(tipoIcono, texto) {
  const fila = document.createElement("div");
  fila.className = "schedule-hovercard-row";
  fila.innerHTML = icono(tipoIcono, "schedule-hovercard-icon");
  const contenido = document.createElement("span");
  contenido.textContent = texto;
  fila.append(contenido);
  return fila;
}

export function render(contenedor) {
  const diaActual = new Date().getDay();
  const diasTabla = dias.filter((dia) => dia.indice !== 0 || diaActual === 0);
  const periodoSeleccionado = periodos.some((periodo) => periodo.codigo === store.getPeriod())
    ? store.getPeriod()
    : periodoActual;
  let datosPeriodoActivo = datosParaPeriodo(periodoSeleccionado);
  const opcionesPeriodos = periodos.map((periodo) => `
    <option value="${periodo.codigo}" ${periodo.codigo === periodoSeleccionado ? "selected" : ""}>${periodo.codigo}${periodo.estado === "en curso" ? ` · ${periodo.estado}` : ""}</option>
  `).join("");
  contenedor.innerHTML = `
    <section class="card student-welcome" aria-label="Resumen del estudiante">
      <strong class="welcome-greeting">${saludoPorHora()}, ${estudiante.nombre.split(" ")[0]}</strong>
      <div class="student-chips" aria-label="Datos de matrícula">
        <span class="student-chip">${estudiante.programa}</span>
        <span class="student-chip">${estudiante.semestreTexto}</span>
        <span class="student-chip">Grupo ${estudiante.grupo}</span>
        <span class="student-chip">Periodo ${estudiante.periodo}</span>
        <span class="student-chip student-chip-status">${estudiante.estado}</span>
      </div>
    </section>
    <section class="schedule-panel space-before">
      <div class="schedule-print-header">
        <div class="schedule-print-logo"><img src="assets/uni-putumayo-logo.png" alt="UniPutumayo"></div>
        <div class="schedule-print-student">
          <h1>HORARIO DE CLASES · <span id="print-period">${periodoSeleccionado}</span></h1>
          <strong>${estudiante.nombre.toLocaleUpperCase("es-CO")}</strong>
          <p>Documento ${estudiante.codigo} · ${estudiante.programa} · ${estudiante.semestreTexto.toLocaleUpperCase("es-CO")}</p>
        </div>
        <div class="schedule-print-system"><strong>SIGEDIN</strong><span>ACADÉMICO</span></div>
      </div>
      <div class="schedule-toolbar">
        <h2>Horario de clases</h2>
        <div class="schedule-actions">
          <label class="field period-field"><span>Periodo</span>
            <select id="period-select" aria-label="Seleccionar periodo">${opcionesPeriodos}</select>
          </label>
          <button class="btn btn-outline" id="pdf-button" type="button" aria-label="Imprimir horario o guardarlo como PDF">${icono("download", "button-icon")} <span>PDF</span></button>
        </div>
      </div>
      <p class="notice period-notice" id="period-notice" hidden></p>
      <div class="table-wrap schedule-table-wrap" id="schedule-table-wrap">
        <table class="schedule-table">
          <caption class="sr-only">Horario semanal de clases por día y franja horaria</caption>
          <thead><tr><th scope="col">Hora</th>${diasTabla.map((dia) => `
            <th scope="col" class="${dia.indice === diaActual ? "is-today" : ""}">${dia.nombre}${dia.indice === diaActual ? '<span class="schedule-today-indicator"> · hoy</span>' : ""}</th>
          `).join("")}</tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <ul class="schedule-legend" aria-label="Leyenda de materias">
      </ul>
      <p class="schedule-footnote">Selecciona una clase para ver el detalle completo. Las horas seguidas de una misma unidad se muestran unidas.</p>
    </section>
    <div class="schedule-hovercard" id="schedule-hovercard" role="tooltip" hidden></div>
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
        <div><dt>Nota parcial</dt><dd data-dialog-grade></dd></div>
      </dl>
      <button class="btn btn-outline favorite-course-action" type="button" data-course-favorite></button>
    </dialog>`;

  const dialogo = contenedor.querySelector("#course-dialog");
  const cuerpoHorario = contenedor.querySelector(".schedule-table tbody");
  const hovercard = contenedor.querySelector("#schedule-hovercard");
  let botonHovercardActivo;
  let cursoAbierto;
  const ocultarHovercard = () => {
    botonHovercardActivo?.removeAttribute("aria-describedby");
    botonHovercardActivo = null;
    hovercard.hidden = true;
  };
  const ocultarHovercardSiInactivo = (boton) => {
    window.requestAnimationFrame(() => {
      if (botonHovercardActivo !== boton || boton.matches(":hover") || document.activeElement === boton) return;
      ocultarHovercard();
    });
  };
  const mostrarHovercard = (boton) => {
    const curso = datosPeriodoActivo?.cursos.find((item) => item.codigo === boton.dataset.courseCode);
    if (!curso) return;
    const bloques = datosPeriodoActivo.bloquesHorario.filter((item) => item.codigoCurso === curso.codigo);
    const horarios = bloques.map((bloque) => {
      const dia = dias.find((item) => item.codigo === bloque.dia);
      return `${dia.nombre} · ${formatearRangoHorario(bloque.inicio, bloque.fin)}`;
    }).join(" · ");
    const salones = [...new Set(bloques.map((bloque) => bloque.aula))].join(" · ");
    botonHovercardActivo?.removeAttribute("aria-describedby");
    botonHovercardActivo = boton;
    hovercard.replaceChildren();
    const titulo = document.createElement("strong");
    titulo.className = "schedule-hovercard-title";
    titulo.textContent = curso.nombre;
    hovercard.append(titulo, crearFilaTooltip("person", curso.docente), crearFilaTooltip("clock", horarios));
    if (salones) hovercard.append(crearFilaTooltip("pin", salones));
    boton.setAttribute("aria-describedby", hovercard.id);
    hovercard.hidden = false;
    const rect = boton.getBoundingClientRect();
    const margen = 10;
    const izquierda = Math.min(
      Math.max(margen, rect.left + rect.width / 2 - hovercard.offsetWidth / 2),
      window.innerWidth - hovercard.offsetWidth - margen
    );
    const arriba = rect.top - hovercard.offsetHeight - margen;
    hovercard.style.left = `${izquierda}px`;
    hovercard.style.top = `${arriba >= margen ? arriba : Math.min(rect.bottom + margen, window.innerHeight - hovercard.offsetHeight - margen)}px`;
  };

  cuerpoHorario.addEventListener("pointerover", (evento) => {
    const boton = evento.target.closest(".schedule-course");
    if (boton && !boton.contains(evento.relatedTarget)) mostrarHovercard(boton);
  });
  cuerpoHorario.addEventListener("pointerout", (evento) => {
    const boton = evento.target.closest(".schedule-course");
    if (boton && !boton.contains(evento.relatedTarget)) ocultarHovercardSiInactivo(boton);
  });
  cuerpoHorario.addEventListener("focusin", (evento) => {
    const boton = evento.target.closest(".schedule-course");
    if (boton) mostrarHovercard(boton);
  });
  cuerpoHorario.addEventListener("focusout", (evento) => {
    const boton = evento.target.closest(".schedule-course");
    if (boton) ocultarHovercardSiInactivo(boton);
  });
  window.addEventListener("scroll", ocultarHovercard, true);
  window.addEventListener("resize", ocultarHovercard);

  const actualizarEstadoFavorita = () => {
    const favorita = store.getFavorites().includes(cursoAbierto.codigo);
    const boton = dialogo.querySelector("[data-course-favorite]");
    boton.setAttribute("aria-pressed", String(favorita));
    boton.textContent = favorita ? "Quitar de favoritas" : "Agregar a favoritas";
  };
  cuerpoHorario.addEventListener("click", (evento) => {
    const boton = evento.target.closest(".schedule-course");
    if (!boton) return;
    ocultarHovercard();
    cursoAbierto = datosPeriodoActivo.cursos.find((item) => item.codigo === boton.dataset.courseCode);
    const bloques = datosPeriodoActivo.bloquesHorario.filter((item) => item.codigoCurso === cursoAbierto.codigo);
    const nota = datosPeriodoActivo.notas.find((item) => item.codigo === cursoAbierto.codigo);
    dialogo.querySelector("[data-dialog-code]").textContent = cursoAbierto.codigo;
    dialogo.querySelector("[data-dialog-title]").textContent = cursoAbierto.nombre;
    dialogo.querySelector("[data-dialog-teacher]").textContent = cursoAbierto.docente;
    dialogo.querySelector("[data-dialog-credits]").textContent = String(cursoAbierto.creditos);
    dialogo.querySelector("[data-dialog-hours]").textContent = `${cursoAbierto.horasSemana} h`;
    dialogo.querySelector("[data-dialog-schedule]").textContent = bloques.map((bloque) => {
      const dia = dias.find((item) => item.codigo === bloque.dia);
      return `${dia.nombre}, ${formatearRangoHorario(bloque.inicio, bloque.fin)}`;
    }).join(" · ");
    dialogo.querySelector("[data-dialog-room]").textContent = bloques.map((bloque) => bloque.aula).join(", ");
    dialogo.querySelector("[data-dialog-grade]").textContent = nota?.acumulado || "Sin nota registrada";
    actualizarEstadoFavorita();
    dialogo.showModal();
  });
  dialogo.querySelector("[data-course-favorite]").addEventListener("click", () => {
    const eraFavorita = store.getFavorites().includes(cursoAbierto.codigo);
    store.toggleFavorite(cursoAbierto.codigo);
    if (store.getFavorites().includes(cursoAbierto.codigo) === eraFavorita) {
      mostrarAviso("No fue posible guardar la materia favorita en este navegador.");
      return;
    }
    actualizarEstadoFavorita();
  });
  dialogo.querySelector("[data-dialog-close]").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("cancel", (evento) => {
    evento.preventDefault();
    dialogo.close();
  });
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });

  const selectorPeriodo = contenedor.querySelector("#period-select");
  const avisoPeriodo = contenedor.querySelector("#period-notice");
  const tabla = contenedor.querySelector("#schedule-table-wrap");
  const leyenda = contenedor.querySelector(".schedule-legend");
  const actualizarPeriodo = () => {
    datosPeriodoActivo = datosParaPeriodo(selectorPeriodo.value);
    contenedor.querySelector("#print-period").textContent = selectorPeriodo.value;
    const periodoDisponible = Boolean(datosPeriodoActivo);
    tabla.hidden = false;
    leyenda.hidden = !periodoDisponible;
    avisoPeriodo.hidden = periodoDisponible;
    avisoPeriodo.textContent = periodoDisponible
      ? ""
      : `No hay horario de demostración cargado para ${selectorPeriodo.value}.`;
    cuerpoHorario.innerHTML = periodoDisponible
      ? crearFilasHorario(diasTabla, datosPeriodoActivo.bloquesHorario, datosPeriodoActivo.cursos)
      : `<tr><td class="schedule-empty-cell" colspan="${diasTabla.length + 1}">Sin horario disponible para este periodo.</td></tr>`;
    leyenda.innerHTML = periodoDisponible
      ? datosPeriodoActivo.cursos.map((curso) => `<li><button class="schedule-legend-item" type="button" data-legend-color="${curso.color}">
          <span class="schedule-swatch" data-color="${curso.color}" aria-hidden="true"></span>${curso.nombre}
        </button></li>`).join("")
      : "";
  };
  selectorPeriodo.addEventListener("change", () => {
    if (store.setPeriod(selectorPeriodo.value)) actualizarPeriodo();
    else mostrarAviso("No fue posible guardar el periodo seleccionado.");
  });
  actualizarPeriodo();

  const asignarResaltado = (color) => {
    contenedor.querySelectorAll(".schedule-course").forEach((clase) => {
      clase.classList.toggle("is-dimmed", Boolean(color) && clase.dataset.color !== color);
      clase.classList.toggle("is-highlighted", Boolean(color) && clase.dataset.color === color);
    });
  };
  leyenda.addEventListener("mouseover", (evento) => {
    const elemento = evento.target.closest("[data-legend-color]");
    if (elemento) asignarResaltado(elemento.dataset.legendColor);
  });
  leyenda.addEventListener("mouseout", (evento) => {
    if (!leyenda.contains(evento.relatedTarget)) asignarResaltado("");
  });
  leyenda.addEventListener("focusin", (evento) => {
    const elemento = evento.target.closest("[data-legend-color]");
    if (elemento) asignarResaltado(elemento.dataset.legendColor);
  });
  leyenda.addEventListener("focusout", (evento) => {
    if (!leyenda.contains(evento.relatedTarget)) asignarResaltado("");
  });
  contenedor.querySelector("#pdf-button").addEventListener("click", () => window.print());
}
