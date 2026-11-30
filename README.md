# SIGEDIN Académico — UniPutumayo

Prototipo frontend de un portal académico estudiantil para un taller de Programación Frontend. No tiene backend; los datos de referencia se sirven como módulos locales.

## Requisitos

- HTML semántico, CSS y JavaScript puro con módulos ES.
- No requiere instalación de dependencias.
- Para cargar los módulos ES, sirve la carpeta con un servidor HTTP local; no abras `index.html` directamente como archivo.

## Ejecutar

Desde esta carpeta inicia cualquier servidor estático local y abre la dirección que indique. Por ejemplo, si tienes Python instalado:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Estructura

- `index.html`: punto de entrada y estructura semántica.
- `assets/uni-putumayo-logo.png`: logo institucional usado en la barra lateral.
- `css/`: variables de tema, estilos base, estructura, componentes y responsive.
- `data/estudiante.js`, `periodos.js`, `horario.js`, `plan.js`, `notas.js`, `requisitos.js`, `cursos.js`, `actividades.js`, `convocatorias.js`, `horasSociales.js` y `solicitudes.js`: datos de referencia separados por tema y exportados como módulos ES.
- `js/main.js`, `js/router.js`, `js/store.js`: inicialización, navegación por hash y persistencia local.
- `js/components/`: navegación y utilidades de interfaz.
- `js/views/`: una vista por archivo, cada una exporta `render()`.

## Vistas incluidas

El menú tiene 11 vistas: Inicio; Req. Inscripción y Matrícula; Reg. de Unidades y Horario (marcado «Pronto»); Plan de Estudios; Notas y boletín; Cursos Req. Grado; Actividades Bienestar U.; Inscribir Propuesta Grado; Horas sociales (Ciecyt); Solicitudes; y Paz y Salvo.

El estudiante de demostración cursa Tecnología en Desarrollo de Software, plan 2024-TDS, sexto semestre, grupo C, periodo 2026-2. Las seis asignaturas se comparten entre el horario, el plan y las notas. El horario permite imprimir o guardarse desde el diálogo de impresión del navegador.

El tema, los favoritos, las solicitudes y las inscripciones se guardan únicamente en `localStorage`, con manejo de errores. Los datos no se envían a ningún servidor.
