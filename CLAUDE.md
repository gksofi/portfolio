# Portfolio — Sofía García Katz

Sitio portfolio de **Sofía García Katz**, diseñadora multimedial (motion graphics, posters, fotografía).
Estética editorial, "canchera", maximalista Y2K: metal/cromo en relieve, acid graphics, juegos tipográficos
y gimmicks interactivos. Sitio **estático**: HTML + CSS + JS puro, sin framework ni build.

## Cómo trabajar con Sofía (importante)

- Habla en **español rioplatense** (a veces escribe en inglés: respondé en el idioma del mensaje).
- **No asumir nada**: ante dudas de diseño o contenido, preguntar (idealmente con opciones concretas).
- Itera por partes y aprueba de a una sección ("trabajá solo sobre X, no toques el resto"): respetar el alcance.
- **No mandarle capturas de pantalla** salvo que las pida. Verificar uno mismo en el navegador de la app.
- Cuando pide algo ambiguo con una imagen de referencia, confirmar qué toma de la referencia antes de construir
  (ya hubo malentendidos: ver "Historial de decisiones").

## Git y GitHub

- Sofía **no es desarrolladora**: explicarle todo lo de git/GitHub en términos simples, sin jerga, y decirle paso a paso
  qué tiene que hacer ella (por ejemplo, iniciar sesión en GitHub).
- **Después de cada cambio que funcione: hacer commit y push** (lo pidió explícitamente). Mensajes de commit cortos y claros.
- El repo de GitHub es **privado** salvo que ella diga lo contrario.
- No subir `pantallas/` si se decide limpiarla, ni archivos personales/sensibles.

## Cómo correrlo

- Servidor local: `.claude/launch.json` define `portfolio` (un server mínimo en Node en el puerto **5173**).
  En la app: `preview_start` con name `portfolio` → `http://localhost:5173`. El server a veces se corta solo; reiniciarlo.
- Abrir `index.html` como archivo (file://) **no sirve** para el hero ni el reel: WebGL necesita leer las imágenes
  y eso solo funciona servido por http (con file:// se ve la foto sola, sin efectos).

## Archivos

| Archivo | Qué tiene |
|---|---|
| `index.html` | Home: estructura de todas las secciones + filtros SVG (`#liquid`, `#goo`) |
| `trabajos.html` | Página de una categoría (`?c=motion|posters|foto`, sin `?c` = todo): grilla de proyectos + modal de proyecto. Usa el mismo `styles.css` y `script.js` |
| `styles.css` | Tokens arriba (`:root`: colores, fuentes, `--gutter`), luego un bloque por sección con comentario `/* ---------- nombre ---------- */` |
| `script.js` | **Arriba: contenido editable** (`I18N`, `PROJECTS`, `CV`). Abajo, dentro de un IIFE, el "motor" con un bloque por efecto |
| `assets/hero-foil.webp` | Foto del hero (papel metalizado con el nombre en relieve, 1920×1080) |
| `pantallas/` | Capturas viejas de iteraciones anteriores (no se usan en el sitio; se pueden borrar) |

### Tipografías
Google Fonts (link en `<head>`): **Anybody** (variable `wdth` 50–150, `wght` 100–900, la principal), Instrument Serif,
Pinyon Script, Bagel Fat One, Silkscreen, Rubik Glitch, Major Mono Display, Monoton, Space Mono (labels).

### Colores (`:root`)
`--ink #0b0b0c`, `--paper #efece4`, `--lime #c6ff2e`, `--pink #ff3fa4`, `--red`, `--blue`, `--yellow`, `--brown`, `--chrome` (gradiente).

## Secciones (en orden)

1. **Nav** (`.nav`, fija): pastillas oscuras translúcidas con texto blanco — logo `sgk*`, links a secciones
   (siempre visibles, también en celular), botón `es/en`. El botón `menú` y `#mmenu` quedaron sin uso (ocultos).
2. **Hero** (`#inicio`, `.hero-foil`): la foto `assets/hero-foil.webp` dibujada en un **canvas WebGL** (`foilTick` en script.js):
   - Efecto de **hundido**: un mapa de alturas en un canvas chico guarda la marca del mouse; el shader dobla la foto
     y le da luz/sombra. La marca se borra sola en ~1,5 s (`active = 90` frames). Click = hundido más fuerte.
     Radio del trazo: `radius()`; profundidad/luz: constantes del shader (`g * 6.5`, `iu -= g * .055`, etc.).
   - La foto entra **completa a lo ancho**; recorta bordes originales (`CX0/CX1/CY0/CY1`) y si la pantalla es más alta,
     extiende el papel con arrugas de la misma foto (función `photo()` del shader, franjas lisas arriba/abajo).
   - Si no hay WebGL queda `<img class="foil-img">` sola.
   - Textos chicos `.deboss` (arriba "portfolio ✶ 2026"; abajo disciplinas + "scrolleá").
3. **Reel** (`#reel`, `.reel-x`, 210vh con `.reel-sticky` pegado): **partículas WebGL** (`reelTick`):
   - Fondo gris `#b9bac0`. ~50k partículas (22k en celular) arrancan como **manchas líquidas iridiscentes**
     (ruido fbm con domain warp, paleta `PAL`: negro, oliva, dorado, rosa, lila, celeste en anillos desde el borde).
   - Al scrollear viajan con remolino y **forman la portada del reel** (cada partícula = un pixel de la miniatura de YouTube).
   - `ASSEMBLED_AT = .78` → aparece la portada nítida (`.reel-stage`); `SHOW_PLAY_AT = .55` → aparece el play.
   - **Sin autoplay**: el iframe de YouTube se crea recién al hacer click (`playReel`); si se toca play antes de
     formarse, scrollea hasta el final y arranca. Si se vuelve a subir, se quita el video.
   - Video actual: YouTube `nstePKdipyI` (es un **placeholder** hasta que Sofía suba su reel 2026). Para cambiarlo,
     reemplazar el ID en `index.html` (`#reelPoster`) y `script.js` (busca `nstePKdipyI`, aparece 2 veces).
4. **Trabajos** (`#trabajos`, `.work-sel`, **fondo blanco**): **selector por categoría** (motion / posters / fotografía).
   Cada categoría es un "paquete" con el arte de sus 3 primeros proyectos de `PROJECTS`: 1 cuadrado adelante que
   **levita siempre** (hover = escala 1.04 + sombra), 2 atrás más chicos (`scale(.68)`), girados y con blur.
   Flechas triangulares (y ← → / deslizar) cambian de categoría con la "animación B": lo viejo se desenfoca en el lugar,
   lo nuevo enfoca y las de atrás se abren desde atrás; el nombre grande de la categoría entra junto con el de adelante.
   Click en el paquete → `trabajos.html?c=…`. Volver ("← trabajos") regresa a `index.html?c=…#trabajos` con esa categoría elegida.
   **`trabajos.html`** (**fondo blanco**): título grande de la categoría, cantidad, pestañas todo/motion/posters/fotografía,
   grilla de miniaturas **parejas, 3 por fila** (2 en tablet y celular), todas verticales 4:5, espacios chicos entre proyectos.
   **Hover** en tarjetas: sin giro ni distorsión líquida; si el proyecto tiene `imgs`, las fotos se cambian rápido
   (`FLIP_MS = 170` ms) y al salir vuelve a la primera. Click → **modal** lateral (anterior/siguiente respeta la categoría). Link directo:
   `trabajos.html#proyecto-3` (si llega `index.html#proyecto-3`, redirige a la categoría del proyecto).
5. **Sobre mí + CV** (`#sobre`, fondo crema): "sobre mí" repetido en cascada (como el póster "tones"), foto placeholder
   con cinta, bio, botón "descargar cv" (`cv.pdf`, **no existe todavía**), columnas desde `CV`.
6. **Contacto** (`#contacto`, fondo rosa): "hablemos" gigante que se deforma, filas mail/Instagram/LinkedIn,
   sticker-estallido lima "¡hola!" (`.burst`, el polígono lo genera el JS).
7. **Footer**.

## Gimmicks globales (script.js)

- **Cursor custom**: estrella lima; sobre elementos con `data-cursor="view|play|close|hi"` muestra etiqueta (textos en `I18N`, claves `cursor.*`).
- **Letras que se deforman** (`.deform` + `data-split`, `data-wdth`, `data-wght`): ejes variables de Anybody según cercanía del mouse; sin mouse, onda automática.
- **Letras que cambian de tipografía** (`.swap`: por letra; `.swap-word`: palabra entera) al pasar el mouse.
- **Distorsión líquida** (`.liquid`, `data-liquid`): filtro SVG `#liquid` al hover (tarjetas, foto de sobre mí).
- **Idioma es/en**: todo texto con `data-i18n="clave"`; se guarda en localStorage. Por defecto español.
- Respeta `prefers-reduced-motion`. Grano animado global (`.grain`).

## Contenido pendiente (todo es placeholder)

- **Imagen del hero**: tiene un error de tipeo "multi**emd**ial". Sofía va a pasar versiones nuevas:
  compu **2560×1920 (4:3)** con el nombre en el 60 % central del alto y 90 % del ancho; celular **1080×2340**.
  Al recibirlas: sacar el recorte de bordes del shader (`CX0…CY1`) si no hace falta y cargar una u otra según la pantalla.
- Reel 2026 (link de YouTube nuevo).
- `PROJECTS`: el **primero real** es "Ethel Cain" (posters, 4 imágenes en `assets/ethel-cain/`, bajadas del carrusel de
  Pinterest de Sofía; año 2025 y herramienta Photoshop confirmados por ella). Segundo real: "La Buena Fortuna"
  (posters, 6 imágenes en `assets/la-buena-fortuna/`, slides 1–5 y 7 de su post de Instagram; posters para el cuarto
  del videoclip de Avril Lerman + revista; año 2025 y Photoshop confirmados por ella). **Fotografía no usa proyectos**:
  fotos sueltas en `PHOTOS` (10 de Buenos Aires Extremo 4 / Billboard AR, nov 2024, en `assets/fotografia/`, de su post
  de Instagram); en `trabajos.html?c=foto` se ven en grilla de 4 con 6 px de separación y click = visor grande
  (`.lightbox`, flechas, ← →, Esc, deslizar). Miniatura del selector `COVERS.foto` = fotos 08 (Mundo Grosso, adelante), 04 (confeti), 06.
  Se borraron los 3 proyectos inventados de foto. **Motion real**: "Lemon — Tarjeta de crédito" (animación 3D para el
  lanzamiento de la tarjeta de Lemon Cash, TikTok de @lemonapp_ar, ene 2026). Video propio en `assets/lemon/lemon.mp4`
  (H.264 576×1024; la versión 720p de TikTok es H.265 y no anda en todos los navegadores) + 6 capturas `01–06.jpg`.
  Campo `video` en `PROJECTS`: en el modal (`.modal-panel.has-video`, `#mVideo`) el video va **arriba a la izquierda**
  y el título + texto + datos **a la derecha** (pedido de Sofía); capturas abajo de a tres; en celular, una columna.
  Con controles, sin autoplay, se pausa al cerrar. `COVERS.motion` = 01, 05, 06. Herramientas: After Effects · Blender. El server local ahora sirve `.mp4` con soporte de rangos (para poder adelantar).
  Los demás proyectos siguen inventados
  (textos "Texto de ejemplo", arte generado con CSS). Para sumar uno real: agregar `imgs: [...]` (la 1.ª = miniatura;
  en el modal se ven todas, de a dos). Las miniaturas del selector de la home se eligen en `COVERS` (posters = imágenes 1–3 de Ethel Cain).
- `CV` (años "20XX", lugares entre corchetes), bio (`about.p1/p2`), foto de "sobre mí", `cv.pdf`.
- Contacto: `hola@tumail.com`, `@tuusuario`, `/in/tuusuario` (en `index.html`).
- Publicar: todavía no (plugin de Netlify instalado, sin autorizar).

## Historial de decisiones (no volver a proponer lo rechazado)

- Hero: v1 tipográfico con stickers → v2 composición tipográfica en relieve → **v3 foto propia de Sofía + hundido WebGL** (actual).
- Entre hero y reel se eliminaron las cintas amarilla/rosa ("EXCESO / ABUNDANCIA").
- Reel: probado y **descartado** — ventana-estrella rosa con "REEL" líquido que se abría al scrollear; borde de papel
  rasgado; fondo verde lima; reel como afiche encimado sobre el hero; velo rosa + duotono + tipografía con barrido.
  **Actual: partículas líquidas que forman el reel** (inspirado en una imagen de manchas iridiscentes sobre gris).
- Sofía quiere: llegar rápido al trabajo (reel temprano), letras de "REEL" no muy separadas, nada de autoplay,
  que nunca quede la imagen a pantalla completa sin nada encima (play visible), poco scroll para revelar.
- Reel (nov 2026): la portada formada ocupa **toda la pantalla** (recorte tipo cover); título grande "REEL 2026" + nombre;
  las partículas sueltas se corren un poco con el mouse (formadas, no); botón de play **vidrio blanco** (sin rosa),
  y la etiqueta "▶ play" del cursor igual solo en el reel (las otras etiquetas siguen rosas).
- Trabajos: probado y **descartado** — carrusel tipo CD/cover-flow con 2 por lado; panel tipo "Wii Disc Channel"
  (contenedor, discos redondos, botones abajo); cuadrados de categorías distintas sobre lima; animación "A"
  (el paquete se desliza de costado). **Actual**: paquetes de 3 imágenes sobre blanco + animación B (ver Secciones).
  Para probar diseños nuevos, Sofía prefiere ver primero una página de prueba aparte antes de tocar el sitio.

## Código muerto (se puede limpiar con cuidado)

En `styles.css` quedan bloques de versiones anteriores sin uso: `.hero-name`, `.row-*`, `.chrome-pill`, `.tapes/.tape*`,
`.reel` (viejo, `.reel-frame`, `.play-ring`…), `.reel-meta`, `.mmenu`. En `script.js`: `renderTapes()` (no hay cintas),
claves de `I18N` viejas (`tape.*`, `reel.ring`, `reel.note`, `reel.meta`, `sticker.burst/pill/star`, `hero.kicker`, `hero.touch`),
`#mmenu`/`#menuBtn`. (`.sticker`, `.burst` y `sticker.hi` **sí** se usan en Contacto.)
Desde el selector de trabajos tampoco se usan: `.chip`, `.filters`, `.head-side` (CSS), los listeners de `.chip` ya no
existen, y la clave `work.sub`.
