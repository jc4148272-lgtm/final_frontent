const vistas = {
  "/inicio": () => import("./views/inicio.js"),
  "/matricula": () => import("./views/matricula.js"),
  "/reg-unidades-horario": () => import("./views/reg-unidades-horario.js"),
  "/plan": () => import("./views/plan.js"),
  "/notas": () => import("./views/notas.js"),
  "/cursos-grado": () => import("./views/cursos-grado.js"),
  "/bienestar": () => import("./views/bienestar.js"),
  "/propuesta-grado": () => import("./views/propuesta-grado.js"),
  "/horas-sociales": () => import("./views/horas-sociales.js"),
  "/servicios/solicitudes": () => import("./views/solicitudes.js"),
  "/servicios/paz-y-salvo": () => import("./views/paz-y-salvo.js")
};

const titulosVista = {
  "/inicio": "Inicio",
  "/matricula": "Requisitos",
  "/reg-unidades-horario": "Reg. de Unidades y Horario",
  "/plan": "Plan de estudios",
  "/notas": "Notas y boletín",
  "/cursos-grado": "Cursos requisito para grado",
  "/bienestar": "Actividades de Bienestar",
  "/propuesta-grado": "Propuestas de grado",
  "/horas-sociales": "Horas sociales",
  "/servicios/solicitudes": "Solicitudes",
  "/servicios/paz-y-salvo": "Paz y salvo"
};

export function rutaActual() {
  const ruta = window.location.hash.replace(/^#/, "");
  return ruta && ruta !== "/" ? ruta : "/inicio";
}

export async function navegar() {
  const ruta = rutaActual();
  const cargarVista = vistas[ruta];
  const contenedor = document.querySelector("#contenido-principal");
  const navegacion = document.querySelector("#sidebar");

  if (!cargarVista) {
    window.location.hash = "#/inicio";
    return;
  }

  const modulo = await cargarVista();
  await modulo.render(contenedor);
  navegacion.innerHTML = (await import("./components/navigation.js")).renderNavigation(ruta);
  const titulo = titulosVista[ruta];
  const topbar = document.querySelector(".topbar");
  document.querySelector("#view-title").textContent = titulo;
  topbar.dataset.view = ruta.slice(1).replace(/\//g, "-");
  contenedor.dataset.view = ruta.slice(1).replace(/\//g, "-");
  contenedor.focus({ preventScroll: true });
  document.querySelector("#sidebar").classList.remove("is-open");
  document.querySelector("#sidebar-backdrop").classList.remove("is-visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  document.querySelector("#menu-toggle").setAttribute("aria-label", "Abrir menú");
  const botonColapsar = document.querySelector("#sidebar-collapse");
  const colapsado = navegacion.classList.contains("is-collapsed");
  botonColapsar.setAttribute("aria-label", colapsado ? "Expandir menú" : "Contraer menú");
  botonColapsar.setAttribute("title", colapsado ? "Expandir menú" : "Contraer menú");
}
