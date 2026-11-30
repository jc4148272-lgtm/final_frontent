import { navegar } from "./router.js";
import { store } from "./store.js";
import { estudiante } from "../data/estudiante.js";
import { icono } from "./components/icons.js";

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
document.querySelector("#profile-menu").innerHTML = `<strong>${estudiante.nombre}</strong><span>${estudiante.codigo}</span>`;
const favoriteToggle = document.querySelector("#favorite-toggle");
const favoriteKey = window.location.pathname;
const actualizarFavorito = () => {
  const activo = store.getFavorites().includes(favoriteKey);
  favoriteToggle.setAttribute("aria-pressed", String(activo));
  favoriteToggle.setAttribute("aria-label", activo ? "Quitar de favoritos" : "Agregar a favoritos");
  favoriteToggle.innerHTML = icono("star");
};
actualizarFavorito();
favoriteToggle.addEventListener("click", () => {
  store.toggleFavorite(favoriteKey);
  actualizarFavorito();
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  const tema = root.dataset.theme === "dark" ? "light" : "dark";
  if (store.setTheme(tema)) {
    root.dataset.theme = tema;
    document.querySelector("#theme-toggle").innerHTML = icono(tema === "dark" ? "sun" : "moon");
  }
});

const sidebar = document.querySelector("#sidebar");
const backdrop = document.querySelector("#sidebar-backdrop");
const menuToggle = document.querySelector("#menu-toggle");
const profileToggle = document.querySelector("#profile-toggle");
const profileMenu = document.querySelector("#profile-menu");

function cerrarMenu() {
  sidebar.classList.remove("is-open");
  backdrop.classList.remove("is-visible");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
}

menuToggle.addEventListener("click", () => {
  const abierto = sidebar.classList.toggle("is-open");
  backdrop.classList.toggle("is-visible", abierto);
  menuToggle.setAttribute("aria-expanded", String(abierto));
  menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});
backdrop.addEventListener("click", cerrarMenu);
sidebar.addEventListener("click", (evento) => {
  const botonColapsar = evento.target.closest("#sidebar-collapse");
  if (botonColapsar) {
    const colapsado = sidebar.classList.toggle("is-collapsed");
    document.querySelector("#app-shell").classList.toggle("is-collapsed", colapsado);
    botonColapsar.setAttribute("aria-label", colapsado ? "Expandir menú" : "Contraer menú");
    botonColapsar.setAttribute("title", colapsado ? "Expandir menú" : "Contraer menú");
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
  if (evento.target.closest("a")) cerrarMenu();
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
  }
});
window.addEventListener("hashchange", navegar);

if (!window.location.hash) window.location.hash = "#/inicio";
else navegar();
