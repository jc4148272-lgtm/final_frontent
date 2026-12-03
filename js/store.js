const PREFIJO = "sigedin-estudiante-";

function leer(clave, valorInicial) {
  try {
    const guardado = localStorage.getItem(PREFIJO + clave);
    return guardado === null ? valorInicial : JSON.parse(guardado);
  } catch (error) {
    console.error("No fue posible leer los datos guardados.", error);
    return valorInicial;
  }
}

function guardar(clave, valor) {
  try {
    localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    console.error("No fue posible guardar los datos.", error);
    return false;
  }
}

export const store = {
  getTheme() { return leer("tema", "dark"); },
  setTheme(tema) { return guardar("tema", tema); },
  getFavorites() { return leer("favoritos", []); },
  toggleFavorite(codigo) {
    const favoritos = this.getFavorites();
    const actualizados = favoritos.includes(codigo)
      ? favoritos.filter((item) => item !== codigo)
      : [...favoritos, codigo];
    return guardar("favoritos", actualizados) ? actualizados : favoritos;
  },
  getPeriod() { return leer("periodo", "2026-2"); },
  setPeriod(periodo) { return guardar("periodo", periodo); },
  getRequests() { return leer("solicitudes", []); },
  addRequest(solicitud) {
    const solicitudes = this.getRequests();
    const actualizadas = [{ ...solicitud, id: Date.now(), fecha: new Date().toLocaleDateString("es-CO"), estado: "Recibida" }, ...solicitudes];
    return guardar("solicitudes", actualizadas) ? actualizadas : solicitudes;
  },
  getEnrollments() { return leer("inscripciones", []); },
  toggleEnrollment(codigo) {
    const inscripciones = this.getEnrollments();
    const actualizadas = inscripciones.includes(codigo)
      ? inscripciones.filter((item) => item !== codigo)
      : [...inscripciones, codigo];
    return guardar("inscripciones", actualizadas) ? actualizadas : inscripciones;
  },
  getProposals() { return leer("propuestas", []); },
  addProposal(propuesta) {
    const propuestas = this.getProposals();
    const actualizadas = [{ ...propuesta, id: Date.now(), fecha: new Date().toLocaleDateString("es-CO"), estado: "Recibida" }, ...propuestas];
    return guardar("propuestas", actualizadas) ? actualizadas : propuestas;
  },
  resetDemo() {
    try {
      Object.keys(localStorage)
        .filter((clave) => clave.startsWith(PREFIJO))
        .forEach((clave) => localStorage.removeItem(clave));
      return true;
    } catch (error) {
      console.error("No fue posible restablecer los datos de demostración.", error);
      return false;
    }
  }
};
