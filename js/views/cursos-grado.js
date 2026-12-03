import { cursosRequisitoGrado } from "../../data/requisitos.js";
import { store } from "../store.js";
import { mostrarAviso } from "../components/ui.js";

export function render(contenedor) {
  const sedes = [...new Set(cursosRequisitoGrado.map((curso) => curso.sede))];
  const tipos = [...new Set(cursosRequisitoGrado.map((curso) => curso.tipo))];
  contenedor.innerHTML = `
    <p class="catalog-intro">Inscríbete en los cursos que son requisito para tu grado (inglés, francés, deporte formativo). Al inscribirte quedas «Inscrito»; la matrícula del curso se formaliza después.</p>
    <section class="catalog-section">
      <h2>CURSOS OFERTADOS</h2>
      <div class="catalog-filters">
        <label class="field"><span>Sede</span><select id="course-site">${sedes.map((sede) => `<option value="${sede}">UNIP-${sede.toLocaleUpperCase("es-CO")} - ${sede.toLocaleUpperCase("es-CO")}</option>`).join("")}</select></label>
        <label class="field"><span>Curso</span><select id="course-type"><option value="">Todos los cursos</option>${tipos.map((tipo) => `<option value="${tipo}">${tipo}</option>`).join("")}</select></label>
      </div>
      <div class="table-wrap">
        <table class="course-offerings"><caption class="sr-only">Cursos requisito de grado ofertados</caption>
          <thead><tr><th>Curso y horario</th><th>Docente</th><th>Cupos</th><th>Inscripción</th></tr></thead>
          <tbody id="offerings-list"></tbody>
        </table>
      </div>
      <p class="course-offerings-empty" id="no-offerings" hidden>No hay cursos ofertados para los filtros seleccionados.</p>
    </section>`;

  const lista = contenedor.querySelector("#offerings-list");
  const sede = contenedor.querySelector("#course-site");
  const tipo = contenedor.querySelector("#course-type");
  const actualizar = () => {
    const cursos = cursosRequisitoGrado.filter((curso) => curso.sede === sede.value && (!tipo.value || curso.tipo === tipo.value));
    const inscripciones = store.getEnrollments();
    lista.innerHTML = cursos.map((curso) => `
      <tr>
        <td><strong>${curso.tipo}</strong><small>Grupo ${curso.grupo} · ${curso.periodo}</small></td>
        <td><strong>${curso.docente.toLocaleUpperCase("es-CO")}</strong></td>
        <td><strong>${curso.inscritos + (inscripciones.includes(curso.tipo) ? 1 : 0)} de ${curso.cupos}</strong></td>
        <td><button class="btn ${inscripciones.includes(curso.tipo) ? "btn-outline" : "btn-primary"} btn-small" type="button" data-enrollment="${curso.tipo}" ${!inscripciones.includes(curso.tipo) && curso.inscritos >= curso.cupos ? "disabled title=\"No hay cupos disponibles\"" : ""}>${inscripciones.includes(curso.tipo) ? "Cancelar" : "Inscribirme"}</button><small class="muted-right">${curso.inscripcion}</small></td>
      </tr>`).join("");
    contenedor.querySelector("#no-offerings").hidden = cursos.length > 0;
  };
  lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-enrollment]");
    if (!boton) return;
    const anteriores = store.getEnrollments();
    const actualizadas = store.toggleEnrollment(boton.dataset.enrollment);
    if (actualizadas.length === anteriores.length && actualizadas.every((codigo, indice) => codigo === anteriores[indice])) {
      mostrarAviso("No fue posible guardar el cambio de inscripción en este navegador.");
      return;
    }
    actualizar();
    mostrarAviso(actualizadas.includes(boton.dataset.enrollment) ? "Inscripción registrada en la demostración." : "Inscripción cancelada.");
  });
  sede.addEventListener("change", actualizar);
  tipo.addEventListener("change", actualizar);
  actualizar();
}
