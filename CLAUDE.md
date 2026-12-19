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
- **No hacer commit ni push hasta que Sofía avise** (dic 2026: "no subas nada a GitHub, yo te aviso cuando subir";
  reemplaza la regla anterior de subir después de cada cambio). Mensajes de commit cortos y claros.
- El repo `gksofi/portfolio` es **público desde el 3 dic 2026** (Sofía: "hacelo público por ahora y después lo pasamos a Netlify"),
  porque GitHub Pages gratis no anda con repos privados. Sitio publicado: **https://gksofi.github.io/portfolio/**
  (se actualiza solo con cada push a `main`). Plan: pasarlo a Netlify y volver el repo a privado.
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
| `trabajos.html` | Ya no se usa: redirige a `index.html#trabajos` (para links viejos) |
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
4. **Trabajos** (`#trabajos`, `.work-mosaic`, **fondo negro**): **muro parejo + índice** (dic 2026, "opción B", elegida por Sofía
   después de una review: el mosaico anterior "parecía un feed de redes de agencia"; referencia: dia.studio). Barra arriba (`.work-bar`, **no se pega** al scrollear:
   a Sofía no le gustaba encima de las piezas; en su lugar, flechita `#workTop` abajo a la derecha que aparece dentro de Trabajos y te lleva a la barra;
   es una **flecha-sticker** de papel arrugado con borde negro y blanco `assets/ui/flecha-sticker.webp` (imagen que pasó Sofía, con el fondo negro sacado;
   15 dic 2026). Antes: una flecha peluda rosa dibujada por Claude con código, que Sofía reemplazó)
   con corchetes: filtros `[ todo ] [ motion ] [ diseño ] [ fotografía ]` (**sin números**, pedido de Sofía) a la izquierda y `[ muro ] [ índice ]`
   a la derecha (`#workViews`, textos `work.wall` / `work.index`). Cada proyecto tiene `tags: [...]` (puede llevar varias).
   **Muro** (`#mosaic`, `.wc`): 4 columnas (2 en celular), todas las piezas **4:5 con recorte** (probé mostrarlas enteras con `contain` y Sofía prefirió el recorte; si a una se le corta el texto, se le hace una miniatura 4:5 aparte, como Dillom); las horizontales (`wide: true`) ocupan
   2 columnas con el mismo alto. Abajo de cada una, siempre visibles: nombre (parte del título antes de " — "), epígrafe en cursiva
   (campo **`kind: { es, en }`** de cada proyecto) y año. Hover: zoom 2 %, el video se reproduce mudo, y las piezas con varias imágenes
   (reels, posters, fotos) pasan rápido (280 ms) por sus portadas (`data-cycle`).
   **Índice** (`#workIndex`): los nombres en Instrument Serif grande, en 3 columnas según la 1.ª etiqueta; con el mouse encima aparece
   la miniatura al lado del cursor (`#workPeek`). **Orden = el de `PROJECTS`** (15 dic 2026, Sofía eligió los 5 primeros): Lemon, Ford, Challengers, Disbelieve,
   Humanos Mejorados, y después Dillom, Núcleo, Oney Fame, Balance, Ethel Cain, Ilustración, La Buena Fortuna, Buenos Aires Extremo 4,
   Animales SOS, Pagni, Natura, Bimo, Xertica, YPF (último, pedido de Sofía). (Las notas de abajo que dicen "va después de X"
   son del orden viejo.) Ya no se usan `small`, `.tile-group` ni las filas de 4 px de `sizeTile()`.
   Pendiente: decidir si juntar o sacar YPF/Bimo/Xertica (propuesta de Claude, sin respuesta).
   Descartado en la misma ronda: destacados grandes + archivo en lista; collage suelto tipo badbadbadbad.com (arrastrable).
   Lemon en el muro usa `tileCover: assets/lemon/muro.jpg` (cuadro de los 12,3 s con las monedas cayendo, recortado 4:5 sin subtítulo; elegida por Sofía);
   `portada.jpg` sigue siendo el póster del video en el modal.
   **Efectos tipo lusion.co** (15 dic 2026, aprobados por Sofía después de una página de prueba; bloque "EFECTOS DEL MURO DE TRABAJOS"
   al final de `script.js`, CSS en "trabajos: efectos tipo lusion.co"): las imágenes/videos del muro se dibujan en un canvas WebGL2
   (`.fx-canvas`, sticky detrás de los textos; las piezas reales quedan transparentes para click/hover; sin WebGL2 o con reduced-motion no hace nada).
   (1) **Estela de color** del mouse (líquida, iridiscente rosa→lila→celeste→lima, deforma un poco). (2) **Entrada de cada pieza** copiada del
   código de Lusion: círculo que crece hasta el rectángulo, zoom hacia atrás, entra corrida y girada; nombre y año se "tipean" con letras al azar,
   epígrafe cae letra por letra. Se arma **cada vez que entra scrolleando para abajo**; scrolleando para arriba aparece ya armada (pedido de Sofía);
   arranca un poco armada (`START_AT = 0.15`). (3) Al scrollear rápido, arriba y abajo de la pantalla se estira apenas de costado (ripple de Lusion).
   Probado y **descartado**: ojo de pez invertido al scrollear ("se ve raro"). No copiado: el hover 3D con profundidad de Lusion (necesita mapas de profundidad).
   Click: pieza de proyecto → **modal** (anterior/siguiente respeta el filtro). Dentro del modal, **click en cualquier imagen
   = visor grande** (`.lightbox`, oscuro, encima del modal; flechas / ← → / deslizar entre las imágenes de ese proyecto; Esc vuelve al modal).
   Videos en el modal: vertical (Lemon) = a la izquierda con el texto al lado (`.has-video`); horizontal (`wide: true`) =
   arriba a todo el ancho (`.has-video-wide`).
   **Balance Session — Intro** (motion, 2026): intro animada de las sesiones musicales de la productora Balance av (YouTube
   pkSGYR4NzVM, VGReklTydO8, NDWg-PcW-VA = sesiones #1–#3, iguales con otro artista). `assets/balance/balance.mp4` = los
   primeros 13 s de la #1 (intro + el chabón diciendo "Balance session", fundido 12,2–13 s; pedido de Sofía; H.264 1080p).
   `01–06.jpg` = capturas de detalle en 4K: 01 aparato con SESSION (aprobada), 02 aparato con la pantalla vacía, apenas girado (cuadro de 1,1 s; 2.º reemplazo, como una captura que mandó Sofía),
   03 pantalla 001 + botonera con aire alrededor (reencuadrada 2 veces; Sofía: las fotos tienen que "vender el render", de calidad y medio editoriales), 04–06 nombres en nubes de las 3 sesiones. Campo `links` = botones
   "ver las sesiones completas" debajo del video (`.m-links`, YouTube en otra pestaña). Descripción escrita por Claude; herramientas vacías: **a confirmar con Sofía**.
   **Humanos Mejorados — El Observador** (2026, tags video + diseño; va 3.º, después de Balance): serie de divulgación de
   El Observador Argentina con Victoria Costa Paz (playlist de YouTube `PLA1qUJkEqP-w`). Sofía hizo edición, motion graphics e
   identidad visual (confirmado). Episodios **de YouTube adentro del modal** (elección de Sofía, no se bajan): `reels` con `yt: 'ID'`
   + `wide: true` → arriba a todo el ancho, portada con play de vidrio y el iframe se crea recién al tocarlo (`ytPlay`; se quita al
   cerrar). Con un solo episodio no hay flechitas ni miniaturas; con 2+ aparecen debajo del video (`.m-side-in`, `.mp-thumbs.wide`).
   Ep. 1 = `Jt07q-MY-Y8` (portada `assets/humanos-mejorados/01.jpg` = maxresdefault de YouTube). **Pendiente: sumar el ep. 2**
   `plyvzyI3tRI` ("3 cambios de palabras…"), que el 3 dic 2026 todavía no estaba estrenado: bajar su portada como `02.jpg` y
   agregarlo a `reels`. Sin stills. Herramientas vacías y texto escrito por Claude: **a confirmar**.
   **Animales SOS — La Nación** (2024, tag video): de la nota interactiva de La Nación
   (lanacion.com.ar/sociedad/juguemos-que-animal-queres-ser-nid30112024/), **solo los 4 reels de la conductora** (los que se abren con
   el play debajo de cada tarjeta: nutria, yaguareté, ballena, puma; JW Player 6TGTjr4g, S17ryKPT, AXNzSO0c, HiRdissP).
   **NO** los videos cortos de chicos con filtros de cara AR ni los personajes 3D (ya me equivoqué una vez: Sofía no los quiere).
   `assets/animales-sos/*.mp4` = versión 720×1280 (2,5–3,5 min, ~20–27 MB c/u) + una portada `.jpg` por reel (su placa de título "SOS …").
   Campo `reels: [...]`: en el modal se ve **uno principal** (layout como Lemon) con flechitas y **4 miniaturas abajo** (placa de título
   de cada uno, la activa con borde lima) para que se note que son 4 (`.m-player`, `.mp-arrow`, `.mp-thumbs`, función `showReel`;
   pedido de Sofía). Las miniaturas, "01 / 04 · puma" y el link van en la **columna derecha, debajo del texto**
   (`#mSide` en index.html, área `side` de la grilla; en celular, justo debajo del video; sin etiqueta "4 videos" en el mosaico, ella no la quiso). Orden: puma, nutria, yaguareté, ballena.
   En el mosaico **no** se reproduce: con el mouse encima pasa rápido (280 ms) por las 4 portadas (`kind: 'cycle'`,
   `data-cycle`; pedido de Sofía). `tileVideo` = cuál arranca primero en el modal (puma; portada = placa "SOS puma — Aventureros en problemas").
   Stills: **solo 3** (pedido de Sofía): `01` placa "SOS nutria gigante", `02` pregunta + zócalo "Mili Masini",
   `03` respuesta marcada. (Los `04–11.jpg` de la carpeta quedaron sin usar: otras placas, hojas, burbujas.)
   Ojo: `.modal-panel` tiene alto fijo, por eso en `.has-video` las filas son `min-content` + una `auto` vacía (no `1fr`):
   con `1fr` un video más alto que el texto pisaba las capturas. `linksLabel` = texto del botón
   ("ver la nota completa"). Descripción y rol escritos por Claude, herramientas vacías: **a confirmar con Sofía**.
   **Pagni en reels — La Nación** (2024, tag video): 11 reels de @lanacioncom en Instagram (ene–may 2024) que Sofía editaba
   con recortes de la columna de Carlos Pagni (6 dicen "Por Carlos Pagni"; los otros 5 son declaraciones de Milei y "Cristina IA",
   mismo diseño: fondo azul, texto palabra por palabra, collages). Bajados con yt-dlp sin login. `assets/pagni/01–11.mp4` (720×1280,
   orden por fecha) + `01–11.jpg` portadas (un collage de cada uno). Mismo armado que Animales SOS (`reels`, cycle en el mosaico);
   con más de 6 reels las miniaturas van de a 6 (`.mp-thumbs.many`). Sin stills ni link. Herramientas: Premiere (confirmado por Sofía). Título, texto y rol escritos por Claude: **a confirmar**.
   IDs: C2P1-JKhPBv, C2Qs0DpPjd5, C2srkTvNW1W, C20DXIOByJQ, C3izJuzNM3d, C4L-fDtsfo3, C4eNzP5tAj9, C5CHMKbsyiA, C5oECl2vY7X, C6MuL6chKXX, C6e4TJaMgvZ.
   **Datos en reels — La Nación** — **SACADO del sitio (9 dic 2026, pedido de Sofía)**; los archivos siguen en `assets/datos-ln/`. Era (2024, tag video, va después de Pagni; dic 2026): 5 reels de @lanacioncom con gráficos animados de datos
   (Sofía: "videos representando datos para La Nación"). IDs en su orden: C1NHDMao4-W (mesa navideña, dic 2023), C2dd91KJolU (paros en democracia),
   C2e3PQBvULQ (días hasta el primer paro), C4tcy54Kitr (100 días de Milei, dice "Edición: @gksofi"),
   C6ERQoDIA0P (inflación mes a mes, abr 2024). `assets/datos-ln/01,02,04,05,06.mp4` (720×1280 H.264; el 03, inflación interanual C3oFkz1qcC8, Sofía lo sacó) + `.jpg` = portada del post. Mismo armado que Pagni (`reels`, cycle).
   Instagram ya **no deja bajar sin cuenta** (yt-dlp: rate-limit): se bajaron desde el Chrome de Sofía con su sesión (extensión Claude in Chrome),
   juntando todo en un solo archivo porque Chrome frenaba las descargas múltiples. Texto escrito por Claude, herramientas vacías: **a confirmar**.
   **Natura — #hacelogirar** (2022, tag video, va después de Datos en reels; dic 2026): 7 animaciones de las «7 R para una ciudadanía responsable»
   (YouTube shorts, todos subidos el 27 may 2022, **cuadrados 1080×1080**). IDs en orden: rclKtyTs1u8 repensar, nTHEOB2mgEc reciclar,
   KclQAKL68R4 recuperar, geMLAQJS_QI reparar, nPrjk1G5PN0 reutilizar, 8YZdJEUUQ9I reducir, MJQnDqxF5Z0 reflexionar. `assets/natura/01–07.mp4`
   (yt-dlp, H.264) + `.jpg` = cuadro de la ruleta cayendo en cada R. Armado como Pagni (`reels`) pero **en el mosaico reproduce mudo el 1.er video** con el mouse encima (`tileHoverVideo: true`; pedido de Sofía, las portadas son casi iguales) + `square: true` → clase `.vid-square`
   (recuadro y miniaturas 1:1, si no quedaban franjas negras). Es el "Hacelo Girar" del portfolio viejo (antes no lo quería; ahora sí).
   Texto y rol ("Motion graphics") escritos por Claude, herramientas vacías: **a confirmar**.
   **Ford — Historias de Pasión** (tag video, va después de Natura; dic 2026): 3 spots (el general de Vimeo 612701516 Sofía lo borró; quedan 612707656 Boca
   "La llamada eterna" 45 s, 612708964 River "Lo que pide la jugada" 42 s; FansPower Ford, narra Eduardo Sacheri). **Sofía hizo las animaciones que se
   proyectan** en la pantalla gigante del galpón (dicho por ella). `04` = "El momento esperado" (Copa Libertadores), video 2 del carrusel
   de Instagram de @damigaro (CW9AsTivB7G, dic 2021; Sofía pidió solo ese): venía 720×720 con franjas negras → recortado a 720×404 y llevado a 1280×720. `assets/ford/02–03.mp4` (1920×1080 H.264 + AAC, ~25 MB c/u) + `.jpg` = un cuadro animado de cada uno.
   Vimeo **no deja bajar sin cuenta** (yt-dlp pide login y el navegador de la app pide captcha): se bajaron desde el Chrome de Sofía juntando los pedazos HLS
   (video + audio por separado, unidos con ffmpeg). Armado: `reels` + `wide: true` (miniaturas abajo del video). Año 2021 (subidos a Vimeo en sep 2021),
   texto y rol escritos por Claude, herramientas vacías: **a confirmar**.
   **Disbelieve — Videoclip** (tag video, va después de Ford; dic 2026): de su Behance (behance.net/gallery/169249021, "Disbelieve Video Clip | After Effects").
   `assets/disbelieve/disbelieve.mp4` = el videoclip entero (6:32, 1920×1080; el original de Adobe pesaba 248 MB → recomprimido con CRF 25 para
   quedar bajo el límite de 100 MB de GitHub). `01–12.jpg` = los 12 cuadros del Behance (1400×788). Portada en el mosaico = `06` (DISBELIEVE).
   Armado como Balance (`video` + `wide: true` + capturas). Herramienta After Effects (lo dice el título); año 2023 (Behance abr 2023), texto y rol escritos por Claude: **a confirmar**.
   **Plaza Logística — Videocaso** — **SACADO del sitio (9 dic 2026, pedido de Sofía)**; los archivos siguen en `assets/plaza-logistica/`. Era (tag video, va después de Disbelieve; dic 2026): video de sustentabilidad del canal de YouTube de **Lavaworks**
   (vBCD8bkUjfk, 1 sep 2022, 1:55, 1920×1080). `assets/plaza-logistica/plaza.mp4` (yt-dlp, 48 MB) + `portada.jpg` (cuadro de los 50 s, "100 %").
   Armado como Bimo (`video` + `wide: true`, sin stills). Texto y rol escritos por Claude, herramientas vacías: **a confirmar**.
   **YPF — Drones** (tag video, va después de Plaza Logística; dic 2026): del canal de YouTube de **Lavaworks** (OJysH0RK0gQ, 1 sep 2022, 38 s, 1920×1080).
   `assets/ypf-drones/ypf.mp4` + `portada.jpg` (cuadro de los 2,9 s). Armado como Bimo. Texto y rol escritos por Claude, herramientas vacías: **a confirmar**.
   **Bimo — Billetera** y **Xertica Academy** (tag video, van después de Pagni; dic 2026 Sofía pidió sumarlos de su
   **portfolio viejo** `https://gksofi.github.io/sofi/`, de ahí se bajaron video + portada tal cual: `assets/bimo/`, `assets/xertica/`,
   H.264 1280×720, 30 s y 48 s, con faststart). Armado como Balance (`video` + `wide: true`), sin stills. Xertica = 2022 (lo dice su logo);
   año de Bimo (2022), textos, rol y herramientas (vacías) escritos por Claude: **a confirmar**. Probablemente de su etapa en
   Lavaworks (2021–22), sin confirmar. Del portfolio viejo **no** quiso (por ahora): Mundial, Blanco Studio, Tini, SKYY Vodka.
   Ese sitio viejo también tiene su mail/LinkedIn/Instagram reales y un reel en YouTube (`7r84ngO23ds`): no se usaron todavía.
   **Núcleo — Identidad visual** (tag diseño, va antes de Ethel Cain; dic 2026): de su Behance (behance.net/gallery/184979807).
   `assets/nucleo/nucleo.mp4` = animación del logo (5 s, 1920×1080, bajada del reproductor de Adobe tal cual), `portada.jpg` = su último cuadro.
   `01–04.jpg` = **solo las 4 pantallas que eligió Sofía** (grilla constructiva, paleta, tramas, tratamiento de imagen; los PNG originales
   8000×4500 con transparencia, pasados a fondo blanco y 2400 px). El brandbook tiene 18 pantallas; las otras no las quiso.
   Armado como Balance (`video` + `wide: true`), pero con `imgsTop: true`: las pantallas van **pegadas abajo del video, de a dos**, antes del título (pedido de Sofía; clase `.imgs-top`). Año 2023 (subido a Behance en nov 2023), texto y rol escritos por Claude, herramientas vacías: **a confirmar**.
   **Dillom — La carie de tu muela** (tag diseño, va después de Núcleo y antes de Ethel Cain; dic 2026): póster de su Instagram @geka_design
   (DA1m2uyPvIM, oct 2024; caption: "@rip.Dillom saco un discaso este año y su mejor tema merecía un póster"). `assets/la-caries/caries.mp4` = el video
   (7 s, 1080×1920; venía en VP9 → pasado a H.264), `poster.jpg` = cuadro de los **2,4 s** con el póster ya armado (igual a la captura que mandó Sofía),
   `video.jpg` = cuadro de 1 s (miniatura del video). Pedido de Sofía: **primero la captura y con la flechita, el video**. Armado: `reels` que mezcla
   una imagen (`{ img }`) y un video; `showReel` cambia el elemento `.m-video` (img/video) según el tipo. `tileImgs: [...]` = qué imágenes se ven en el mosaico
   (aunque tenga video; si hay varias pasan con el mouse encima); acá solo la captura, quieta. Bajado desde el Chrome de Sofía (API de Instagram con su sesión). Título leído del póster ("LA CARIE DE TU MUELA"), texto y rol
   escritos por Claude, herramientas vacías: **a confirmar**.
   **Oney Fame — C.A.P.S** (tag diseño, va después de Dillom; dic 2026): reel de @geka_design (DHUZWyCPnin, mar 2025). **Mismo armado que Dillom**
   (pedido de Sofía): `assets/caps/caps.mp4` (12,8 s, 720×1280 H.264, tal cual de Instagram), `poster.jpg` = cuadro de los 5 s (el póster está completo
   desde los 3,5 s), `video.jpg` = cuadro de 0,8 s. Texto y rol escritos por Claude, herramientas vacías: **a confirmar**.
   **Challengers — Tapa del soundtrack** (tags diseño + video, va después de Oney Fame; dic 2026): carrusel de Instagram de @geka_design (C-WJdzqhGUL,
   ago 2024; tapa alternativa del soundtrack de Trent Reznor y Atticus Ross). `01.jpg` (con alambre) y `02.jpg` (limpia) = las tapas 1080×1080;
   `original.mp4` = el video tal cual (Instagram solo lo tiene en **360×360**, 8 s; sin usar en el sitio). `visualizer.mp4` = **mockup armado por Claude**
   (pedido de Sofía: "como si fuese un visualizer de Spotify"): 720×1280, 16 s (el video 2 veces). Fondo = **cielo extendido con Firefly** (expansión generativa de Adobe
   de un cuadro del video, 1080×1080 → 1080×1920; el fondo del video es quieto, solo gira la pelota): el video va en el medio (y = 280) con los bordes
   fundidos 28 px. Antes probé el video agrandado y desenfocado de fondo, y estirar las franjas de cielo: Sofía dijo que quedaba raro. Encima va la pantalla "reproduciendo ahora" (tema "Challengers", barra de progreso que avanza, botones; **sin logo de Spotify**). Hecho con
   ffmpeg + un SVG de la interfaz (el SVG no quedó en el repo). En el modal: el mockup como Lemon + las 2 tapas abajo; en el mosaico `tileImgs` = **01 (con alambre, la eligió Sofía) → 02**.
   Texto y rol escritos por Claude, herramientas vacías: **a confirmar**.
   **Ilustración — Procreate** (tag diseño, va después de Challengers; dic 2026): carrusel de @geka_design (DP2PiGWjXsA, oct 2025): ilustración de
   una chica verde con rodetes. `assets/procreate/ilustracion.jpg` (904×1205) + `procreate.mp4` (la ilustración animada, 6,8 s, 720×960; venía en VP9 → H.264)
   + `video.jpg` (cuadro de 1 s). **Mismo armado que Dillom** (elección de Sofía). **Sin descripción**: Sofía pidió no sumar el texto del post
   (`desc` vacío). `ratio34: true` → clase `.vid-34` (recuadro y miniaturas 3:4, si no quedaban franjas negras). Herramienta Procreate (lo dice el post);
   título y rol escritos por Claude: **a confirmar**.
   Lemon tiene `cover: assets/lemon/portada.jpg` = cuadro del video a los **2,17 s** (la tarjeta con el bitcoin grande; lo eligió Sofía; antes era la 01 aclarada).
   Filtro por link: `index.html?c=video|diseno|foto#trabajos`. Link directo a proyecto: `index.html#proyecto-N`.
   **`trabajos.html` ya no se usa**: solo redirige a la home (traduce `?c=motion|posters|foto` viejos).
   Los proyectos inventados (sin `imgs`) se borraron de `PROJECTS`.
5. **Sobre mí** (`#sobre`, **en prueba (16 dic 2026): fondo lila `#a988fb`** (sacado de una muestra que pasó Sofía), letras oscuras, "Trayectoria" en relieve `#b496ff`. Antes probó violeta `#724e91` y, rosa fuerte `var(--pink)` #ff3fa4 como Contacto, relieve `#f2369a`. Antes: gris claro `#b9bac0`, gris grafito `#2b2b2e`, rosa bebé `#f9d6e3` y rosa empolvado `#dca6b8`. Pendiente: buscar qué más sumarle. Los colores están en variables `--ab-*` en `.about`; el título pixelado toma el `color` de `.ab-pix`): mezcla de 2 referencias de Sofía (un "Table of contents" con título
   pixelado gigante + columnas de índice, y un "About me" oscuro con cursiva en relieve). De arriba a abajo:
   - **"sobre mí" pixelado** (`#pixTitle`, `drawPixTitle()` en script.js): Anybody 800 dibujada en un canvas de 40 px de alto, sin
     grises, y agrandada con `image-rendering: pixelated`. Se redibuja al cambiar de idioma ("about me"). Ojo: el canvas necesita su propio
     `font-variation-settings` (si no, hereda el `'wght' 400` del body y sale finita).
   - **Bio** (`about.lead/p1/p2/p3/p4` en `I18N`; texto en inglés escrito por Sofía el 16 dic 2026, "Hi! I'm Sofi Geka…";
     la versión en español la tradujo Claude: a confirmar) + Educación / Premio (desde `CV.edu`, `CV.award`; la fila Herramientas se sacó el 16 dic 2026, pedido de Sofía; `CV.tools` queda sin usar) y a la derecha
     **su retrato como polaroid** (`assets/sobre/retrato.jpg` = su foto en blanco y negro **sin tratamiento**, recortada 4:5; marco blanco
     con borde ancho abajo, "Sofi ✶", torcida 3°, se endereza con hover). Sofía probó un tratamiento sepia/polaroid y **no lo quiso**.
     **En pausa (16 dic 2026)**: tratamiento tipo transfer (foto difusa con grano gris verdoso sobre papel + marco gótico en tinta roja de sello +
     "Sofía / García Katz" en Pinyon Script), según una referencia de Sofía. Lo vio y dijo "está raro": **por ahora queda la polaroid**.
     Archivos de la prueba (sin enlazar): `prueba-retrato.html`, `assets/sobre/retrato-tratado.jpg`, `assets/sobre/marco.png`
     (máscara hecha de una imagen de marco que pasó Sofía, probablemente de Pinterest: revisar si se puede usar antes de publicarla).
   - **Trayectoria** como índice (`CV.exp`: año ancho calado + empresa en cursiva + datos chiquitos `rows` por idioma), con
     "Trayectoria" en cursiva en relieve tono sobre tono detrás (`.ab-emboss`). Orden pedido por Sofía: **primero la bio, después la trayectoria**.
   Textos sacados de su portfolio viejo (gksofi.github.io/sofi): bio traducida, 5 trabajos (El Observador 2025–hoy, La Nación 2023–24,
   Olive World 2023, LASP/Chueco Disney 2022, Lavaworks 2021–22), Escuela Da Vinci, premio Creative LIAisons 2025. Los datos chiquitos
   de cada trabajo los resumió Claude. **Falta: años de la Da Vinci** (dice "[años]").
   Descartado: la cascada "sobre mí" vieja con foto de mentira y CV en 3 columnas; una versión "carpeta anillada" (no le gustó); fotos de
   sus trabajos encimadas al título; un collage de 4 fotos personales. A Sofía **no la termina de convencer** (pidió verla en el sitio igual).
   `prueba-sobre.html` = la página de prueba que se usó para diseñarla (no está enlazada; se puede borrar).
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
  del videoclip de Avril Lerman + revista; año 2025 y Photoshop confirmados por ella). **Fotografía**: dic 2026, Sofía pidió
  que las fotos sean **un solo proyecto**, "Buenos Aires Extremo 4" (10 fotos en `assets/fotografia/`, Billboard AR, nov 2024,
  de su post de Instagram); **tapa = foto 05** (la banda en el escenario). Descripción corta escrita por Claude y
  herramientas vacías (`tools: ''` = esa fila no se muestra en el modal): **a confirmar con Sofía**.
  Se borraron los 3 proyectos inventados de foto. **Motion real**: "Lemon — Tarjeta de crédito" (animación 3D para el
  lanzamiento de la tarjeta de Lemon Cash, TikTok de @lemonapp_ar, ene 2026). Video propio en `assets/lemon/lemon.mp4`
  (H.264 576×1024; la versión 720p de TikTok es H.265 y no anda en todos los navegadores) + 6 capturas `01–06.jpg`.
  Campo `video` en `PROJECTS`: en el modal (`.modal-panel.has-video`, `#mVideo`) el video va **arriba a la izquierda**
  y el título + texto + datos **a la derecha** (pedido de Sofía); capturas abajo de a tres; en celular, una columna.
  Con controles, sin autoplay, se pausa al cerrar. Herramientas: After Effects · Blender. El server local ahora sirve `.mp4` con soporte de rangos (para poder adelantar).
  Los proyectos inventados se borraron.
  Para sumar uno: agregar `imgs: [...]` y `tags: [...]` (la 1.ª imagen es su pieza en el mosaico;
  en el modal se ven todas, de a dos).
- Años de la Escuela Da Vinci en `CV.edu` (dice "[años]"). `cv.pdf` ya no se usa (se sacó el botón).
- Contacto: **ya tiene los datos reales** (15 dic 2026, los pasó Sofía): sgarciakatz@gmail.com, Instagram @gekadesignn, LinkedIn /in/sofia-garcia-katz.
- Publicar: en GitHub Pages por ahora (ver "Git y GitHub"); después Netlify (plugin instalado, sin autorizar).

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
  (el paquete se desliza de costado); selector de paquetes de 3 imágenes sobre blanco + animación B + página aparte
  por categoría (Sofía se arrepintió, dic 2026). **Actual**: mosaico con todo junto + filtros por etiqueta (ver Secciones).
  Para probar diseños nuevos, Sofía prefiere ver primero una página de prueba aparte antes de tocar el sitio.

## Código muerto (se puede limpiar con cuidado)

En `styles.css` quedan bloques de versiones anteriores sin uso: `.hero-name`, `.row-*`, `.chrome-pill`, `.tapes/.tape*`,
`.reel` (viejo, `.reel-frame`, `.play-ring`…), `.reel-meta`, `.mmenu`. En `script.js`: `renderTapes()` (no hay cintas),
claves de `I18N` viejas (`tape.*`, `reel.ring`, `reel.note`, `reel.meta`, `sticker.burst/pill/star`, `hero.kicker`, `hero.touch`),
`#mmenu`/`#menuBtn`. (`.sticker`, `.burst` y `sticker.hi` **sí** se usan en Contacto.)
Desde el selector de trabajos tampoco se usan: `.chip`, `.filters`, `.head-side` (CSS), los listeners de `.chip` ya no
existen, y la clave `work.sub`.
