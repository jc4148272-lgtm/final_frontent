import { estudiante } from "../../data/estudiante.js";
import { actividadesBienestar } from "../../data/convocatorias.js";

export function render(contenedor) {
  const tarjetas = actividadesBienestar.length
    ? actividadesBienestar.map((actividad) => `<article class="wellness-item"><h3>${actividad.titulo}</h3><p>${actividad.descripcion}</p></article>`).join("")
    : `<p class="wellness-empty">No hay actividades programadas para tu sede en el periodo activo.</p>`;
  contenedor.innerHTML = `
    <p class="wellness-intro">Inscríbete en las actividades formativas y lúdicas de Bienestar Universitario de tu sede. Puedes cancelar tu inscripción cuando quieras, salvo en las que ya cumpliste.</p>
    <section class="wellness-section"><h2>ACTIVIDADES DE ${estudiante.sede.toLocaleUpperCase("es-CO")}</h2><div>${tarjetas}</div></section>`;
}
