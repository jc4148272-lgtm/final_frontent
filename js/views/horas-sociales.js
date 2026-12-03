import { estadoHorasSociales } from "../../data/horasSociales.js";
import { icono } from "../components/icons.js";
import { formatoTexto } from "../components/ui.js";

export function render(contenedor) {
  const faltantes = Math.max(estadoHorasSociales.horasRequeridas - estadoHorasSociales.horasAcumuladas, 0);
  const filas = estadoHorasSociales.propuestas.map((propuesta) => `
    <tr>
      <td><strong>${propuesta.titulo}</strong><small>${propuesta.periodo} · ${propuesta.programa.toLocaleUpperCase("es-CO")}</small></td>
      <td><strong>${propuesta.supervisor.toLocaleUpperCase("es-CO")}</strong><small>${propuesta.correo}</small></td>
      <td><strong>${propuesta.horas}</strong></td>
      <td><small>${propuesta.horas} horas propuestas</small></td>
      <td><button class="btn btn-outline btn-small" type="button" data-social-detail="${formatoTexto(propuesta.titulo)}">Ver detalle</button></td>
    </tr>`).join("");
  contenedor.innerHTML = `
    <p class="social-intro">Tus participaciones en propuestas de horas sociales del Ciecyt. Las horas cuentan cuando cumples tu parte y el Ciecyt finaliza la propuesta.</p>
    <section class="social-program">
      <h2>${estadoHorasSociales.programa.toLocaleUpperCase("es-CO")}</h2>
      <p>TECNOLOGICO · SNIES ${estadoHorasSociales.snies}</p>
      <strong>${estadoHorasSociales.horasAcumuladas} de ${estadoHorasSociales.horasRequeridas} horas <span>· Faltan ${faltantes} horas</span></strong>
      <div class="progress-track" role="progressbar" aria-label="Horas sociales completadas" aria-valuenow="${estadoHorasSociales.horasAcumuladas}" aria-valuemin="0" aria-valuemax="${estadoHorasSociales.horasRequeridas}">
        <div class="progress-fill" style="--progress:${estadoHorasSociales.horasRequeridas ? estadoHorasSociales.horasAcumuladas / estadoHorasSociales.horasRequeridas * 100 : 0}%"></div>
      </div>
      <span class="status-pill status-pending">${estadoHorasSociales.propuestas[0].estado}</span>
    </section>
    <section class="social-proposals"><h2>MIS PROPUESTAS</h2>
      <div class="table-wrap"><table><caption class="sr-only">Mis propuestas de horas sociales</caption>
        <thead><tr><th>Propuesta</th><th>Supervisor</th><th>Horas</th><th>Detalle</th></tr></thead><tbody>${filas}</tbody>
      </table></div>
    </section>
    <dialog class="course-dialog social-dialog" id="social-dialog" aria-labelledby="social-dialog-title">
      <div class="dialog-heading"><div><span class="eyebrow">Horas sociales</span><h2 id="social-dialog-title"></h2></div>
        <button class="icon-button" id="close-social" type="button" aria-label="Cerrar detalle">${icono("close")}</button>
      </div><p id="social-description"></p>
    </dialog>`;
  const dialogo = contenedor.querySelector("#social-dialog");
  contenedor.querySelectorAll("[data-social-detail]").forEach((boton, indice) => {
    boton.addEventListener("click", () => {
      const propuesta = estadoHorasSociales.propuestas[indice];
      dialogo.querySelector("#social-dialog-title").textContent = propuesta.titulo;
      dialogo.querySelector("#social-description").textContent = `${propuesta.detalle} Supervisor: ${propuesta.supervisor}. ${propuesta.horas} horas propuestas para ${propuesta.periodo}.`;
      dialogo.showModal();
    });
  });
  contenedor.querySelector("#close-social").addEventListener("click", () => dialogo.close());
}
