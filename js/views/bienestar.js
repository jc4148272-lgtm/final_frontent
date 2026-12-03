import { estudiante } from "../../data/estudiante.js";
import { actividadesBienestar } from "../../data/convocatorias.js";
import { formatoTexto } from "../components/ui.js";

export function render(contenedor) {
  const categorias = [...new Set(actividadesBienestar.map((actividad) => actividad.categoria).filter(Boolean))];
  contenedor.innerHTML = `
    <p class="wellness-intro">Inscríbete en las actividades formativas y lúdicas de Bienestar Universitario de tu sede. Puedes cancelar tu inscripción cuando quieras, salvo en las que ya cumpliste.</p>
    <section class="wellness-section"><h2>ACTIVIDADES DE ${estudiante.sede.toLocaleUpperCase("es-CO")}</h2>
      <div class="wellness-filters">
        <label class="field"><span>Buscar actividad</span><input id="wellness-search" type="search" placeholder="Nombre o descripción"></label>
        <label class="field"><span>Tipo</span><select id="wellness-category"><option value="">Todos los tipos</option>${categorias.map((categoria) => `<option>${formatoTexto(categoria)}</option>`).join("")}</select></label>
      </div>
      <div id="wellness-results" aria-live="polite"></div>
    </section>`;
  const resultados = contenedor.querySelector("#wellness-results");
  const actualizar = () => {
    const termino = contenedor.querySelector("#wellness-search").value.trim().toLocaleLowerCase("es-CO");
    const categoria = contenedor.querySelector("#wellness-category").value;
    const actividades = actividadesBienestar.filter((actividad) =>
      (!categoria || actividad.categoria === categoria)
      && (!termino || `${actividad.titulo} ${actividad.descripcion}`.toLocaleLowerCase("es-CO").includes(termino))
    );
    resultados.innerHTML = actividades.length
      ? actividades.map((actividad) => `<article class="wellness-item"><h3>${formatoTexto(actividad.titulo)}</h3><p>${formatoTexto(actividad.descripcion)}</p></article>`).join("")
      : `<p class="wellness-empty">No hay actividades programadas para tu sede y periodo con estos filtros.</p>`;
  };
  contenedor.querySelector("#wellness-search").addEventListener("input", actualizar);
  contenedor.querySelector("#wellness-category").addEventListener("change", actualizar);
  actualizar();
}
