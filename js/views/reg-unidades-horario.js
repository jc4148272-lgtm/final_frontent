import { icono } from "../components/icons.js";

export function render(contenedor) {
  contenedor.innerHTML = `
    <section class="unavailable-state">
      <span class="unavailable-icon">${icono("edit", "icon")}</span>
      <h2>Registro de unidades y horario</h2>
      <p>Este módulo todavía no está disponible en la nueva versión.<br>Mientras tanto puedes usarlo en el sistema anterior.</p>
      <div class="unavailable-actions"><a class="btn btn-primary" href="#/inicio">Volver al inicio</a><a href="https://sigedin.uniputumayo.edu.co/" target="_blank" rel="noopener noreferrer">Sistema anterior</a></div>
    </section>`;
}
