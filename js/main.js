import { navegar } from "./router.js";
import { store } from "./store.js";
import { estudiante } from "../data/estudiante.js";
import { cursosSemestre } from "../data/cursos.js";
import { icono } from "./components/icons.js";
import { formatoTexto, mostrarAviso } from "./components/ui.js";

const root = document.documentElement;
const temaGuardado = store.getTheme();
root.dataset.theme = temaGuardado === "light" ? "light" : "dark";
document.querySelector("#student-name").textContent = estudiante.nombre;
document.querySelector("#student-code").textContent = estudiante.codigo;
const nombres = estudiante.nombre.trim().split(/\s+/);
document.querySelector("#student-avatar").textContent = `${nombres[0][0]}${nombres[1][0]}`;
document.querySelector("#theme-toggle").innerHTML = icono(temaGuardado === "dark" ? "sun" : "moon");
document.querySelector("#menu-toggle").innerHTML = icono("menu");
document.querySelector("#profile-chevron").innerHTML = icono("chevron");
const profileMenu = document.querySelector("#profile-menu");
profileMenu.innerHTML = `
  <div class="profile-menu-list">
    <button class="profile-menu-item" type="button" data-profile-action="my-data"><span class="profile-menu-icon">${icono("person", "icon")}</span><span>Mis datos</span></button>
    <button class="profile-menu-item" type="button" data-profile-action="card"><span class="profile-menu-icon">${icono("card", "icon")}</span><span>Carnet</span></button>
    <button class="profile-menu-item" type="button" data-profile-action="calendar"><span class="profile-menu-icon">${icono("calendar", "icon")}</span><span>Calendario académico</span></button>
    <button class="profile-menu-item" type="button" data-profile-action="library" title="Módulo próximamente disponible" disabled><span class="profile-menu-icon">${icono("book", "icon")}</span><span>Biblioteca</span><span class="profile-menu-badge">Pronto</span></button>
    <button class="profile-menu-item" type="button" data-profile-action="moodle"><span class="profile-menu-icon">${icono("globe", "icon")}</span><span>Moodle</span>${icono("external", "profile-menu-external")}</button>
    <button class="profile-menu-item" type="button" data-profile-action="evaluation"><span class="profile-menu-icon">${icono("star", "icon")}</span><span>Evaluación institucional</span>${icono("external", "profile-menu-external")}</button>
    <div class="profile-menu-divider" role="separator"></div>
    <button class="profile-menu-item profile-menu-update" type="button" data-profile-action="update"><span class="profile-menu-icon">${icono("refresh", "icon")}</span><span><strong>Actualizar la aplicación</strong><small>Borra los datos de demostración y recarga</small></span></button>
    <button class="profile-menu-item" type="button" data-profile-action="logout"><span class="profile-menu-icon">${icono("logout", "icon")}</span><span>Salir</span></button>
  </div>`;
const feedbackToggle = document.querySelector("#feedback-toggle");
const feedbackDialog = document.querySelector("#feedback-dialog");
const feedbackForm = document.querySelector("#feedback-form");
const favoritesDialog = document.querySelector("#favorites-dialog");
const profileInfoDialog = document.querySelector("#profile-info-dialog");
feedbackToggle.innerHTML = icono("star");
feedbackForm.querySelectorAll(".feedback-rating label span").forEach((estrella) => {
  estrella.innerHTML = icono("star", "icon");
});
document.querySelector("#close-favorites").innerHTML = icono("close");
document.querySelector("#close-feedback").innerHTML = icono("close");
document.querySelector("#close-profile-info").innerHTML = icono("close");
feedbackToggle.addEventListener("click", () => feedbackDialog.showModal());
function mostrarFavoritas() {
  const favoritas = store.getFavorites();
  const cursos = cursosSemestre.filter((curso) => favoritas.includes(curso.codigo));
  document.querySelector("#favorites-list").innerHTML = cursos.length
    ? `<ul class="favorites-list">${cursos.map((curso) => `<li><a href="#/inicio" data-favorite-course="${formatoTexto(curso.codigo)}"><strong>${formatoTexto(curso.nombre)}</strong><span>${formatoTexto(curso.codigo)}</span></a></li>`).join("")}</ul>`
    : `<p class="empty-state">Aún no tienes materias favoritas. Agrégalas desde el detalle de una clase del horario.</p>`;
  favoritesDialog.showModal();
}
document.querySelector("#open-favorites-from-profile").addEventListener("click", () => {
  profileInfoDialog.close();
  mostrarFavoritas();
});
document.querySelector("#close-favorites").addEventListener("click", () => favoritesDialog.close());
document.querySelector("#close-feedback").addEventListener("click", () => feedbackDialog.close());
document.querySelector("#close-profile-info").addEventListener("click", () => profileInfoDialog.close());
document.querySelector("#cancel-feedback").addEventListener("click", () => feedbackDialog.close());
feedbackDialog.addEventListener("click", (evento) => {
  if (evento.target === feedbackDialog) feedbackDialog.close();
});
const valoraciones = { 1: "Mala", 2: "Regular", 3: "Aceptable", 4: "Buena", 5: "Excelente" };
const valoracion = feedbackForm.querySelector("#feedback-rating-label");
const botonEnviarFeedback = feedbackForm.querySelector("#send-feedback");
feedbackForm.querySelectorAll('input[name="feedback-rating"]').forEach((entrada) => {
  entrada.addEventListener("change", () => {
    valoracion.textContent = valoraciones[entrada.value];
    botonEnviarFeedback.disabled = false;
    feedbackForm.querySelectorAll(".feedback-rating label").forEach((etiqueta) => {
      etiqueta.classList.toggle("is-selected", Number(etiqueta.querySelector("input").value) <= Number(entrada.value));
    });
  });
});
const comentarioFeedback = feedbackForm.querySelector("#feedback-comment");
comentarioFeedback.addEventListener("input", () => {
  feedbackForm.querySelector("#feedback-count").textContent = `${comentarioFeedback.value.length} / 500`;
});
feedbackForm.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!feedbackForm.querySelector('input[name="feedback-rating"]:checked')) return;
  feedbackDialog.close();
  feedbackForm.reset();
  valoracion.textContent = "Selecciona una calificación";
  botonEnviarFeedback.disabled = true;
  comentarioFeedback.dispatchEvent(new Event("input", { bubbles: true }));
  feedbackForm.querySelectorAll(".feedback-rating label").forEach((etiqueta) => etiqueta.classList.remove("is-selected"));
  mostrarAviso("¡Gracias por compartir tu opinión! Esta demostración no envía comentarios al sistema.");
});
document.querySelector("#favorites-list").addEventListener("click", (evento) => {
  const enlace = evento.target.closest("[data-favorite-course]");
  if (!enlace) return;
  favoritesDialog.close();
  const codigo = enlace.dataset.favoriteCourse;
  const abrir = () => {
    const selectorPeriodo = document.querySelector("#period-select");
    if (selectorPeriodo && selectorPeriodo.value !== "2026-2") {
      selectorPeriodo.value = "2026-2";
      selectorPeriodo.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const clase = [...document.querySelectorAll(".schedule-course")].find((item) => item.dataset.courseCode === codigo);
    if (!clase) return false;
    clase.click();
    return true;
  };
  if (abrir()) return;
  let abierto = false;
  const observador = new MutationObserver(() => {
    if (abrir()) {
      abierto = true;
      observador.disconnect();
    }
  });
  observador.observe(document.querySelector("#contenido-principal"), { childList: true, subtree: true });
  window.location.hash = "#/inicio";
  window.setTimeout(() => {
    observador.disconnect();
    if (!abierto && !abrir()) mostrarAviso("No fue posible abrir el detalle de la materia favorita.");
  }, 2000);
});
document.querySelector("#theme-toggle").addEventListener("click", () => {
  const tema = root.dataset.theme === "dark" ? "light" : "dark";
  if (store.setTheme(tema)) {
    root.dataset.theme = tema;
    document.querySelector("#theme-toggle").innerHTML = icono(tema === "dark" ? "sun" : "moon");
  } else {
    mostrarAviso("No fue posible guardar el tema seleccionado.");
  }
});

const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const profileToggle = document.querySelector("#profile-toggle");
const desktopNavigation = window.matchMedia("(min-width: 769px)");

function establecerMenuAbierto(abierto) {
  sidebar.classList.toggle("is-open", abierto);
  document.querySelector("#app-shell").classList.toggle("is-menu-open", abierto);
  menuToggle.setAttribute("aria-expanded", String(abierto));
  menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}

establecerMenuAbierto(desktopNavigation.matches);
if (desktopNavigation.addEventListener) {
  desktopNavigation.addEventListener("change", (evento) => establecerMenuAbierto(evento.matches));
} else {
  desktopNavigation.addListener((evento) => establecerMenuAbierto(evento.matches));
}

const datosPerfil = {
  "my-data": {
    titulo: "Mis datos",
    descripcion: "Información del estudiante registrada en esta demostración.",
    datos: [["Nombre", estudiante.nombre], ["Código", estudiante.codigo], ["Programa", estudiante.programa]]
  },
  card: {
    titulo: "Carnet",
    descripcion: "Carnet institucional de demostración.",
    datos: [["Nombre", estudiante.nombre], ["Código", estudiante.codigo], ["Sede", estudiante.sede]]
  },
  calendar: {
    titulo: "Calendario académico",
    descripcion: "Periodos disponibles en esta demostración.",
    datos: [["Periodo actual", "2026-2 · En curso"], ["Periodo anterior", "2026-1 · Finalizado"]]
  }
};

function mostrarDatosPerfil(accion) {
  const datos = datosPerfil[accion];
  if (!datos) return false;
  document.querySelector("#profile-action-title").textContent = datos.titulo;
  document.querySelector("#profile-action-description").textContent = datos.descripcion;
  const detalle = document.querySelector("#profile-action-details");
  detalle.replaceChildren(...datos.datos.map(([etiqueta, valor]) => {
    const fila = document.createElement("div");
    const termino = document.createElement("dt");
    const descripcion = document.createElement("dd");
    termino.textContent = etiqueta;
    descripcion.textContent = valor;
    fila.append(termino, descripcion);
    return fila;
  }));
  profileInfoDialog.showModal();
  return true;
}

profileMenu.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-profile-action]");
  if (!boton || boton.disabled) return;
  const accion = boton.dataset.profileAction;
  profileToggle.setAttribute("aria-expanded", "false");
  profileMenu.hidden = true;
  if (accion === "update") {
    if (!store.resetDemo()) {
      mostrarAviso("No fue posible restablecer los datos de demostración.");
      return;
    }
    window.location.reload();
  } else if (mostrarDatosPerfil(accion)) {
    return;
  } else if (accion === "moodle" || accion === "evaluation") {
    mostrarAviso("Este enlace externo no está configurado en la demostración.");
  } else if (accion === "logout") {
    mostrarAviso("El cierre de sesión no está disponible en este prototipo local.");
  }
});

function cerrarMenu() {
  establecerMenuAbierto(false);
}

menuToggle.addEventListener("click", () => {
  const abierto = !sidebar.classList.contains("is-open");
  establecerMenuAbierto(abierto);
});
sidebar.addEventListener("click", (evento) => {
  if (evento.target.closest("#sidebar-close")) {
    cerrarMenu();
    return;
  }
  const botonCerrar = evento.target.closest("#sidebar-collapse");
  if (botonCerrar) {
    cerrarMenu();
    return;
  }
  if (evento.target.closest("[data-menu-toggle]")) {
    const boton = evento.target.closest("[data-menu-toggle]");
    const submenu = document.querySelector(`#${boton.getAttribute("aria-controls")}`);
    const expandido = boton.getAttribute("aria-expanded") !== "true";
    boton.setAttribute("aria-expanded", String(expandido));
    submenu.hidden = !expandido;
    return;
  }
});
profileToggle.addEventListener("click", () => {
  const expandido = profileToggle.getAttribute("aria-expanded") !== "true";
  profileToggle.setAttribute("aria-expanded", String(expandido));
  profileMenu.hidden = !expandido;
});
document.addEventListener("click", (evento) => {
  if (!evento.target.closest("#profile-toggle, #profile-menu")) {
    profileToggle.setAttribute("aria-expanded", "false");
    profileMenu.hidden = true;
  }
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    profileToggle.setAttribute("aria-expanded", "false");
    profileMenu.hidden = true;
    cerrarMenu();
  }
});
window.addEventListener("hashchange", navegar);

if (!window.location.hash) window.location.hash = "#/inicio";
else navegar();
