# SIGEDIN Académico — UniPutumayo

Prototipo frontend de la vista Estudiante. Usa HTML semántico, CSS y JavaScript nativo con módulos ES; no tiene backend ni requiere instalar dependencias. Los datos de demostración están en `data/` y las preferencias/acciones locales usan `localStorage`.

## Cómo abrir

1. Abre esta carpeta en VS Code.
2. Inicia **Live Server** desde `index.html` y abre la URL local que muestra la extensión.
3. Como alternativa, abre `index.html` directamente en un navegador que permita módulos ES en `file://`. Live Server es la opción recomendada porque algunos navegadores bloquean módulos locales por CORS.

La tipografía principal es Roboto Condensed, con pesos normal y negrita, cargada desde Google Fonts. Sin conexión, se usa la fuente sans-serif de reserva del sistema.

## Estructura

```text
index.html
assets/
  uni-putumayo-logo.png
css/
  base.css
  components.css
  layout.css
  responsive.css
  variables.css
data/
  actividades.js
  convocatorias.js
  cursos.js
  estudiante.js
  historico-2026-1.js
  horario.js
  horasSociales.js
  notas.js
  periodos.js
  plan.js
  requisitos.js
  solicitudes.js
js/
  main.js
  router.js
  store.js
  components/
    icons.js
    navigation.js
    ui.js
  views/
    bienestar.js
    cursos-grado.js
    horas-sociales.js
    inicio.js
    matricula.js
    notas.js
    paz-y-salvo.js
    plan.js
    propuesta-grado.js
    reg-unidades-horario.js
    solicitudes.js
```

## Navegación y datos

Las vistas se abren mediante rutas hash: `#/inicio`, `#/matricula`, `#/reg-unidades-horario`, `#/plan`, `#/notas`, `#/cursos-grado`, `#/bienestar`, `#/propuesta-grado`, `#/horas-sociales`, `#/servicios/solicitudes` y `#/servicios/paz-y-salvo`. El router y los títulos/breadcrumbs están definidos en `js/router.js`; los enlaces del menú están en `js/components/navigation.js`.

Los datos ficticios están organizados por tema en `data/`. Las preferencias y acciones del navegador se guardan bajo el prefijo `sigedin-estudiante-` en `localStorage`: tema, favoritas, periodo, solicitudes, inscripciones y propuestas. En el menú del perfil, «Actualizar la aplicación» borra esos datos de demostración y recarga. No se envían datos ni archivos a un servidor.

## Tabla de verificación

| N.º | Mejora | Vista y archivo/componente donde se implementó | Cómo comprobarla |
|---:|---|---|---|
| 1 | Horario: seis colores diferenciados AA, leyenda circular e interacción de resaltado | Inicio: `js/views/inicio.js`; materias y horarios: `data/cursos.js`, `data/horario.js`, `data/historico-2026-1.js`; estilos: `css/components.css` | En Inicio, comprueba los seis colores; pasa el cursor o enfoca un elemento de la leyenda y verifica que las otras materias se atenúan. Las combinaciones de fondo/texto superan 4.5:1. |
| 2 | Bienvenida: saludo por hora y chips separados para programa, semestre, grupo, periodo y estado | Inicio: `js/views/inicio.js`; datos: `data/estudiante.js`; estilos: `css/components.css` | Revisa la tarjeta bajo el encabezado. El chip MATRICULADO es verde con texto blanco de alto contraste. |
| 3 | Nombres completos y consistentes en menú/título, más breadcrumbs | `js/components/navigation.js`, `js/router.js`, `index.html` | Navega a Requisitos, Registro de unidades, Cursos requisito, Propuestas de grado y servicios; compara el título superior con el menú y las migas. |
| 4 | Submenú «Pronto» con estilo deshabilitado y tooltip, conservando la vista no disponible | `js/components/navigation.js`, `js/views/reg-unidades-horario.js`, `css/components.css` | Abre Matrícula, enfoca/pasa el cursor por el enlace Pronto y púlsalo: aparece el mensaje y se conserva la tarjeta «módulo no disponible». |
| 5 | Componente de acción común `.btn`, `.btn-primary`, `.btn-outline`, estados y motivo en botones deshabilitados | Vistas de `js/views/`, `css/components.css`, impresión: `css/responsive.css`, `assets/uni-putumayo-logo.png` | Pulsa PDF y usa «Guardar como PDF»: comprueba la hoja A4 horizontal con logo, datos del estudiante, periodo, docente completo y salón. También prueba hover, foco y el tooltip de «Enviar para revisión». |
| 6 | Insignia MATRICULADO AA y alerta no basada solo en color para notas < 3,0 | Notas: `js/views/notas.js`; estilos: `css/components.css`; datos: `data/notas.js`, `data/historico-2026-1.js` | Abre Notas en 2026-2: el estado usa insignia verde de alto contraste; las notas bajas aparecen en negrita con color e icono de alerta. Cambia a 2026-1 para ver las definitivas y el examen final. |
| 7 | Progreso de horas sociales y un único mensaje de estado | `js/views/horas-sociales.js`, `data/horasSociales.js`, `css/components.css` | Abre Horas sociales: verifica 0 de 60, la barra compartida con Plan y la insignia «Pendiente de inicio»; pulsa Ver detalle. |
| 8 | Selector unificado y generación de Paz y Salvo con carga y toast | `js/views/paz-y-salvo.js`, `js/components/ui.js`, `css/components.css` | Pulsa Generar Paz y Salvo: aparece «Generando...» con spinner y después el mensaje de confirmación y la acción de imprimir. |
| 9 | Celdas compactas, ficha emergente al pasar/enfocar y detalle completo en modal | `js/views/inicio.js`, `js/components/icons.js`, `data/horario.js`, `data/historico-2026-1.js`, `css/components.css` | En Inicio, pasa el cursor o enfoca una materia para ver su nombre destacado, docente completo, horario y salón; púlsala para abrir el modal con nota y acción de favorita. |
| 10 | Selector de periodos 2026-2 a 2024-1 y persistencia | `js/views/inicio.js`, `js/views/notas.js`, `js/store.js`, `data/periodos.js`, `data/historico-2026-1.js` | Cambia entre 2026-2 y 2026-1 en Inicio y Notas: ambos muestran datos. Recarga para comprobar que el periodo elegido se conserva; los demás periodos muestran el aviso sin datos. |
| 11 | Favoritas persistentes y botón flotante de opinión | `index.html`, `js/main.js`, `js/views/inicio.js`, `js/store.js` | Agrega una materia desde su detalle; abre el perfil, entra a «Mis datos» y pulsa «Materias favoritas». La estrella flotante abre una encuesta local; las respuestas no se envían al sistema. |
| 12 | Tema claro/oscuro persistente y restablecimiento de demostración | `js/main.js`, `js/store.js` | Cambia tema y recarga. En el menú del perfil usa «Actualizar la aplicación» para limpiar las claves `sigedin-estudiante-*` y recargar. |
| 13 | Requisitos: instrucciones, vista previa y validación de «Otros» | `js/views/matricula.js`, `data/requisitos.js` | Abre las ayudas y Ver documento. En Otros prueba PDF/JPG/PNG ≤1.5 MB y un tipo/tamaño no válido. |
| 14 | Plan: acordeón, filtro y modal de Malla académica | `js/views/plan.js`, `data/plan.js` | Despliega semestres, filtra por estado y abre Malla académica. |
| 15 | Notas: periodo, ordenamiento y desglose | `js/views/notas.js`, `data/notas.js`, `data/historico-2026-1.js` | Cambia a 2026-1 para comprobar el examen final, el aviso de periodo finalizado y el estado Aprobada; ordena columnas y abre Ver desglose. |
| 16 | Cursos requisito: filtros, cupos, inscribir/cancelar persistente | `js/views/cursos-grado.js`, `js/store.js`, `data/requisitos.js` | Filtra sede/curso, pulsa Inscribirme y luego Cancelar; verifica el conteo de cupos y recarga. |
| 17 | Bienestar: estado vacío con filtros | `js/views/bienestar.js`, `data/convocatorias.js` | Prueba el buscador y el filtro de tipo; con la lista de datos vacía se muestra el estado vacío. |
| 18 | Propuestas: convocatoria, modal validado y persistencia | `js/views/propuesta-grado.js`, `js/store.js`, `data/convocatorias.js` | Abre Nueva propuesta, prueba campos requeridos y registra una propuesta válida; queda listada para la convocatoria. |
| 19 | Solicitudes: filtro, detalle, alta validada y persistida | `js/views/solicitudes.js`, `js/store.js`, `data/solicitudes.js` | Filtra por tipo, expande Ver detalle y crea una solicitud desde el modal. |
| 20 | Menú visible desde el inicio en escritorio, persistente al navegar e interactuar con la vista; drawer responsive | `index.html`, `js/main.js`, `css/layout.css`, `css/responsive.css`, `css/components.css` | Abre la app a 1280 px: el menú inicia desplegado. Entra a Notas y pulsa Descargar boletín; el menú debe permanecer abierto. Ciérralo solo con su control y comprueba el drawer a 360 y 768 px. |

## Autoevaluación

- **Taller 1:** las nueve mejoras están visibles e implementadas; el contraste de la paleta del horario se verificó por encima de WCAG AA.
- **Taller 2:** las acciones se simulan con módulos locales y `localStorage`; no se envían datos a un servidor. Inicio y Notas tienen datos ficticios para 2026-2 y 2026-1; otros periodos permanecen sin datos y muestran un aviso.
- **Responsive:** el menú inicia abierto en escritorio y permanece abierto al navegar o interactuar con la vista; en móvil se abre/cierra con sus controles. Tablas/horario se desplazan dentro de su contenedor y los modales se adaptan a pantallas pequeñas. Comprueba en 360, 768 y 1280 px.
- **Alcance pendiente:** la carga de archivos solo valida el tipo y el tamaño localmente; no sube documentos. Las acciones no están conectadas a servicios institucionales. Los botones PDF abren el diálogo de impresión del navegador. No hay API ni Swagger/OpenAPI.
