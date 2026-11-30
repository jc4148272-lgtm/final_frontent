import { cursosSemestre } from "./cursos.js";

const notasPorCodigo = {
  EC01: { primerParcial: "4.7", segundoParcial: "4.7", acumulado: "2.8", faltas: 0 },
  TD605: { primerParcial: "4.3", segundoParcial: "4.1", acumulado: "2.5", faltas: 0 },
  TD603: { primerParcial: "3.2", segundoParcial: "3.2", acumulado: "1.9", faltas: 0 },
  TD601: { primerParcial: "4.0", segundoParcial: "4.1", acumulado: "2.4", faltas: 0 },
  TD602: { primerParcial: "3.7", segundoParcial: "3.1", acumulado: "2.0", faltas: 0 },
  TD604: { primerParcial: "2.6", segundoParcial: "4.6", acumulado: "2.2", faltas: 0 }
};

const ordenNotas = ["EC01", "TD605", "TD603", "TD601", "TD602", "TD604"];

export const notasSemestre = [...cursosSemestre]
  .sort((a, b) => ordenNotas.indexOf(a.codigo) - ordenNotas.indexOf(b.codigo))
  .map((curso) => ({
  ...curso,
  ...notasPorCodigo[curso.codigo],
  examenFinal: "—",
  estado: "En curso"
  }));
