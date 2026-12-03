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
  "/matricula": "Requisitos de matrícula",
  "/reg-unidades-horario": "Registro de unidades y horario",
  "/plan": "Plan de estudios",
  "/notas": "Notas y boletín",
  "/cursos-grado": "Cursos requisito para grado",
  "/bienestar": "Actividades de Bienestar",
  "/propuesta-grado": "Propuestas de grado",
  "/horas-sociales": "Horas sociales",
  "/servicios/solicitudes": "Solicitudes",
  "/servicios/paz-y-salvo": "Paz y Salvo"
};

const rutasBreadcrumb = {
  "/inicio": ["Inicio"],
  "/matricula": ["Inicio", "Matrícula", "Requisitos de matrícula"],
  "/reg-unidades-horario": ["Inicio", "Matrícula", "Registro de unidades y horario"],
  "/plan": ["Inicio", "Plan de estudios"],
  "/notas": ["Inicio", "Notas y boletín"],
  "/cursos-grado": ["Inicio", "Cursos requisito para grado"],
  "/bienestar": ["Inicio", "Actividades de Bienestar"],
  "/propuesta-grado": ["Inicio", "Propuestas de grado"],
  "/horas-sociales": ["Inicio", "Horas sociales"],
  "/servicios/solicitudes": ["Inicio", "Servicios en Línea", "Solicitudes"],
  "/servicios/paz-y-salvo": ["Inicio", "Servicios en Línea", "Paz y Salvo"]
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
  const migas = rutasBreadcrumb[ruta] || ["Inicio", titulosVista[ruta]];
  contenedor.insertAdjacentHTML("afterbegin", `<nav class="breadcrumbs" aria-label="Migas de pan">${migas.map((miga, indice) =>
    indice === migas.length - 1
      ? `<span aria-current="page">${miga}</span>`
      : `<span>${miga}</span><span class="breadcrumb-separator" aria-hidden="true">/</span>`
  ).join("")}</nav>`);
  navegacion.innerHTML = (await import("./components/navigation.js")).renderNavigation(ruta);
  const titulo = titulosVista[ruta];
  const topbar = document.querySelector(".topbar");
  document.querySelector("#view-title").textContent = titulo;
  document.title = `${titulo} | SIGEDIN Académico`;
  topbar.dataset.view = ruta.slice(1).replace(/\//g, "-");
  contenedor.dataset.view = ruta.slice(1).replace(/\//g, "-");
  contenedor.focus({ preventScroll: true });
}
