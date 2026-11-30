import { estadoHorasSociales } from "../../data/horasSociales.js";

export function render(contenedor) {
  const faltantes = Math.max(estadoHorasSociales.horasRequeridas - estadoHorasSociales.horasAcumuladas, 0);
  const filas = estadoHorasSociales.propuestas.map((propuesta) => `
    <tr>
      <td><strong>${propuesta.titulo}</strong><small>${propuesta.periodo} · ${propuesta.programa.toLocaleUpperCase("es-CO")}</small></td>
      <td><strong>${propuesta.supervisor.toLocaleUpperCase("es-CO")}</strong><small>${propuesta.correo}</small></td>
      <td><strong>${propuesta.horas}</strong></td>
      <td><strong>${propuesta.estado}</strong><small>${propuesta.detalle}</small></td>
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
    </section>
    <section class="social-proposals"><h2>MIS PROPUESTAS</h2>
      <div class="table-wrap"><table><caption class="sr-only">Mis propuestas de horas sociales</caption>
        <thead><tr><th>Propuesta</th><th>Supervisor</th><th>Horas</th><th>Estado</th></tr></thead><tbody>${filas}</tbody>
      </table></div>
    </section>`;
}
