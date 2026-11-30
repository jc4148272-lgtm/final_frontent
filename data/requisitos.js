export const cursosRequisitoGrado = [
  { tipo: "Ajedrez", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 16, inscritos: 0, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." },
  { tipo: "Atletismo", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 40, inscritos: 1, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." },
  { tipo: "Baloncesto", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 40, inscritos: 0, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." },
  { tipo: "Danza", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 40, inscritos: 3, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." },
  { tipo: "Guitarra", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 12, inscritos: 0, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." },
  { tipo: "Nivelación Deporte Formativo - Mocoa", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 30, inscritos: 28, inscripcion: "10 de ago al 10 de ago", fechas: "Las inscripciones son del 2026-08-10 al 2026-08-10." },
  { tipo: "Piano", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 8, inscritos: 0, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." },
  { tipo: "Tenis de mesa", sede: "Mocoa", grupo: "A", periodo: "2026-2", docente: "MAICON FREYDER CASANOVA RUEDA", cupos: 16, inscritos: 3, inscripcion: "6 de ago al 9 de ago", fechas: "Las inscripciones son del 2026-08-06 al 2026-08-09." }
];

export const requisitosMatricula = {
  periodo: "2026-2",
  fechaCierre: "26 ago 2026",
  estadoGeneral: "Aprobado",
  documentos: "Los documentos deben ser PDF (la foto del carné, JPG o PNG) de hasta 1.5 MB. Si algo es rechazado, verás la observación y podrás cargarlo de nuevo.",
  requisitos: [
    {
      nombre: "REGISTRO DE MATERIAS (Firmado)",
      obligatorio: true,
      estado: "Aprobado",
      detalle: "Cargado en el sistema anterior",
      ayuda: "Registro de las materias matriculadas, firmado por el estudiante."
    },
    {
      nombre: "RECIBO DE PAGO POR DERECHOS DE MATRICULA Y COMPLEMENTARIOS (CONSIGNACION DEL BANCO, Requiere sello de tesoreria si fue cancelado en un banco diferente a BBVA o Pago en Línea)",
      obligatorio: true,
      estado: "Aprobado",
      documento: "Ver documento"
    },
    {
      nombre: "PAZ Y SALVO DEL SEMESTRE ANTERIOR - NO OBLIGATORIO PARA REINGRESOS.",
      obligatorio: true,
      estado: "Aprobado",
      detalle: "Cargado en el sistema anterior",
      ayuda: "Paz y salvo institucional del semestre inmediatamente anterior."
    },
    {
      nombre: "OTROS (REQUISITO NO OBLIGATORIO)",
      obligatorio: false,
      estado: "Sin cargar"
    }
  ]
};
