# Diary (Español)

Diary muestra tus notas Markdown como calendarios y líneas de tiempo dentro de Obsidian. Puedes pasar de la vista anual a la mensual, diaria o de 3 días sin trasladar las notas a una base de datos ni a un formato propio.

Documentación completa: [English](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/en/README.md) | [Deutsch](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/de/README.md) | [Español](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/es/README.md) | [Français](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/fr/README.md) | [日本語](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ja/README.md) | [简体中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-CN/README.md) | [繁體中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-TW/README.md) | [한국어](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ko/README.md)

## De un vistazo

| Elemento | Valor |
| --- | --- |
| ID del plugin | `diary` |
| Versión actual | `1.29.0` |
| Versión mínima de Obsidian | `1.7.2` |
| Plataformas | Escritorio / móvil (`isDesktopOnly: false`) |
| Idioma predeterminado | `en` |
| Carpeta predeterminada del planificador | `Planner` |

## Novedades

- `1.29.0`: Coloca los controles de ancho de mes del planificador anual junto a los nombres de los meses en pantallas móviles y vistas compactas, y mejora el foco del teclado y la accesibilidad del estado expandido.
- `1.28.0`: Añade la opción Completado al crear notas de tareas, incluidas las de eventos recurrentes y calendarios externos. Las notas nuevas siguen sin completar de forma predeterminada.
- `1.27.0`: Permite editar las notas de eventos recurrentes y de calendarios externos antes de crearlas, con los mismos controles que Opciones del archivo. Las notas recurrentes copian el contenido y las propiedades personalizadas de la fuente.
- `1.26.2`: Elimina una aserción de TypeScript innecesaria detectada en la revisión de código de Community; el comportamiento en ejecución no cambia.
- `1.26.1`: Optimiza las vistas del planificador, los recordatorios y el cálculo de eventos recurrentes, y reduce el procesamiento innecesario al guardar ajustes.
- `1.26.0`: Añade una zona horaria de visualización para calendarios externos, con la zona del dispositivo como predeterminada. Las fechas, los detalles y las líneas de tiempo usan la misma zona, evitando que eventos de madrugada aparezcan en el día UTC anterior.
- `1.25.0`: Añade una vista predeterminada para la barra lateral: año, calendario mensual, lista mensual, día o 3 días. Las nuevas barras usan el calendario mensual; las restauradas conservan su última vista.
- `1.24.0`: Mejora los textos de la interfaz en los ocho idiomas, traduce los errores de los calendarios personalizados, evita que las etiquetas de ajustes se corten en pantallas estrechas y adapta los encabezados de mes y año al idioma.
- `1.23.1`: Conserva el primer color de las listas `color` existentes para mostrarlo y vincularlo a la paleta.
- `1.23.0`: Añade varios formatos de fecha reconocidos con formatos de creación separados, colores vinculados con nombre y color de festivos configurable.
- `1.22.0`: Muestra una cuadrícula mensual fija de seis semanas con fechas, notas, eventos y festivos de los meses adyacentes. La selección y creación de notas usan la fecha real, incluso entre años.
- `1.21.0`: El icono mensual abre la cuadrícula mensual en el área principal. Para la barra lateral, usa **Open monthly planner in sidebar**.
- `1.20.2`: Corrige la detección del panel lateral en móvil para abrir las notas creadas o seleccionadas en una pestaña nueva del área principal y conservar el planificador lateral.

Los cambios anteriores están disponibles en [Releases](https://github.com/POBSIZ/obsidian-diary/releases). El [registro de la versión 1.23.1 (en inglés)](../releases/1.23.1.md) recoge la migración, la verificación y el cierre de las issues #4 y #5.

## Formatos de fecha y colores vinculados

En **Formatos de fecha**, añade formatos de reconocimiento para notas diarias, mensuales y anuales, y elige un **Formato de creación** por grupo. `YYYY-[M]MM-DD` crea `2026-M10-13.md`; `YYYY-[M]MM` crea `2026-M10.md`; `YYYY-[Year]` crea `2026-Year.md`. Se admiten `YYYY`, `MM`, `DD` y texto literal entre corchetes. Introduce patrones de nombre sin ruta de carpeta ni extensión `.md`.

Cambiar el formato predeterminado no renombra archivos existentes. Al mover una nota, se conserva su formato. Antes de crear una nota representativa, Diary busca nombres exactos reconocidos en la carpeta elegida; para notas mensuales y anuales usa la carpeta de la ruta de planificación resuelta. Si hay varias, eliges cuál abrir. Los nombres con interpretaciones de fecha o disposiciones de tokens contradictorias no aparecen como chips y se indican en los ajustes. Tras actualizar, la creación diaria sigue usando `YYYY-MM-DD`; un formato anterior válido se añade solo para reconocimiento. Las rutas anuales o mensuales no vacías tienen prioridad. Las plantillas existentes mantienen su interpretación hasta que se editen; las nuevas o editadas admiten `[texto literal]`.

En **Paleta de colores**, asigna nombres, cambia colores y archiva o restaura entradas. Las notas pueden usar el color del tema, un color fijo independiente o una entrada vinculada. Cambiar la paleta actualiza las notas vinculadas sin reescribir todos los archivos. Archivar oculta la entrada para nuevas selecciones y conserva los vínculos y el último color. **Vincular colores existentes** muestra las notas coincidentes dentro del ámbito de escaneo configurado y modifica solo las seleccionadas. **Gestionar notas vinculadas** permite reasignarlas o desvincularlas conservando el color actual.

**Color de festivos** admite tema, color fijo y paleta en los planificadores. Las notas vinculadas guardan `diary_color_id` y un `color` de respaldo para cuando falte la entrada. `date_start` y `date_end` siguen siendo fechas ISO.

## Capturas

Las capturas usan una carpeta temporal con notas de todo el día, con hora, de rango, de tarea y de planificación. Los ejemplos estrechos muestran las mismas vistas con menos espacio horizontal; la carpeta se eliminó después.

### Escritorio

![Yearly planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/yearly-planner.png)

![Monthly grid planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-grid.png)

![Monthly list planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-list.png)

| Línea de tiempo diaria | Línea de tiempo de 3 días |
| --- | --- |
| ![Daily timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/daily-planner.png) | ![3-day timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/three-day-planner.png) |

### Diseño estrecho

| Cuadrícula mensual | Lista mensual |
| --- | --- |
| ![Narrow monthly grid](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-grid.png) | ![Narrow monthly list](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-list.png) |

## Funciones principales

- **Planificador anual**: Muestra notas de fecha y de rango en una tabla de `12 meses × 31 días`. El ancho elegido para cada mes se conserva al recargar.
- **Interfaz localizada**: Cambia Diary entre inglés, alemán, español, francés, japonés, chino simplificado, chino tradicional y coreano.
- **Cuadrícula mensual**: Revisa un mes en una cuadrícula grande con chips, barras de rango, festivos, etiquetas de calendario y calendarios externos. La cuadrícula siempre muestra seis semanas (42 días), con fechas, notas, eventos y festivos de los meses adyacentes. Estos días tienen un fondo tenue y muestran el mes; las acciones usan su fecha real.
- **Lista mensual**: Recorre un mes día a día y filtra la lista con `All`, `With notes` o `Upcoming`.
- **Planificador diario**: Organiza un día en una línea de tiempo de 24 horas. La sección de todo el día muestra el número de eventos, se puede contraer y recuerda su estado. Los rangos de varios días se muestran como barras continuas de todo el día o intervalos de fecha y hora; sus límites temporales se pueden ajustar entre fechas. Los eventos de menos de 20 minutos usan tarjetas compactas legibles con información horaria y columnas que evitan solapamientos.
- **Planificador de 3 días**: Compara tres días consecutivos en columnas paralelas. En pantallas estrechas conserva columnas legibles mediante desplazamiento horizontal.
- **Selector directo de vista**: Cambia directamente entre año, cuadrícula mensual, lista mensual, día y 3 días.
- **Planificador lateral derecho**: Mantén un planificador mensual compacto en la barra lateral derecha mientras las notas se abren en el área principal.
- **Panel de notas de plan**: Crea y previsualiza notas anuales y mensuales encima del planificador, inicialmente llamadas `YYYY.md` y `YYYY-MM.md`. El estado expandido o contraído se guarda; en móvil se guarda por separado y empieza contraído.
- **Notas de fecha y rango**: Muestra notas como chips según nombres de archivo de fecha única o rango. Diary escanea todo el vault de forma predeterminada o solo la carpeta del planificador si lo configuras.
- **Eventos recurrentes**: Repite cada N días, semanas, meses o años con base gregoriana o de calendario alternativo. Las apariciones permanecen virtuales hasta seleccionarlas.
- **Color, tarea y estado completado**: `diary_color_id`, `color`, `todo` y `completed` en frontmatter se reflejan en el estilo y la etiqueta del chip.
- **Festivos**: Muestra festivos públicos de las regiones cubiertas por los idiomas de la interfaz. Puedes seleccionar una insignia de festivo para ver su nombre.
- **Etiqueta de calendario alternativo**: Muestra opcionalmente una etiqueta compacta, como calendario lunar coreano, lunar chino, Dangi, hebreo, islámico, persa, nacional indio, budista, era japonesa, Minguo, copto o etíope. Las opciones están localizadas en todos los idiomas de la interfaz.
- **Calendario personalizado**: Crea perfiles locales para mundos de fantasía o campañas, con meses, días de la semana y reglas simples de año bisiesto. Diary muestra la fecha personalizada como etiqueta. Los nombres siguen los formatos de fecha configurados; las fechas siguen siendo gregorianas.
- **Calendarios externos**: Añade feeds `.ics` por `webcal://` o `https://`, actualízalos manualmente o por intervalo y muéstralos como chips o rangos de solo lectura. Crea una nota Markdown solo cuando selecciones un evento externo.
- **Estilos acotados**: El CSS de Diary se limita a vistas del planificador, paneles de ajustes y modales del plugin.
- **Recordatorios locales**: Las notas con `notify_minutes` muestran un aviso de Obsidian en la fecha del evento mientras Obsidian está abierto.
- **Portapapeles del planificador**: En escritorio puedes copiar, pegar, eliminar y deshacer pegados de fechas o chips seleccionados.
- **Teclado y accesibilidad**: Celdas de fecha, chips, barras de rango, insignias de festivos, etiquetas y filas de lista mensual tienen activación por teclado y etiquetas accesibles.
- **Optimización móvil**: Los controles independientes usan objetivos táctiles de 44/48 px; las acciones de los modales se reorganizan según el ancho; el tamaño respeta las áreas seguras y el teclado virtual. La cuadrícula mensual también admite zoom con pellizco, restablecer zoom y el resumen del día.

## Instalación

1. Descarga la última versión desde [Releases](https://github.com/POBSIZ/obsidian-diary/releases).
2. Copia `main.js`, `manifest.json` y `styles.css` en `Vault/.obsidian/plugins/diary/`.
3. En Obsidian, abre **Settings → Community plugins**.
4. Si Restricted mode está activo, desactívalo solo en vaults de confianza y activa **Diary**.
5. Abre un planificador desde los iconos laterales o la paleta de comandos. Todos los iconos de planificador abren los planificadores en el área principal.

## Inicio rápido

1. Ejecuta **Open monthly planner in sidebar** para el planificador lateral o **Open monthly planner** para una pestaña completa.
2. Selecciona el botón de añadir archivo en el encabezado o una celda de fecha.
3. Elige **Single date** o **Período**.
4. Introduce carpeta, fechas, nombre de archivo, color, estado de tarea, hora de recordatorio y repetición opcional.
5. Selecciona **Crear**. Diary crea una nota Markdown y la muestra como chip o barra de rango.

Las notas creadas son archivos Markdown normales y permanecen en el vault aunque desactives el plugin.

## Abrir y cambiar vistas

Iconos laterales:

- `calendar-range`: abre el planificador anual en el área principal
- `calendar-days`: abre la cuadrícula mensual en el área principal
- `list-ordered`: abre la lista mensual en el área principal

Paleta de comandos:

- `Open yearly planner`
- `Open monthly planner`
- `Open monthly planner in sidebar`
- `Open monthly list planner`
- `Open daily planner`
- `Open 3-day planner`

Selecciona el icono de repetición en cualquier encabezado del planificador para alternar la misma hoja en este orden.

```text
Yearly -> Monthly Grid -> Monthly List -> Daily -> 3 Days -> Yearly
```

Usa anterior/siguiente para moverte entre años o meses, y el icono de calendario para volver al año o mes actual. Selecciona la etiqueta de año o mes para escribir un valor concreto.

## Planificador lateral derecho

Diary crea un planificador mensual compacto en la barra lateral derecha cuando el workspace está listo. Usa **Open monthly planner in sidebar** para mostrarlo de nuevo.

En **Ajustes → Diary → Vista predeterminada de la barra lateral**, elige año, calendario mensual, lista mensual, día o 3 días. La opción predeterminada es el calendario mensual. Se aplica a los nuevos planificadores laterales; cambiarla también cambia el actual. Al reiniciar se restaura la última vista. Los botones de la cinta mantienen su función.

El planificador lateral está pensado como vista de apoyo:

- Usa el diseño mensual compacto y la hoja de resumen del día.
- En escritorio y móvil, crear o abrir una nota desde el planificador anual, la cuadrícula mensual o la lista mensual de la barra lateral la abre en una pestaña nueva del área principal. El planificador lateral y las pestañas existentes se mantienen.
- El botón de cambio de vista alterna entre planificador anual, cuadrícula mensual y lista mensual.
- Diary mantiene una sola hoja lateral y limpia hojas antiguas de versiones anteriores.

## Filtros de la lista mensual

La lista mensual tiene tres filtros:

- **All**: muestra todos los días del mes seleccionado.
- **With notes**: muestra solo días con notas de fecha o rango.
- **Upcoming**: muestra hoy y fechas futuras dentro del mes seleccionado.

Cuando la lista abre el mes actual, Diary desplaza la vista hasta la fila de hoy. El botón de mes actual también vuelve a hoy.

## Feeds de calendarios externos

Usa **Settings → Diary → Calendarios externos** para añadir una URL `webcal://` publicada o una URL `.ics` por `https://`.

- Las URL de feed se guardan en datos locales del plugin y pueden sincronizarse con el vault. Trata las URL secretas de iCal como tokens de acceso.
- Diary rechaza URL de red local o privada.
- Puedes elegir nombre, color, inclusión de descripción, intervalo de actualización y superficies donde se muestra.
- Los feeds nuevos se actualizan cada 60 minutos de forma predeterminada y son visibles en anual, cuadrícula mensual, lista mensual y barra lateral.
- Los eventos externos son superposiciones de solo lectura con estilo separado. No admiten arrastrar, portapapeles, acciones de tarea ni edición de color.
- Al seleccionar un evento externo, se abre un modal con **Create Markdown note**, **Refresh calendar** y **Copy details**, con etiquetas localizadas y respuesta de pulsado, carga y finalización.
- Cuando creas una nota Markdown desde un evento externo, Diary guarda frontmatter de enlace y oculta el duplicado de ese evento.

## Crear notas

### Notas de una fecha

Selecciona una celda de fecha o el botón de añadir archivo y usa **Single date**.

- Los nombres nuevos usan el formato diario de creación, inicialmente `YYYY-MM-DD.md`.
- Añade un sufijo para usarlo como título del chip. Ejemplo: `2026-05-19-mobile-qa.md` -> `mobile-qa`
- Define un color para mostrar borde de chip o punto móvil.
- Activa **Todo file** para mostrar estado de tarea.
- Define **Reminder time** para guardar `notify_minutes`.
- Activa **Repeat**, elige frecuencia diaria, semanal, mensual o anual y un intervalo de 1 a 999. Esto permite repetir cada N días, semanas, meses o años, con base de calendario y fecha final opcionales.

### Notas de rango

En escritorio, arrastra sobre celdas de fecha para rellenar un modal de **Período**. En móvil, selecciona añadir archivo, elige **Período** e introduce inicio y fin manualmente.

- Los rangos usan el formato diario para ambas fechas, unidas por `--`. El formato inicial es `YYYY-MM-DD--YYYY-MM-DD.md`.
- Añade un sufijo para usarlo como título del rango. Ejemplo: `2026-05-21--2026-05-24-family-trip.md` -> `family-trip`
- `date_start` y `date_end` se guardan automáticamente al crear la nota.
- El planificador anual muestra barras verticales y un chip en la fecha inicial. La cuadrícula y la lista mensual muestran barras de rango.
- Selecciona **Todo el día** para dejar ambas horas vacías, o introduce las dos para definir un intervalo continuo desde `date_start` + `start_time` hasta `date_end` + `end_time`.
- Los planificadores diario y de 3 días muestran los rangos de todo el día como barras continuas. Arrastra uno a la línea de tiempo para asignar horas y ajusta después el primer o último límite junto con su fecha y hora.

### Notas de plan

Usa el panel de notas de plan encima de cada planificador para crear planes anuales o mensuales.

- Ruta anual inicial: `{plannerFolder}/{year}.md`
- Ruta mensual inicial: `{plannerFolder}/{year}-{month}.md`
- Deja una ruta de planificación vacía para usar el formato mensual o anual de creación en **Planner folder**. Una **Ruta de la nota anual** o **Ruta de la nota mensual** no vacía tiene prioridad, por ejemplo `Notes/Yearly/YYYY-[Year].md` o `Notes/Monthly/YYYY-[M]MM.md`. `YYYY` representa el año de cuatro cifras; las rutas mensuales también usan el mes de dos cifras `MM`. Las plantillas nuevas o editadas admiten `[texto literal]`; las existentes conservan su interpretación hasta que se editen. Los ajustes muestran la ruta resuelta y las subcarpetas se crean cuando hacen falta.
- El panel puede contraerse o expandirse, y el estado se guarda en datos del plugin.
- Escritorio y móvil mantienen estados separados: escritorio empieza expandido, móvil contraído.
- Si la nota ya existe, Diary muestra una vista previa y un botón para abrirla.

## Editar notas

Selecciona un chip o una barra de rango para abrir el modal de opciones de archivo.

- Cambiar entre **Single date** y **Range**
- Elegir una carpeta existente o escribir una ruta personalizada
- Editar el nombre completo, incluidas las fechas y el sufijo usado como título
- Cambiar las fechas de inicio y fin; el nombre se mantiene sincronizado
- Cambiar el color del chip
- Cambiar estado de tarea o completado
- Cambiar hora de recordatorio
- Previsualizar el archivo
- Abrir el archivo
- Eliminar el archivo

Al aplicar los cambios, Diary mueve o renombra el archivo Markdown. Al convertirlo en rango se escriben `date_start` y `date_end`; al volver a una sola fecha se eliminan esos campos. Si ya existe un archivo con el mismo nombre en el destino, la operación se bloquea.

En escritorio, arrastra un chip o una barra a otra fecha para moverla. Las notas de rango se mueven por fecha inicial y conservan su duración. Si la ruta de destino ya existe, Diary no mueve el archivo.

## Teclado y accesibilidad

- Pulsa `Enter` o `Space` en una celda de fecha, chip, barra de rango, insignia de festivo, fila mensual, etiqueta de año o etiqueta de mes con foco.
- Los controles del planificador usan roles de botón, estados y textos `aria-label`.
- Los botones de color en modales de crear/editar exponen `aria-label` y `title` localizados.
- Los filtros de lista mensual exponen estado seleccionado con `aria-selected`.
- Los mensajes de validación se anuncian con live regions polite.

## Portapapeles del planificador (escritorio)

En una vista del planificador, mantén `Cmd` en macOS o `Ctrl` en Windows/Linux mientras seleccionas fechas o chips.

Diary guarda las notas copiadas en un portapapeles interno en memoria para la sesión actual de Obsidian. No lee ni escribe en el portapapeles del sistema.

- `Cmd/Ctrl + click`: reemplaza la selección actual.
- `Cmd/Ctrl + Shift + click`: añade o quita de la selección.
- `Cmd/Ctrl + C`: copia notas seleccionadas al portapapeles interno.
- `Cmd/Ctrl + V`: pega en fechas destino seleccionadas.
- `Cmd/Ctrl + Delete` o `Cmd/Ctrl + Backspace`: mueve las notas seleccionadas a la papelera.
- `Cmd/Ctrl + Z`: deshace el último pegado moviendo los archivos pegados a la papelera.

Reglas de pegado:

- Puedes pegar una nota copiada en varias fechas.
- Puedes pegar varias notas copiadas en una fecha.
- Diary bloquea muchas notas a muchas fechas para evitar conflictos ambiguos.
- Si el archivo ya existe, Diary crea una ruta única como `-copy` o `-copy2`.

## Uso móvil

- Toca un día en la cuadrícula mensual para abrir la hoja inferior de resumen.
- Usa la hoja para revisar notas del día, rangos y festivos.
- Selecciona **Create note** para crear una nota nueva en esa fecha.
- Usa gesto de pellizco para hacer zoom.
- Usa el botón de restablecer zoom para volver al tamaño de la cuadrícula.
- Diary mantiene automáticamente el contenido y los menús sobre la navegación inferior normal o flotante de Obsidian. Usa **Espacio inferior en móvil** como separación mínima adicional y **Ancho de celda en móvil** para las celdas anuales.

## Ajustes

| Ajuste | Descripción |
| --- | --- |
| Idioma | Idioma de la interfaz. Predeterminado: `en`. Admite `en`, `de`, `es`, `fr`, `ja`, `zh-CN`, `zh-TW` y `ko`. |
| Planner folder | Carpeta predeterminada para nuevas notas del planificador y notas de plan. También se usa cuando el escaneo se limita a la carpeta del planificador. Predeterminado: `Planner`. |
| Ruta de la nota anual | Plantilla `.md` opcional relativa al vault con `YYYY` y `[texto literal]`. Tiene prioridad sobre el formato anual de creación; vacía usa ese formato en **Planner folder**. |
| Ruta de la nota mensual | Plantilla `.md` opcional relativa al vault con `YYYY`, `MM` y `[texto literal]`. Tiene prioridad sobre el formato mensual de creación; vacía usa ese formato en **Planner folder**. |
| Planner note scan scope | Decide si Diary busca notas en todo el vault o solo en **Planner folder** y subcarpetas. Predeterminado: `Entire vault`. |
| Date formats | Reconoce varios formatos de nombre y elige un formato de creación para cada grupo: notas diarias, mensuales y anuales. |
| Paleta de colores | Nombra y edita colores vinculados, archiva o restaura entradas y vincula, reasigna o desvincula notas seleccionadas. |
| Color de festivos | Usa el color del tema, un color fijo independiente o una entrada de la paleta en las vistas del planificador. |
| Show holidays | Activa o desactiva festivos. |
| País de festivos | País para festivos. Admite `KR`, `US`, `JP`, `CN`, `GB`, `DE`, `ES`, `FR`, `AU`, `CA`, `TW` y `None`. |
| Calendario mostrado | Selecciona un calendario alternativo integrado o un perfil personalizado para anual, cuadrícula mensual, lista mensual, resumen del día y planificador lateral. Predeterminado: `None`. |
| Calendarios personalizados | Perfiles locales de fantasía o campaña con longitudes de mes, días de la semana, época, formato de etiqueta y regla simple de año bisiesto. |
| Calendarios externos | Feeds `.ics` opcionales por `webcal://` o `https://` como superposiciones de solo lectura. Cada feed tiene estado, color, intervalo, descripciones y visibilidad por vista. |
| Zona horaria de calendarios externos | Muestra las fechas y horas de eventos externos en la zona del dispositivo o en una zona fija. Los eventos de todo el día y las horas sin zona conservan sus valores; las notas de Planner no cambian. |
| Espacio inferior en móvil | Espacio inferior mínimo para todos los planificadores móviles. La separación automática de navbar y safe area sigue activa con valores menores. |
| Ancho de celda en móvil | Ancho de celdas de mes en el planificador anual móvil. `0` usa el valor predeterminado. |
| Comentarios y soporte | Abre formularios públicos de GitHub para comentarios, errores y sugerencias de funciones. |

Diary también guarda estado solo de interfaz: expansión del panel de plan, expansión móvil del panel y anchos de meses expandidos en el planificador anual.

## Referencia de frontmatter

| Clave | Descripción |
| --- | --- |
| `color` | Color fijo del chip o respaldo de un color vinculado. Admite colores CSS válidos, como `#22c55e`, `red` o `rgb(34, 197, 94)`. En las listas existentes se usa la primera entrada. |
| `diary_color_id` | ID de la entrada de la paleta. El color vinculado actual tiene prioridad sobre el `color` de respaldo. |
| `diary_color_inherit` | Si es true, la ocurrencia recurrente usa el color de la nota de origen. Elegir tema, color fijo o paleta propios elimina la herencia. |
| `todo` | Muestra la nota como chip de tarea cuando es `true`. |
| `completed` | Muestra estado completado cuando `todo: true`. |
| `start_time` | Hora de inicio opcional en formato `HH:mm`. En una nota de rango, es el límite de `date_start`; deben indicarse ambas horas o ninguna. |
| `end_time` | Hora de fin opcional en formato `HH:mm`. En una nota de rango, es el límite de `date_end`; no activa un recordatorio. |
| `notify_minutes` | Minutos desde la medianoche local del día del evento. Acepta `0` a `1439`; 9:00 AM es `540`. |
| `date_start` | Fecha inicial guardada automáticamente para notas de rango. |
| `date_end` | Fecha final guardada automáticamente para notas de rango. |
| `title` | Título visible de respaldo cuando no puede derivarse del nombre del archivo. |
| `recurrence_id` | ID estable compartido por la fuente y las ocurrencias. |
| `recurrence_role` | `source` para la definición, `occurrence` para notas generadas. |
| `recurrence_calendar` | Base de calendario: `gregorian` o un ID de calendario alternativo compatible. |
| `recurrence_rule` | Frecuencia con intervalo opcional, por ejemplo `FREQ=WEEKLY;INTERVAL=2`. Sin `INTERVAL` se usa 1. |
| `recurrence_anchor_date` | Fecha gregoriana fuente usada como inicio de serie. |
| `recurrence_until_date` | Fecha gregoriana final inclusiva opcional. |
| `recurrence_anchor_year/month/day` | Campos de anclaje usados para coincidencias con calendarios alternativos. |
| `recurrence_exdates` | Fechas gregorianas omitidas de la serie. |
| `recurrence_source_path` | Ruta de la nota fuente guardada en ocurrencias. |
| `recurrence_occurrence_date` | Fecha gregoriana representada por una ocurrencia. |
| `diary_external_calendar` | ID del feed externo guardado en una nota creada desde un evento externo. |
| `diary_external_event_uid` | UID del evento externo. |
| `diary_external_event_instance` | Clave de instancia, normalmente fecha/hora de inicio. |
| `diary_external_event_source` | Clave estable para ocultar superposiciones duplicadas. |
| `diary_external_event_linked_at` | Marca ISO del momento en que Diary creó la nota. |

Los recordatorios no son notificaciones del sistema operativo. Mientras Obsidian está abierto, Diary comprueba aproximadamente cada 15 segundos y muestra una Notice durante el minuto correspondiente en la fecha del evento.

Las apariciones son virtuales por defecto. Al crear una nota, Diary reutiliza una aparición existente del mismo `recurrence_id`; no sobrescribe notas normales ni otras series.

Los eventos recurrentes y los de calendarios externos usan el mismo diálogo de creación de notas, con los controles de **Opciones del archivo**. Revisa el título, las fechas, las horas, el color, el recordatorio y el estado de tarea antes de seleccionar **Crear y abrir**. Despliega **Contenido de la nota** o **Propiedades adicionales** para editar el Markdown o YAML copiados. Las notas recurrentes copian el contenido y las propiedades personalizadas de la fuente; restablecer las tareas completadas es opcional. Al cancelar no se crea ningún archivo. Los cambios solo se aplican a la nueva nota; la nota fuente y el calendario externo no cambian.

Al crear una nota normal, una aparición recurrente o una nota de un evento externo, selecciona **Archivo de tareas** para mostrar **Completado**. Las notas nuevas están sin completar de forma predeterminada. Si desactivas y vuelves a activar **Archivo de tareas**, se conserva la selección de completado en el diálogo actual; solo se guarda cuando **Archivo de tareas** está activado. Restablecer las tareas marcadas en el contenido copiado es una opción independiente.

## Reglas de nombres de archivo

Diary escanea Markdown en todo el vault por defecto y muestra notas cuyos nombres coinciden con un formato diario reconocido. Los ejemplos siguientes usan los formatos ISO iniciales; las notas de plan mensuales y anuales usan sus grupos de formato propios. En ajustes puedes limitar el escaneo a **Planner folder** y subcarpetas. Las notas nuevas se crean por defecto en **Planner folder**.

Fecha única:

```text
2026-05-19.md
2026-05-19-mobile-qa.md
2026-05-19-mobile QA.md
```

Rango:

```text
2026-05-21--2026-05-24.md
2026-05-21--2026-05-24-family-trip.md
2026-05-21--2026-05-24-family trip.md
```

Notas de plan:

```text
2026.md
2026-05.md
```

Prioridad del título visible:

1. Sufijo del nombre de archivo
2. Frontmatter `title`
3. Primer encabezado Markdown
4. Nombre base del archivo

Cuando creas o editas títulos de notas del planificador, los espacios visibles se conservan en el sufijo del nombre de archivo. Diary ya no los convierte en guiones.

## Desarrollo

Este repositorio usa npm. La matriz de CI valida Node.js `20.x` y `22.x`; el desarrollo local también funciona con la versión LTS actual.

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

Validación del documento de diseño:

```bash
npm run design:lint
```

Pruebas de regresión y coherencia de las traducciones:

```bash
npm test
```

## Release

- Workflow de release: `.github/workflows/release.yml`
- Archivos de release: `main.js`, `manifest.json`, `styles.css`
- Usa `npm version patch|minor|major --no-git-tag-version` para mantener sincronizados `package.json`, `package-lock.json`, `manifest.json` y `versions.json`.
- La etiqueta de GitHub Release debe coincidir exactamente con la versión de `manifest.json` y no debe llevar `v` inicial.
- El repositorio compila `main.js`, `manifest.json` y `styles.css` desde el código etiquetado en GitHub Actions y los publica como archivos individuales de la versión.

## Comentarios y soporte

- [Enviar comentarios](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml)
- [Informar de un error](https://github.com/POBSIZ/obsidian-diary/issues/new?template=bug_report.yml)
- [Sugerir una función](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feature_request.yml)

Estos enlaces abren issues públicos de GitHub y requieren una cuenta de GitHub. No incluyas contenido privado del vault, URL de calendarios, tokens de acceso ni otra información confidencial.

## Privacidad y red

- Las funciones del planificador trabajan con archivos Markdown locales dentro del vault.
- Diary no tiene telemetría ni analíticas ocultas.
- Los cálculos de festivos y calendarios usan datos empaquetados, datos del navegador o perfiles locales, y no envían contenido del vault a servicios externos.
- Los feeds externos son opcionales. Diary solo solicita la URL que añades, guarda caché de eventos en datos del plugin y no crea Markdown salvo que selecciones **Create Markdown note**.
- Los recordatorios locales se procesan dentro de Obsidian y no envían datos por la red.

## Solución de problemas

- Si las notas se abren dentro del planificador lateral, actualiza Diary a **1.20.2 o posterior** y recarga Obsidian. Crear o abrir una nota desde la barra lateral debe abrir una pestaña nueva del área principal y conservar el planificador.
- Si falta el plugin, comprueba que `main.js`, `manifest.json` y `styles.css` estén directamente en `Vault/.obsidian/plugins/diary/`.
- Si faltan comandos, confirma que **Diary** esté activo en **Settings → Community plugins**.
- Si falta el planificador lateral, ejecuta **Open monthly planner in sidebar** o recarga Obsidian tras activar el plugin.
- Si no aparecen chips, comprueba que el nombre coincida con un formato diario reconocido y que no figure como ambiguo en los ajustes de formatos de fecha.
- Si deseas más espacio sobre la navegación móvil reservada automáticamente, aumenta **Espacio inferior en móvil**.
- Si no aparece un recordatorio, confirma que Obsidian esté abierto, que la fecha sea hoy y que `notify_minutes` esté entre `0` y `1439`.

## Patrocinadores

Gracias a quienes apoyan el desarrollo y mantenimiento de Diary. Consulta [la lista de patrocinadores](../../README.md#sponsors) o [apoya Diary en GitHub Sponsors](https://github.com/sponsors/POBSIZ).

La mención es opcional. Incluimos a los patrocinadores públicos de GitHub con su nombre o nombre de usuario y un enlace a su perfil, sin importar el importe ni si el apoyo es puntual o recurrente. La mención se conserva cuando termina el patrocinio, salvo que solicites su retirada. No nombramos a los patrocinadores privados y agradecemos por igual el apoyo anónimo. Para cambiar el nombre mostrado o retirar tu mención, [envía tus comentarios](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml).

## Licencia

Consulta `LICENSE`.
