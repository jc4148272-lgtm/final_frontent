import { icono } from "./icons.js";
import { estudiante } from "../../data/estudiante.js";

const enlaces = [
  { etiqueta: "Plan de estudios", ruta: "/plan", icono: "plan" },
  { etiqueta: "Notas y boletín", ruta: "/notas", icono: "chart" },
  { etiqueta: "Cursos requisito para grado", ruta: "/cursos-grado", icono: "graduation" },
  { etiqueta: "Actividades de Bienestar", ruta: "/bienestar", icono: "heart" },
  { etiqueta: "Propuestas de grado", ruta: "/propuesta-grado", icono: "edit" },
  { etiqueta: "Horas sociales", ruta: "/horas-sociales", icono: "hands" }
];

const servicios = [
  { etiqueta: "Solicitudes", ruta: "/servicios/solicitudes", icono: "mail" },
  { etiqueta: "Paz y Salvo", ruta: "/servicios/paz-y-salvo", icono: "check" }
];

export function renderNavigation(rutaActual) {
  const iniciales = estudiante.nombre.trim().split(/\s+/).slice(0, 2).map((nombre) => nombre[0]).join("");
  const enlace = ({ etiqueta, ruta, icono }) => `
    <li><a class="nav-link" href="#${ruta}" data-route="${ruta}" ${ruta === rutaActual ? 'aria-current="page"' : ""}>
      ${icono ? `<span class="nav-icon">${iconoSvg(icono)}</span>` : ""}<span class="nav-text">${etiqueta}</span>
    </a></li>`;
  const pronto = (etiqueta, ruta, icono) => `
    <li><a class="nav-link nav-link-soon" href="#${ruta}" data-route="${ruta}" title="Módulo próximamente disponible" aria-label="${etiqueta}. Módulo próximamente disponible" aria-disabled="true" ${ruta === rutaActual ? 'aria-current="page"' : ""}>
      ${icono ? `<span class="nav-icon">${iconoSvg(icono)}</span>` : ""}<span class="nav-text">${etiqueta}</span><span class="soon-badge">Pronto</span>
    </a></li>`;
  const iconoSvg = (nombre) => icono(nombre, "nav-svg");
  const submenuExpandido = rutaActual === "/matricula" || rutaActual === "/reg-unidades-horario";
  const serviciosExpandido = rutaActual.startsWith("/servicios/");

  return `
    <div class="brand">
      <img class="brand-logo" src="assets/uni-putumayo-logo.png" alt="UNI PUTUMAYO — Institución Universitaria del Putumayo">
      <button class="sidebar-collapse icon-button" id="sidebar-collapse" type="button" aria-label="Cerrar menú" title="Cerrar menú">${icono("back", "icon")}</button>
      <button class="sidebar-close icon-button" id="sidebar-close" type="button" aria-label="Cerrar menú">${icono("close", "icon")}</button>
    </div>
    <div class="sidebar-profile">
      <span class="avatar">${iniciales}</span>
      <span class="sidebar-profile-copy"><strong>${estudiante.nombre}</strong><small>${estudiante.codigo}</small></span>
    </div>
    <nav aria-label="Menú del estudiante">
      <ul class="nav-list">
        ${enlace({ etiqueta: "Inicio", ruta: "/inicio", icono: "home" })}
        <li class="nav-dropdown">
          <button class="nav-group-toggle" type="button" data-menu-toggle="matricula" aria-expanded="${submenuExpandido}" aria-controls="matricula-submenu">
            <span class="nav-icon">${icono("task", "nav-svg")}</span><span class="nav-text">Matrícula</span>${icono("chevron", "nav-chevron")}
          </button>
          <ul class="nav-submenu" id="matricula-submenu" ${submenuExpandido ? "" : "hidden"}>
            ${enlace({ etiqueta: "Requisitos de matrícula", ruta: "/matricula" })}
            ${pronto("Registro de unidades y horario", "/reg-unidades-horario", "calendar")}
          </ul>
        </li>
        ${enlaces.map(enlace).join("")}
        <li class="nav-dropdown">
          <button class="nav-group-toggle" type="button" data-menu-toggle="servicios" aria-expanded="${serviciosExpandido}" aria-controls="servicios-submenu">
            <span class="nav-icon">${icono("settings", "nav-svg")}</span><span class="nav-text">Servicios en Línea</span>${icono("chevron", "nav-chevron")}
          </button>
          <ul class="nav-submenu" id="servicios-submenu" ${serviciosExpandido ? "" : "hidden"}>${servicios.map((item) => enlace({ ...item, icono: null })).join("")}</ul>
        </li>
      </ul>
    </nav>
    <footer class="sidebar-bottom">SIGEDIN Académico · v2.25.0<br>Institución Universitaria del Putumayo<small><u>Developed by Nicolas Jurado</u></small></footer>`;
}
