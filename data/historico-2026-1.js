const cursos = [
  { codigo: "TD501", nombre: "Arquitectura de Software", creditos: 3, horasSemana: 4, docente: "MARCELA BENAVIDES", color: "proyecto" },
  { codigo: "TD502", nombre: "Bases de Datos II", creditos: 3, horasSemana: 4, docente: "CARLOS MENA", color: "metodologia" },
  { codigo: "TD503", nombre: "Programación Backend", creditos: 3, horasSemana: 4, docente: "ANDREA CHAMORRO", color: "frontend" },
  { codigo: "TD504", nombre: "Ingeniería de Requisitos", creditos: 2, horasSemana: 3, docente: "PAOLA MUÑOZ", color: "telematica" },
  { codigo: "TD505", nombre: "Gestión de Proyectos TI", creditos: 2, horasSemana: 3, docente: "JULIÁN ORTIZ", color: "profesional" },
  { codigo: "TD506", nombre: "Electiva de Profundización II", creditos: 2, horasSemana: 2, docente: "LINA ROSERO", color: "complementaria" }
];

const notasPorCodigo = {
  TD501: { primerParcial: "4.0", segundoParcial: "4.2", examenFinal: "4.5", acumulado: "4.2", faltas: 0, estado: "Aprobada" },
  TD502: { primerParcial: "3.8", segundoParcial: "4.0", examenFinal: "4.2", acumulado: "4.0", faltas: 1, estado: "Aprobada" },
  TD503: { primerParcial: "4.2", segundoParcial: "3.9", examenFinal: "4.0", acumulado: "4.0", faltas: 0, estado: "Aprobada" },
  TD504: { primerParcial: "3.6", segundoParcial: "3.8", examenFinal: "3.9", acumulado: "3.8", faltas: 2, estado: "Aprobada" },
  TD505: { primerParcial: "4.4", segundoParcial: "4.1", examenFinal: "4.3", acumulado: "4.3", faltas: 0, estado: "Aprobada" },
  TD506: { primerParcial: "4.0", segundoParcial: "4.5", examenFinal: "4.6", acumulado: "4.4", faltas: 0, estado: "Aprobada" }
};

export const datosHistoricos2026_1 = {
  cursos,
  bloquesHorario: [
    { dia: "lunes", codigoCurso: "TD501", inicio: "18:30", fin: "20:30", aula: "Salón A-03", aulaCorta: "A-03" },
    { dia: "martes", codigoCurso: "TD502", inicio: "18:30", fin: "20:30", aula: "Salón B-02", aulaCorta: "B-02" },
    { dia: "miercoles", codigoCurso: "TD503", inicio: "18:30", fin: "20:30", aula: "Laboratorio C-01", aulaCorta: "Lab. C-01" },
    { dia: "jueves", codigoCurso: "TD504", inicio: "18:30", fin: "20:30", aula: "Salón A-05", aulaCorta: "A-05" },
    { dia: "viernes", codigoCurso: "TD505", inicio: "18:30", fin: "20:30", aula: "Salón C-03", aulaCorta: "C-03" },
    { dia: "sabado", codigoCurso: "TD506", inicio: "08:00", fin: "12:00", aula: "Salón B-04", aulaCorta: "B-04" }
  ],
  notas: cursos.map((curso) => ({ ...curso, ...notasPorCodigo[curso.codigo] }))
};
