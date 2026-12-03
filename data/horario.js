export const dias = [
  { codigo: "lunes", nombre: "Lunes", indice: 1 },
  { codigo: "martes", nombre: "Martes", indice: 2 },
  { codigo: "miercoles", nombre: "Miércoles", indice: 3 },
  { codigo: "jueves", nombre: "Jueves", indice: 4 },
  { codigo: "viernes", nombre: "Viernes", indice: 5 },
  { codigo: "sabado", nombre: "Sábado", indice: 6 },
  { codigo: "domingo", nombre: "Domingo", indice: 0 }
];

export const franjas = [
  { inicio: "08:00", fin: "09:00", etiqueta: "8:00 – 9:00 a. m." },
  { inicio: "09:00", fin: "10:00", etiqueta: "9:00 – 10:00 a. m." },
  { inicio: "10:00", fin: "11:00", etiqueta: "10:00 – 11:00 a. m." },
  { inicio: "11:00", fin: "12:00", etiqueta: "11:00 a. m. – 12:00 p. m." },
  { inicio: "18:30", fin: "19:30", etiqueta: "6:30 – 7:30 p. m." },
  { inicio: "19:30", fin: "20:30", etiqueta: "7:30 – 8:30 p. m." },
  { inicio: "20:45", fin: "21:45", etiqueta: "8:45 – 9:45 p. m." },
  { inicio: "21:45", fin: "22:45", etiqueta: "9:45 – 10:45 p. m." }
];

export const bloquesHorario = [
  { dia: "lunes", codigoCurso: "TD602", inicio: "18:30", fin: "20:30", aula: "Salón A-01", aulaCorta: "A-01" },
  { dia: "martes", codigoCurso: "TD603", inicio: "18:30", fin: "20:30", aula: "Salón A-02", aulaCorta: "A-02" },
  { dia: "miercoles", codigoCurso: "TD603", inicio: "18:30", fin: "20:30", aula: "Salón A-02", aulaCorta: "A-02" },
  { dia: "jueves", codigoCurso: "TD604", inicio: "18:30", fin: "20:30", aula: "Salón B-03", aulaCorta: "B-03" },
  { dia: "viernes", codigoCurso: "TD601", inicio: "18:30", fin: "20:30", aula: "Laboratorio A-04", aulaCorta: "Lab. A-04" },
  { dia: "miercoles", codigoCurso: "EC01", inicio: "20:45", fin: "22:45", aula: "Salón B-01", aulaCorta: "B-01" },
  { dia: "sabado", codigoCurso: "TD605", inicio: "08:00", fin: "12:00", aula: "Salón C-02", aulaCorta: "C-02" }
];

export function formatearRangoHorario(inicio, fin) {
  const formatearHora = (valor) => {
    const [hora, minutos] = valor.split(":").map(Number);
    const sufijo = hora < 12 ? "a. m." : "p. m.";
    const horaDoce = hora % 12 || 12;
    return { texto: `${horaDoce}:${String(minutos).padStart(2, "0")}`, sufijo };
  };
  const horaInicio = formatearHora(inicio);
  const horaFin = formatearHora(fin);
  if (horaInicio.sufijo === horaFin.sufijo) {
    return `${horaInicio.texto} – ${horaFin.texto} ${horaFin.sufijo}`;
  }
  return `${horaInicio.texto} ${horaInicio.sufijo} – ${horaFin.texto} ${horaFin.sufijo}`;
}
