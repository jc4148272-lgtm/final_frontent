import { cursosSemestre } from "./cursos.js";

const aprobadas = (unidades) => unidades.map(([nombre, creditos, nota]) => ({
  nombre, creditos, nota: nota.toFixed(1), estado: "Aprobada"
}));

const ordenSextoSemestre = ["EC01", "TD605", "TD603", "TD601", "TD602", "TD604"];

export const semestresPlan = [
  {
    numero: 1,
    unidades: aprobadas([
      ["Fundamentos de programación", 3, 4.2],
      ["Matemática básica", 2, 4.0],
      ["Comunicación oral y escrita", 2, 4.4],
      ["Fundamentos de software", 2, 4.5],
      ["Herramientas digitales", 2, 4.6],
      ["Cátedra institucional", 2, 4.1]
    ])
  },
  {
    numero: 2,
    unidades: aprobadas([
      ["Programación estructurada", 3, 4.1],
      ["Matemática aplicada", 2, 3.9],
      ["Bases de datos I", 2, 4.0],
      ["Inglés técnico I", 2, 4.3],
      ["Diseño de interfaces", 2, 4.6],
      ["Competencias ciudadanas", 2, 4.4]
    ])
  },
  {
    numero: 3,
    unidades: aprobadas([
      ["Programación orientada a objetos", 3, 4.5],
      ["Estructuras de datos", 3, 4.2],
      ["Requisitos de software", 3, 4.4],
      ["Sistemas operativos", 2, 3.9],
      ["Inglés técnico II", 2, 4.1],
      ["Estadística", 2, 4.2]
    ])
  },
  {
    numero: 4,
    unidades: aprobadas([
      ["Desarrollo web I", 2, 4.6],
      ["Diseño de bases de datos", 2, 4.2],
      ["Análisis de sistemas", 2, 4.4],
      ["Calidad de software", 2, 4.5],
      ["Emprendimiento", 2, 4.7],
      ["Redes de computadores", 2, 4.2],
      ["Inglés técnico III", 2, 4.3],
      ["Electiva complementaria", 1, 4.5]
    ])
  },
  {
    numero: 5,
    unidades: aprobadas([
      ["Programación Web II", 2, 4.3],
      ["Arquitectura de software", 2, 4.2],
      ["Pruebas de software", 2, 4.5],
      ["Seguridad de aplicaciones", 2, 4.0],
      ["Ética profesional", 2, 4.8],
      ["Bases de datos II", 1, 4.1],
      ["Electiva complementaria", 1, 4.4]
    ])
  },
  {
    numero: 6,
    unidades: [...cursosSemestre]
      .sort((a, b) => ordenSextoSemestre.indexOf(a.codigo) - ordenSextoSemestre.indexOf(b.codigo))
      .map((curso) => ({
      ...curso,
      periodo: "2026-2",
      nota: "—",
      estado: "En curso"
    }))
  }
];
