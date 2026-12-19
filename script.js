/* ============================================================
   Sofía García Katz — portfolio
   1) TEXTOS (es / en)   2) PROYECTOS   3) CV
   Para cambiar contenido, editá solo estas tres partes.
   ============================================================ */

const I18N = {
  es: {
    'nav.reel': 'reel', 'nav.work': 'trabajos', 'nav.about': 'sobre mí', 'nav.contact': 'contacto', 'nav.menu': 'menú',
    'hero.kicker': 'diseñadora multimedial', 'hero.year': 'portfolio ✶ 2026',
    'hero.disc': 'motion graphics ✶ posters ✶ fotografía', 'hero.scroll': 'scrolleá ↓', 'hero.touch': 'pasá el mouse por el metal ✶',
    'sticker.burst': 'motion!', 'sticker.pill': 'posters', 'sticker.star': 'foto', 'sticker.hi': '¡hola!',
    'tape.a': ['exceso', '*abundancia', 'motion', '*posters', 'fotografía', '*tipografía'],
    'tape.b': ['sofía garcía katz', '*portfolio', 'diseño multimedial', '*2026'],
    'reel.title': 'reel', 'reel.ring': 'play reel ✶ play reel ✶ play reel ✶ play reel ✶',
    'reel.meta': 'reel 2026 ✶ motion / tipografía / edición',
    'reel.hint': 'scrolleá para abrir ↓', 'reel.sound': '▶ ver reel',
    'reel.note': 'Acá va tu reel → reemplazá este bloque por tu video (mp4, Vimeo o YouTube).',
    'work.title': 'trabajos', 'work.sub': 'selección de proyectos — hacé click en cada uno',
    'work.all': 'todo', 'work.wall': 'muro', 'work.index': 'índice', 'tag.video': 'edición de video / motion graphics', 'tag.diseno': 'diseño', 'tag.foto': 'fotografía', 'work.motion': 'motion', 'work.posters': 'posters', 'work.photo': 'fotografía',
    'work.ph': 'placeholder',
    'work.back': '← trabajos', 'work.projects': 'proyectos', 'work.photos': 'fotos', 'photo.close': 'cerrar ✕',
    'about.title': 'sobre mí',
    'about.lead': '¡Hola! Soy Sofi Geka, motion designer, artista de VFX y exploradora creativa de Buenos Aires.',
    'about.p1': 'Me muevo entre motion graphics, VFX, modelado 3D, AR, edición de video y diseño, mezclando mundos para darle vida a las ideas. Me encanta experimentar, combinar medios y convertir un «¿y si…?» en un «hagámoslo».',
    'about.p2': 'Estudié Diseño Multimedial en la Escuela Da Vinci, donde armé una base sólida en diseño y narrativa, y la sigo llevando más lejos a fuerza de curiosidad y experimentación.',
    'about.p3': 'Ya sea dirigir un concepto desde cero o hacer bailar píxeles al ritmo de un beat, lo mío son las ideas que se mueven, brillan y hacen sentir algo.',
    'about.p4': 'En resumen: si se puede mover, brillar o transformar, lo hago realidad.',
    'about.edu': 'Educación', 'about.award': 'Premio', 'about.tools': 'Herramientas', 'about.traj': 'Trayectoria', 'about.year': 'año',
    'contact.big': 'hablemos',
    'contact.sub': '¿Un proyecto, una colaboración o solo decir hola? Escribime.',
    'footer.made': 'hecho con exceso ✶', 'footer.top': 'volver arriba ↑',
    'modal.role': 'rol', 'modal.tools': 'herramientas', 'modal.year': 'año',
    'modal.prev': '← anterior', 'modal.next': 'siguiente →', 'modal.close': 'cerrar ✕', 'modal.full': 'ver las sesiones completas:', 'modal.note': 'ver la nota completa:',
    'modal.ph': ['imagen / video 01', 'imagen 02', 'imagen / video 03'],
    'cursor.view': 'ver proyecto', 'cursor.play': '▶ play', 'cursor.close': 'cerrar', 'cursor.hi': '¡escribime!', 'cursor.enter': 'entrar →', 'cursor.zoom': 'ver grande',
  },
  en: {
    'nav.reel': 'reel', 'nav.work': 'work', 'nav.about': 'about', 'nav.contact': 'contact', 'nav.menu': 'menu',
    'hero.kicker': 'multimedia designer', 'hero.year': 'portfolio ✶ 2026',
    'hero.disc': 'motion graphics ✶ posters ✶ photography', 'hero.scroll': 'scroll ↓', 'hero.touch': 'run your mouse over the metal ✶',
    'sticker.burst': 'motion!', 'sticker.pill': 'posters', 'sticker.star': 'photo', 'sticker.hi': 'say hi!',
    'tape.a': ['excess', '*abundance', 'motion', '*posters', 'photography', '*type'],
    'tape.b': ['sofía garcía katz', '*portfolio', 'multimedia design', '*2026'],
    'reel.title': 'reel', 'reel.ring': 'play reel ✶ play reel ✶ play reel ✶ play reel ✶',
    'reel.meta': 'reel 2026 ✶ motion / type / editing',
    'reel.hint': 'scroll to open ↓', 'reel.sound': '▶ play reel',
    'reel.note': 'Your reel goes here → replace this block with your video (mp4, Vimeo or YouTube).',
    'work.title': 'work', 'work.sub': 'selected projects — click to open each one',
    'work.all': 'all', 'work.wall': 'wall', 'work.index': 'index', 'tag.video': 'video editing / motion graphics', 'tag.diseno': 'design', 'tag.foto': 'photography', 'work.motion': 'motion', 'work.posters': 'posters', 'work.photo': 'photography',
    'work.ph': 'placeholder',
    'work.back': '← work', 'work.projects': 'projects', 'work.photos': 'photos', 'photo.close': 'close ✕',
    'about.title': 'about me',
    'about.lead': 'Hi! I’m Sofi Geka, a motion designer, VFX artist, and creative explorer from Buenos Aires.',
    'about.p1': 'I move between motion graphics, VFX, 3D modeling, AR, video editing, and design, blending worlds to bring ideas to life. I love experimenting, mixing mediums, and turning “what if…” into “let’s do it.”',
    'about.p2': 'I studied Multimedia Design at Escuela Da Vinci, where I built a solid foundation in design and storytelling, and kept pushing it further through curiosity and experimentation.',
    'about.p3': 'Whether it’s directing a concept from scratch or making pixels dance to a beat, I’m all about ideas that move, shine, and make people feel something.',
    'about.p4': 'Basically: if it can move, glow, or transform, I’ll make it happen.',
    'about.edu': 'Education', 'about.award': 'Award', 'about.tools': 'Tools', 'about.traj': 'Career', 'about.year': 'year',
    'contact.big': 'let’s talk',
    'contact.sub': 'A project, a collab or just saying hi? Write me.',
    'footer.made': 'made with excess ✶', 'footer.top': 'back to top ↑',
    'modal.role': 'role', 'modal.tools': 'tools', 'modal.year': 'year',
    'modal.prev': '← previous', 'modal.next': 'next →', 'modal.close': 'close ✕', 'modal.full': 'watch the full sessions:', 'modal.note': 'see the full story:',
    'modal.ph': ['image / video 01', 'image 02', 'image / video 03'],
    'cursor.view': 'view project', 'cursor.play': '▶ play', 'cursor.close': 'close', 'cursor.hi': 'write me!', 'cursor.enter': 'enter →', 'cursor.zoom': 'view larger',
  },
};

/* tags: etiquetas del proyecto (puede tener varias): 'video' (edición de video / motion graphics) | 'diseno' | 'foto'
   art: cómo se ve el placeholder (fondo, color, palabra y tipografía).
   imgs: (opcional) fotos reales del proyecto. La primera es la miniatura; al abrirlo se ven todas.
   Si un proyecto tiene imgs, se usan en vez del placeholder. */
const PROJECTS = [
  {
    tags: ['video'], year: '2026',
    title: { es: 'Lemon — Tarjeta de crédito', en: 'Lemon — Credit Card' },
    kind: { es: 'Animación 3D', en: '3D animation' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Animación 3D para el lanzamiento de la tarjeta de crédito de Lemon Cash.',
      en: 'A 3D animation for the launch of the Lemon Cash credit card.',
    },
    role: { es: 'Animación 3D', en: '3D animation' }, tools: 'After Effects · Blender',
    tileCover: 'assets/lemon/muro.jpg',   // portada solo en el muro de Trabajos: cuadro de los 12,3 s (monedas cayendo), recortado 4:5 sin el subtítulo (elegida por Sofía, dic 2026)
    video: 'assets/lemon/lemon.mp4', cover: 'assets/lemon/portada.jpg', // portada = cuadro del video a los 2,17 s (elegido por Sofía)
    imgs: ['assets/lemon/01.jpg', 'assets/lemon/02.jpg', 'assets/lemon/03.jpg',
           'assets/lemon/04.jpg', 'assets/lemon/05.jpg', 'assets/lemon/06.jpg'],
    art: { bg: '#0b0b0c', fg: '#00f076', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'LEMON' },
  },
  // Ford Historias de Pasión: 3 spots de Vimeo (612701516, 612707656, 612708964), 1920×1080; Sofía hizo las animaciones que se proyectan
  {
    tags: ['video'], year: '2021',   // año: los videos se subieron a Vimeo en sep 2021 (a confirmar)
    title: { es: 'Ford — Historias de Pasión', en: 'Ford — Stories of Passion' },
    kind: { es: 'Animaciones', en: 'Animations' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Campaña de Ford con historias reales de hinchas. En un galpón enorme, las historias cobran vida en una pantalla gigante: hice las animaciones que se proyectan, ilustradas y en movimiento, que acompañan el relato de cada hincha, de Boca y de River.',
      en: 'A Ford campaign built on real fans’ stories. In a huge warehouse, each story comes to life on a giant screen: I made the projected animations, illustrated and in motion, that go along with each fan’s story, from Boca and River.',
    },
    role: { es: 'Animación de las proyecciones', en: 'Projected animations' }, tools: '',   // herramientas: a confirmar con Sofía
    wide: true,
    reels: [
      ['02', 'La llamada eterna (Boca Juniors)', 'The eternal call (Boca Juniors)'],
      ['03', 'Lo que pide la jugada (River Plate)', 'What the play calls for (River Plate)'],
      ['04', 'El momento esperado (Copa Libertadores)', 'The long-awaited moment (Copa Libertadores)'],   // del carrusel de @damigaro (IG CW9AsTivB7G, video 2), recortado sin franjas negras
    ].map(([n, es, en]) => ({ src: `assets/ford/${n}.mp4`, poster: `assets/ford/${n}.jpg`, label: { es, en } })),
    tileVideo: 0,
    imgs: [],
    art: { bg: '#0f2a2a', fg: '#7fd6c2', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'FORD' },
  },
  // Challengers: carrusel de Instagram de @geka_design (C-WJdzqhGUL, ago 2024): video 360×360 de 8 s + 2 tapas 1080×1080.
  // visualizer.mp4 = mockup armado por Claude (pedido de Sofía): el video como Canvas de Spotify, con la pantalla de "reproduciendo ahora" (sin logo)
  {
    tags: ['diseno', 'video'], year: '2024',
    title: { es: 'Challengers — Tapa del soundtrack', en: 'Challengers — Soundtrack cover' },
    kind: { es: 'Tapa del soundtrack', en: 'Soundtrack cover' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Tapa alternativa para el soundtrack de Challengers, de Trent Reznor y Atticus Ross: una pelota de tenis 3D atravesada por alambre de púas, flotando en el cielo y envuelta en plástico. La versión animada, con la pelota girando y el alambre que se arma y se desarma, montada como el visualizer de un tema.',
      en: 'An alternative cover for Trent Reznor and Atticus Ross’s Challengers soundtrack: a 3D tennis ball wrapped in barbed wire, floating in the sky under plastic shrink-wrap. The animated version, with the ball spinning and the wire building up and coming apart, staged as a track visualizer.',
    },
    role: { es: 'Diseño de tapa y animación', en: 'Cover design and animation' }, tools: '',   // texto, rol y herramientas: a confirmar con Sofía
    video: 'assets/soundtracks/visualizer.mp4', cover: 'assets/soundtracks/visualizer.jpg',   // vertical 720×1280, 16 s (el video original, 2 veces)
    tileImgs: ['assets/soundtracks/01.jpg', 'assets/soundtracks/02.jpg'],   // en el mosaico: la tapa con alambre (elegida por Sofía); con el mouse encima pasa a la otra
    imgs: ['assets/soundtracks/01.jpg', 'assets/soundtracks/02.jpg'],
    art: { bg: '#5aa0e6', fg: '#d6e021', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'CHALLENGERS' },
  },
  // Disbelieve: de su Behance (behance.net/gallery/169249021), videoclip animado en After Effects + 12 cuadros
  {
    tags: ['video'], year: '2023',   // año: subido a Behance en abr 2023 (a confirmar)
    title: { es: 'Disbelieve — Videoclip', en: 'Disbelieve — Music video' },
    kind: { es: 'Videoclip', en: 'Music video' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Videoclip animado para «Disbelieve», hecho en After Effects. Ilustración en blanco y negro con mucho contraste —un chico que escapa por el bosque, una moto, acantilados y siluetas— y tipografía gigante que entra al ritmo de la letra.',
      en: 'An animated music video for “Disbelieve”, made in After Effects. High-contrast black-and-white illustration — a boy running through the woods, a motorbike, cliffs and silhouettes — with giant type that hits in time with the lyrics.',
    },
    role: { es: 'Animación y motion graphics', en: 'Animation and motion graphics' }, tools: 'After Effects',   // After Effects lo dice el título del Behance; rol y texto a confirmar
    video: 'assets/disbelieve/disbelieve.mp4', wide: true, cover: 'assets/disbelieve/06.jpg',   // 1920×1080, 6:32, recomprimido para que pese menos de 100 MB
    imgs: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(n => `assets/disbelieve/${n}.jpg`),
    art: { bg: '#0b0b0c', fg: '#efece4', font: "'Anybody'", fv: "'wdth' 60,'wght' 900", word: 'DISBELIEVE' },
  },
  {
    tags: ['video', 'diseno'], year: '2026',
    title: { es: 'Humanos Mejorados — El Observador', en: 'Humanos Mejorados — El Observador' },
    kind: { es: 'El Observador', en: 'El Observador' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Para El Observador Argentina: Humanos Mejorados, una serie de videos de divulgación en la que Victoria Costa Paz derriba mitos sobre el cerebro, la memoria y los hábitos. Edición, motion graphics e identidad visual de la serie.',
      en: 'For El Observador Argentina: Humanos Mejorados («Upgraded Humans»), a popular-science video series in which Victoria Costa Paz debunks myths about the brain, memory and habits. Editing, motion graphics and the series’ visual identity.',
    },
    role: { es: 'Edición de video, motion graphics e identidad visual', en: 'Video editing, motion graphics and visual identity' }, tools: '',   // herramientas: a confirmar con Sofía
    // episodios horizontales de YouTube: se ven adentro del modal (el reproductor se carga recién al tocar play).
    // Para sumar un episodio: agregar { yt: 'ID', poster: ..., label } (la portada se baja de i.ytimg.com/vi/ID/maxresdefault.jpg)
    wide: true,
    reels: [
      { yt: 'Jt07q-MY-Y8', poster: 'assets/humanos-mejorados/01.jpg', label: { es: '3 mitos sobre la memoria', en: '3 myths about memory' } },
    ],
    tileVideo: 0,
    imgs: [],
    art: { bg: '#0b0b0c', fg: '#6ee87a', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'HUMANOS' },
  },
  // Dillom: post de Instagram de @geka_design (DA1m2uyPvIM, oct 2024), póster que se arma en un video vertical de 7 s
  {
    tags: ['diseno'], year: '2024',
    title: { es: 'Dillom — La carie de tu muela', en: 'Dillom — La carie de tu muela' },
    kind: { es: 'Póster', en: 'Poster' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Póster para «La carie de tu muela», de Dillom: una muela hecha de cuerpos enredados, telarañas y tipografía black metal. En el video, el póster se arma capa por capa.',
      en: 'A poster for Dillom’s «La carie de tu muela»: a molar made of tangled bodies, cobwebs and black-metal lettering. In the video, the poster builds up layer by layer.',
    },
    role: { es: 'Diseño de póster y animación', en: 'Poster design and animation' }, tools: '',   // texto, rol y herramientas: a confirmar con Sofía
    // pedido de Sofía: primero la captura del póster ya armado (cuadro de los 2,4 s) y con la flechita, el video
    cover: 'assets/la-caries/poster.jpg',
    reels: [
      { img: 'assets/la-caries/poster.jpg', poster: 'assets/la-caries/poster.jpg', label: { es: 'póster', en: 'poster' } },
      { src: 'assets/la-caries/caries.mp4', poster: 'assets/la-caries/video.jpg', label: { es: 'video', en: 'video' } },
    ],
    tileVideo: 0, tileImgs: ['assets/la-caries/muro.jpg'],   // en el muro: el póster entero en 4:5 (con negro a los costados) para que no se corte el texto (pedido de Sofía)
    imgs: [],
    art: { bg: '#0b0b0c', fg: '#fff', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'DILLOM' },
  },
  // Núcleo: de su Behance (behance.net/gallery/184979807), animación del logo + 4 pantallas del brandbook que eligió Sofía
  {
    tags: ['diseno'], year: '2023',   // año: el proyecto se subió a Behance en nov 2023 (a confirmar)
    title: { es: 'Núcleo — Identidad visual', en: 'Núcleo — Visual identity' },
    kind: { es: 'Identidad visual', en: 'Visual identity' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Identidad visual para Núcleo: logo con grilla constructiva, un isotipo que late como una célula, paleta ácida, tramas y un tratamiento de imagen con formas líquidas. La idea: transformar el vínculo de afuera hacia adentro, hasta llegar al núcleo, la versión más genuina.',
      en: 'Visual identity for Núcleo: a logo built on a construction grid, an icon that pulses like a cell, an acid palette, patterns and an image treatment with liquid shapes. The idea: transforming the bond from the outside in, all the way to the core, its most genuine version.',
    },
    role: { es: 'Identidad visual y animación del logo', en: 'Visual identity and logo animation' }, tools: '',   // herramientas: a confirmar con Sofía
    video: 'assets/nucleo/nucleo.mp4', wide: true, cover: 'assets/nucleo/portada.jpg',   // horizontal 1920×1080, 5 s
    imgs: ['assets/nucleo/01.jpg', 'assets/nucleo/02.jpg', 'assets/nucleo/03.jpg', 'assets/nucleo/04.jpg'],   // PNG con fondo blanco
    imgsTop: true,   // pedido de Sofía: las pantallas van pegadas abajo del video, antes del título
    art: { bg: '#c1ff72', fg: '#7c00dd', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'NÚCLEO' },
  },
  // Oney Fame: reel de Instagram de @geka_design (DHUZWyCPnin, mar 2025), póster que se arma en un video vertical de 12,8 s (mismo armado que Dillom)
  {
    tags: ['diseno'], year: '2025',
    title: { es: 'Oney Fame — C.A.P.S', en: 'Oney Fame — C.A.P.S' },
    kind: { es: 'Póster', en: 'Poster' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Póster para «C.A.P.S», de Oney Fame: su retrato en un recuadro azul rodeado de ornamentos tribales blancos, el título en bloque y una frase del tema en letras de grafiti, sobre papel azul gastado. En el video, el póster se arma capa por capa.',
      en: 'A poster for Oney Fame’s «C.A.P.S»: his portrait in a blue frame surrounded by white tribal ornaments, block-letter title and a line from the song in graffiti lettering, over worn blue paper. In the video, the poster builds up layer by layer.',
    },
    role: { es: 'Diseño de póster y animación', en: 'Poster design and animation' }, tools: '',   // texto, rol y herramientas: a confirmar con Sofía
    // primero la captura del póster ya armado (cuadro de los 5 s) y con la flechita, el video
    cover: 'assets/caps/poster.jpg',
    reels: [
      { img: 'assets/caps/poster.jpg', poster: 'assets/caps/poster.jpg', label: { es: 'póster', en: 'poster' } },
      { src: 'assets/caps/caps.mp4', poster: 'assets/caps/video.jpg', label: { es: 'video', en: 'video' } },
    ],
    tileVideo: 0, tileImgs: ['assets/caps/poster.jpg'],   // en el mosaico: solo la captura, quieta
    imgs: [],
    art: { bg: '#0b2a7a', fg: '#fff', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'CAPS' },
  },
  {
    tags: ['video'], year: '2026',
    title: { es: 'Balance Session — Intro', en: 'Balance Session — Intro' },
    kind: { es: 'Intro animada', en: 'Animated intro' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Intro animada de Balance Session, las sesiones musicales de la productora Balance av. Un aparatito 3D rosa marca el número de sesión y el nombre de cada artista se arma con nubes. Por ahora son tres capítulos: Diego Smith, Pausrrrr y Soffyy.',
      en: 'Animated intro for Balance Session, the music sessions by production company Balance av. A little pink 3D device counts the session number and each artist’s name forms out of clouds. Three episodes so far: Diego Smith, Pausrrrr and Soffyy.',
    },
    role: { es: 'Intro animada', en: 'Animated intro' }, tools: '',   // herramientas: vacío = no se muestra
    // intro de la sesión #1 (los primeros 8 s del video de YouTube pkSGYR4NzVM), horizontal 1920×1080
    video: 'assets/balance/balance.mp4', wide: true,
    // botones debajo del video para ver cada sesión entera en YouTube (se abren en otra pestaña)
    links: [
      { label: '#1 Diego Smith', url: 'https://www.youtube.com/watch?v=pkSGYR4NzVM' },
      { label: '#2 Pausrrrr', url: 'https://www.youtube.com/watch?v=VGReklTydO8' },
      { label: '#3 Soffyy', url: 'https://www.youtube.com/watch?v=NDWg-PcW-VA' },
    ],
    // capturas de detalle (las 3 primeras de la sesión #1; los nombres en nubes de las sesiones #1, #2 y #3)
    imgs: ['assets/balance/01.jpg', 'assets/balance/02.jpg', 'assets/balance/03.jpg',
           'assets/balance/04.jpg', 'assets/balance/05.jpg', 'assets/balance/06.jpg'],
    art: { bg: '#8fb8e8', fg: '#ff5f8f', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'BALANCE' },
  },
  {
    tags: ['diseno'], year: '2025',
    title: { es: 'Ethel Cain', en: 'Ethel Cain' },
    kind: { es: 'Posters', en: 'Posters' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Serie de cuatro posters inspirados en la música de Ethel Cain y su disco Preacher’s Daughter. Encaje, piel de ciervo, papel en relieve y caligrafía, en una paleta cálida y gastada de gótico americano.',
      en: 'A series of four posters inspired by Ethel Cain’s music and her album Preacher’s Daughter. Lace, deer hide, embossed paper and calligraphy in a warm, worn Southern Gothic palette.',
    },
    role: { es: 'Diseño de posters, tipografía', en: 'Poster design, typography' }, tools: 'Photoshop',
    imgs: ['assets/ethel-cain/01.jpg', 'assets/ethel-cain/02.jpg', 'assets/ethel-cain/03.jpg', 'assets/ethel-cain/04.jpg'],
    art: { bg: '#efe6d8', fg: '#7a5a3a', font: "'Pinyon Script'", word: 'Ethel Cain' },
  },
  // Ilustración en Procreate: carrusel de Instagram de @geka_design (DP2PiGWjXsA, oct 2025): video 720×960 de 6,8 s + la ilustración 904×1205.
  // Mismo armado que Dillom (pedido de Sofía). Sin descripción: Sofía pidió no sumar el texto del post
  {
    tags: ['diseno'], year: '2025',
    title: { es: 'Ilustración — Procreate', en: 'Illustration — Procreate' },   // título: a confirmar con Sofía
    kind: { es: 'Ilustración', en: 'Illustration' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: { es: '', en: '' },
    role: { es: 'Ilustración y animación', en: 'Illustration and animation' }, tools: 'Procreate',
    cover: 'assets/procreate/ilustracion.jpg',
    reels: [
      { img: 'assets/procreate/ilustracion.jpg', poster: 'assets/procreate/ilustracion.jpg', label: { es: 'ilustración', en: 'illustration' } },
      { src: 'assets/procreate/procreate.mp4', poster: 'assets/procreate/video.jpg', label: { es: 'video', en: 'video' } },
    ],
    tileVideo: 0, ratio34: true, tileImgs: ['assets/procreate/ilustracion.jpg'],   // en el mosaico: solo la ilustración, quieta
    imgs: [],
    art: { bg: '#efe6d8', fg: '#e0156b', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'GK' },
  },
  {
    tags: ['diseno'], year: '2025',
    title: { es: 'La Buena Fortuna', en: 'La Buena Fortuna' },
    kind: { es: 'Posters', en: 'Posters' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Posters para el cuarto de la protagonista en el videoclip de «La Buena Fortuna» de Avril Lerman, pensados para darle vida al set y sumar capas al universo del video. Una estética Y2K de revista adolescente —maneki-neko, galletas de la fortuna, burbujas, stickers holográficos y estrellas— en la paleta turquesa y naranja de la escenografía. También diseñé la revista y las piezas de papel que aparecen en escena.',
      en: 'Posters for the lead’s bedroom in Avril Lerman’s «La Buena Fortuna» music video, made to bring the set to life and add layers to the video’s world. A Y2K teen-magazine look — maneki-neko, fortune cookies, bubbles, holographic stickers and stars — in the set’s turquoise and orange palette. I also designed the magazine and paper props seen on screen.',
    },
    role: { es: 'Diseño de posters y piezas para el set', en: 'Poster and set prop design' }, tools: 'Photoshop',
    imgs: ['assets/la-buena-fortuna/01.jpg', 'assets/la-buena-fortuna/02.jpg', 'assets/la-buena-fortuna/03.jpg',
           'assets/la-buena-fortuna/04.jpg', 'assets/la-buena-fortuna/05.jpg', 'assets/la-buena-fortuna/06.jpg'],
    art: { bg: '#8fd8dc', fg: '#e8562a', font: "'Bagel Fat One'", word: 'AVRU' },
  },
  {
    tags: ['foto'], year: '2024',
    title: { es: 'Buenos Aires Extremo 4', en: 'Buenos Aires Extremo 4' },
    kind: { es: 'Fotografía', en: 'Photography' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Fotos del festival Buenos Aires Extremo 4 para Billboard Argentina, en noviembre de 2024.',
      en: 'Photos from the Buenos Aires Extremo 4 festival for Billboard Argentina, November 2024.',
    },
    role: { es: 'Fotografía', en: 'Photography' }, tools: '',   // herramientas: vacío = no se muestra
    // la 05 (la banda en el escenario) es la tapa
    imgs: ['assets/fotografia/05.jpg', 'assets/fotografia/01.jpg', 'assets/fotografia/02.jpg', 'assets/fotografia/03.jpg',
           'assets/fotografia/04.jpg', 'assets/fotografia/06.jpg', 'assets/fotografia/07.jpg', 'assets/fotografia/08.jpg',
           'assets/fotografia/09.jpg', 'assets/fotografia/10.jpg'],
    art: { bg: '#0b0b0c', fg: '#fff', font: "'Anybody'", word: 'BAE4' },
  },
  {
    tags: ['video'], year: '2024', small: true,   // small: en el mosaico ocupa media columna (más chica; pedido de Sofía, no son lo más importante)
    title: { es: 'Animales SOS — La Nación', en: 'Animales SOS — La Nación' },
    kind: { es: 'La Nación', en: 'La Nación' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Para La Nación: una serie de reels para chicos sobre cuatro animales argentinos en peligro (la nutria gigante, el yaguareté, la ballena franca austral y el puma).',
      en: 'For La Nación: a series of reels for kids about four endangered Argentine animals (the giant otter, the jaguar, the southern right whale and the puma).',
    },
    role: { es: 'Reels', en: 'Reels' }, tools: '',   // rol y herramientas: a confirmar con Sofía
    // varios videos verticales: en el mosaico es UNA pieza (portada = cover); al abrirlo se ven todos en fila
    cover: 'assets/animales-sos/puma.jpg',   // portada en el mosaico: placa "SOS puma — Aventureros en problemas"
    reels: [
      { src: 'assets/animales-sos/puma.mp4', poster: 'assets/animales-sos/puma.jpg', label: { es: 'puma', en: 'puma' } },
      { src: 'assets/animales-sos/nutria.mp4', poster: 'assets/animales-sos/nutria.jpg', label: { es: 'nutria gigante', en: 'giant otter' } },
      { src: 'assets/animales-sos/yaguarete.mp4', poster: 'assets/animales-sos/yaguarete.jpg', label: { es: 'yaguareté', en: 'jaguar' } },
      { src: 'assets/animales-sos/ballena.mp4', poster: 'assets/animales-sos/ballena.jpg', label: { es: 'ballena franca austral', en: 'southern right whale' } },
    ],
    tileVideo: 0,   // qué reel se ve en el mosaico y arranca primero en el modal (0 = el primero): el puma
    links: [{ label: 'La Nación', url: 'https://www.lanacion.com.ar/sociedad/juguemos-que-animal-queres-ser-nid30112024/' }],
    linksLabel: 'modal.note',
    // stills de lo diseñado por Sofía: placas de título, trivias, zócalo, transición de hojas y de burbujas
    imgs: ['assets/animales-sos/01.jpg', 'assets/animales-sos/02.jpg', 'assets/animales-sos/03.jpg'],   // pedido de Sofía: solo estas 3
    art: { bg: '#f2c94c', fg: '#e8574b', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'SOS' },
  },
  {
    tags: ['video'], year: '2024', small: true,
    title: { es: 'Pagni en reels — La Nación', en: 'Pagni in reels — La Nación' },
    kind: { es: 'La Nación', en: 'La Nación' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Para La Nación: reels armados con recortes de la columna de Carlos Pagni y declaraciones de Javier Milei. El texto aparece palabra por palabra al ritmo de la voz, con collages de fotos.',
      en: 'For La Nación: reels built from clips of Carlos Pagni’s column and statements by Javier Milei. The text appears word by word in time with the voice, with photo collages.',
    },
    role: { es: 'Edición de video y motion graphics', en: 'Video editing and motion graphics' }, tools: 'Premiere',   // herramientas confirmadas por Sofía; rol a confirmar
    // 11 reels de @lanacioncom (Instagram, ene–may 2024), en orden de fecha; portadas = un collage de fotos de cada uno
    reels: [
      ['01', 'Milei y Macri', 'Milei and Macri'],
      ['02', 'Las cuasimonedas', 'Quasi-currencies'],
      ['03', 'La dolarización', 'Dollarization'],
      ['04', 'Los líderes de Milei', 'Milei’s heroes'],
      ['05', 'Cristina IA', 'Cristina AI'],
      ['06', 'La fórmula política', 'The political formula'],
      ['07', 'El enfriamiento de la economía', 'The cooling economy'],
      ['08', 'La casta 1 – Milei 0', 'The caste 1 – Milei 0'],
      ['09', 'Milei y Estados Unidos', 'Milei and the US'],
      ['10', 'Más casta que nunca', 'More caste than ever'],
      ['11', 'Una discusión sobre el tiempo', 'An argument about time'],
    ].map(([n, es, en]) => ({ src: `assets/pagni/${n}.mp4`, poster: `assets/pagni/${n}.jpg`, label: { es, en } })),
    tileVideo: 0,
    imgs: [],
    art: { bg: '#101a2e', fg: '#efece4', font: "'Instrument Serif'", fv: 'normal', word: 'PAGNI' },
  },
  // Natura #hacelogirar: 7 shorts de YouTube (may 2022), cuadrados 1080×1080; portada = la ruleta cuando cae en cada R
  {
    tags: ['video'], year: '2022',
    title: { es: 'Natura — #hacelogirar', en: 'Natura — #hacelogirar' },
    kind: { es: 'Motion graphics', en: 'Motion graphics' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Serie de 7 animaciones para Natura dentro de la campaña #hacelogirar: las «7 R para una ciudadanía responsable». Una ruleta gira y cae en cada R —repensar, reciclar, recuperar, reparar, reutilizar, reducir y reflexionar— y una ilustración plana y colorida cuenta con ejemplos simples cómo aplicarla en el día a día.',
      en: 'A series of 7 animations for Natura as part of the #hacelogirar campaign: the “7 Rs for responsible citizenship”. A wheel spins and lands on each R — rethink, recycle, recover, repair, reuse, reduce and reflect — and flat, colorful illustration shows simple everyday ways to put it into practice.',
    },
    role: { es: 'Motion graphics', en: 'Motion graphics' }, tools: '',   // texto, rol y herramientas: a confirmar con Sofía
    reels: [
      ['01', 'Repensar', 'Rethink'],
      ['02', 'Reciclar', 'Recycle'],
      ['03', 'Recuperar', 'Recover'],
      ['04', 'Reparar', 'Repair'],
      ['05', 'Reutilizar', 'Reuse'],
      ['06', 'Reducir', 'Reduce'],
      ['07', 'Reflexionar', 'Reflect'],
    ].map(([n, es, en]) => ({ src: `assets/natura/${n}.mp4`, poster: `assets/natura/${n}.jpg`, label: { es, en } })),
    tileVideo: 0, square: true,   // videos 1080×1080
    tileHoverVideo: true,   // pedido de Sofía: en el mosaico se reproduce el 1.er video con el mouse encima (las portadas son casi iguales)
    imgs: [],
    art: { bg: '#f6efdc', fg: '#e8562a', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: '7R' },
  },
  // Bimo y Xertica: traídos del portfolio viejo (gksofi.github.io/sofi), video + portada tal cual estaban ahí
  {
    tags: ['video'], year: '2022',   // año: a confirmar con Sofía
    title: { es: 'Bimo — Billetera', en: 'Bimo — Wallet' },
    kind: { es: 'Lavaworks', en: 'Lavaworks' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Motion graphics para Bimo, la billetera para pagar con QR y llevar todos tus descuentos: textos animados, la app en el celular y los comercios adheridos.',
      en: 'Motion graphics for Bimo, the wallet to pay by QR and keep all your discounts: animated type, the app on a phone and the partner stores.',
    },
    role: { es: 'Motion graphics', en: 'Motion graphics' }, tools: '',   // herramientas: a confirmar con Sofía
    video: 'assets/bimo/bimo.mp4', wide: true, cover: 'assets/bimo/portada.jpg',   // horizontal 1280×720, 30 s
    imgs: [],
    art: { bg: '#4a1a8a', fg: '#f6c445', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'BIMO' },
  },
  {
    tags: ['video'], year: '2022',   // el logo del final dice «Xertica Academy 2022»
    title: { es: 'Xertica Academy', en: 'Xertica Academy' },
    kind: { es: 'Lavaworks', en: 'Lavaworks' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Video para lanzar Xertica Academy en Latinoamérica: edición dinámica y tipografía cinética a todo cuadro, con cortes al ritmo de la música.',
      en: 'A video launching Xertica Academy across Latin America: fast-paced editing and full-frame kinetic type, cut to the beat of the music.',
    },
    role: { es: 'Edición de video y motion graphics', en: 'Video editing and motion graphics' }, tools: '',   // herramientas: a confirmar con Sofía
    video: 'assets/xertica/xertica.mp4', wide: true, cover: 'assets/xertica/portada.jpg',   // horizontal 1280×720, 48 s
    imgs: [],
    art: { bg: '#0b0b0c', fg: '#e3dc4a', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'XERTICA' },
  },
  // YPF Drones: video de Lavaworks en YouTube (OJysH0RK0gQ, sep 2022), 1920×1080, 38 s
  {
    tags: ['video'], year: '2022',
    title: { es: 'YPF — Drones', en: 'YPF — Drones' },
    kind: { es: 'Lavaworks', en: 'Lavaworks' },   // epígrafe chiquito en Trabajos (debajo del nombre)
    desc: {
      es: 'Motion graphics para YPF, hecho en Lavaworks: cómo usan drones, aviones y nanosatélites para vigilar más de 3000 km de ductos. Tipografía cinética, íconos y un mapa que se dibuja, en el azul y verde de la marca.',
      en: 'Motion graphics for YPF, made at Lavaworks: how they use drones, planes and nanosatellites to monitor over 3,000 km of pipelines. Kinetic type, icons and a map that draws itself, in the brand’s blue and green.',
    },
    role: { es: 'Motion graphics', en: 'Motion graphics' }, tools: '',   // texto, rol y herramientas: a confirmar con Sofía
    video: 'assets/ypf-drones/ypf.mp4', wide: true, cover: 'assets/ypf-drones/portada.jpg',   // portada = cuadro de los 2,9 s (los 3 íconos)
    imgs: [],
    art: { bg: '#14204a', fg: '#2ef0a0', font: "'Anybody'", fv: "'wdth' 120,'wght' 900", word: 'YPF' },
  },
];

/* sobre mí: datos del portfolio viejo de Sofía (gksofi.github.io/sofi). Trayectoria = una columna por trabajo:
   y = año grande, co = empresa (en cursiva), rows = datos chiquitos [etiqueta, texto] en cada idioma */
const CV = {
  exp: [
    { y: '2025', co: 'El Observador', rows: {
      es: [['rol', 'senior multimedia'], ['', 'designer'], ['hasta', 'hoy'], ['hace', 'video · motion · ia']],
      en: [['role', 'senior multimedia'], ['', 'designer'], ['until', 'now'], ['does', 'video · motion · ai']] } },
    { y: '2023', co: 'La Nación', rows: {
      es: [['rol', 'senior multimedia'], ['', 'designer'], ['hasta', '2024'], ['hizo', 'motion · formatos · AR']],
      en: [['role', 'senior multimedia'], ['', 'designer'], ['until', '2024'], ['did', 'motion · formats · AR']] } },
    { y: '2023', co: 'Olive World', rows: {
      es: [['rol', '3D generalist'], ['hizo', 'modelado · texturas'], ['', 'arte del juego']],
      en: [['role', '3D generalist'], ['did', 'modeling · texturing'], ['', 'game art']] } },
    { y: '2022', co: 'LASP', rows: {
      es: [['rol', 'coordinadora'], ['', 'de VFX'], ['serie', 'Chueco (Disney)']],
      en: [['role', 'VFX'], ['', 'coordinator'], ['series', 'Chueco (Disney)']] } },
    { y: '2021', co: 'Lavaworks', rows: {
      es: [['rol', 'motion graphic'], ['', 'designer'], ['hasta', '2022'], ['hizo', 'campañas · tv · redes']],
      en: [['role', 'motion graphic'], ['', 'designer'], ['until', '2022'], ['did', 'campaigns · tv · social']] } },
  ],
  edu: [
    { r: { es: 'Diseño Multimedial', en: 'Multimedia Design' }, p: { es: 'Escuela Da Vinci, Buenos Aires', en: 'Escuela Da Vinci, Buenos Aires' }, y: '[años]' },   // años: a confirmar con Sofía
  ],
  award: [
    { r: { es: 'Creative LIAisons Argentina — 1.er puesto', en: 'Creative LIAisons Argentina — 1st place' },
      p: { es: 'Campaña <i>Preguntas Reales</i> para Faro Digital', en: '<i>Preguntas Reales</i> campaign for Faro Digital' }, y: '2025',
      url: 'https://creatividadargentina.org/tuvimos-nuestras-creative-liaisons-argentina-2025-organizadas-junto-a-lia-awards/',
      link: { es: 'ver el premio ↗', en: 'see the award ↗' } },
  ],
  tools: ['After Effects', 'Premiere Pro', 'Illustrator', 'Photoshop', 'Figma', 'Cinema 4D', 'Blender', 'Runway'],
};

/* ============================================================
   Lo de abajo es el motor del sitio
   ============================================================ */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  const FONTS = [
    "'Instrument Serif', serif", "'Pinyon Script', cursive", "'Silkscreen', monospace",
    "'Rubik Glitch', sans-serif", "'Bagel Fat One', sans-serif", "'Major Mono Display', monospace", "'Monoton', sans-serif",
  ];
  const rnd = a => a[Math.random() * a.length | 0];

  let lang = 'es';
  try { lang = localStorage.getItem('sgk-lang') || 'es'; } catch (e) {}
  const t = k => (I18N[lang][k] ?? I18N.es[k] ?? k);

  /* ---------- partir texto en letras ---------- */
  function split(el, text = el.textContent) {
    el.textContent = '';
    const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = text;
    const wrap = document.createElement('span'); wrap.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach((word, wi) => {
      if (wi) { const sp = document.createElement('span'); sp.className = 'ch sp'; sp.textContent = ' '; wrap.append(sp); }
      const w = document.createElement('span'); w.className = 'word';
      for (const c of word) { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.append(s); }
      wrap.append(w);
    });
    el.append(sr, wrap);
    el._chs = null;
  }

  /* ---------- idioma ---------- */
  function renderTexts() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => {
      const v = t(el.dataset.i18n);
      if (Array.isArray(v)) return;
      if (el.hasAttribute('data-split')) split(el, v);
      else if (v.includes('<')) el.innerHTML = v;
      else el.textContent = v;
    });
    $$('#lang b').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
    renderMosaic(); renderCV();
    if (current > -1) fillModal();
  }


  const TAGS = ['video', 'diseno', 'foto'];
  const tagLabel = c => t('tag.' + c);
  const artStyle = a => `--bg:${a.bg};--fg:${a.fg}`;
  const wordStyle = a => `font-family:${a.font};${a.fv ? `font-variation-settings:${a.fv};` : ''}${a.style ? `font-style:${a.style};` : ''}`;

  /* ---------- trabajos: muro parejo + índice (opción B, elegida por Sofía en dic 2026) ----------
     Barra arriba con corchetes: [ todo ] [ motion ] [ diseño ] [ foto ] a la izquierda, [ muro ] [ índice ] a la derecha.
     Muro: grilla de 4 columnas (2 en celular), todas las piezas del mismo alto (4:5); las horizontales (wide) ocupan 2 columnas.
     Nombre + epígrafe (kind) + año siempre visibles abajo. Índice: los nombres en serif grande, en columnas por etiqueta.
     Orden = el de PROJECTS. Filtro por link: ?c=video | diseno | foto. */
  const mosaic = $('#mosaic'), workIdx = $('#workIndex'), workSec = $('#trabajos');
  const urlTag = new URLSearchParams(location.search).get('c');
  let filter = TAGS.includes(urlTag) ? urlTag : 'all', view = 'wall';
  const shortTag = c => c === 'video' ? t('work.motion') : c === 'foto' ? t('work.photo') : tagLabel(c);
  const pname = p => p.title[lang].split(' — ')[0];
  const thumbOf = p => p.tileCover || p.tileImgs?.[0] || p.cover || p.reels?.[0]?.poster || p.imgs?.[0] || '';
  // qué pasa con el mouse encima: video mudo (Lemon, Natura…) o pasar rápido por varias imágenes (reels, posters, fotos)
  const PIECES = PROJECTS.map((p, i) => p.tileHoverVideo
      ? { kind: 'video', i, src: p.reels[0].src, poster: p.cover || p.reels[0].poster }
      : p.tileImgs
      ? { kind: 'img', i, src: p.tileImgs[0], list: p.tileImgs.length > 1 ? p.tileImgs : null }
      : p.reels
      ? { kind: 'img', i, src: p.cover || p.reels[0].poster, list: [...new Set([p.cover, ...p.reels.map(r => r.poster)].filter(Boolean))] }
      : p.video
      ? { kind: 'video', i, src: p.video, poster: p.tileCover || p.cover || p.imgs?.[0] || '' }
      : { kind: 'img', i, src: p.imgs?.[0], list: p.imgs?.length > 1 ? p.imgs : null })
    .filter(x => x.src);
  const passes = i => filter === 'all' || PROJECTS[i].tags.includes(filter);

  function renderMosaic() {
    if (!mosaic) return;
    $('#workTabs').innerHTML = ['all', ...TAGS].map(c =>
      `<button class="wtab${c === filter ? ' on' : ''}" data-f="${c}">${c === 'all' ? t('work.all') : shortTag(c)}</button>`).join('');
    $$('#workViews .wview').forEach(b => { b.textContent = t(b.dataset.v === 'wall' ? 'work.wall' : 'work.index'); b.classList.toggle('on', b.dataset.v === view); });
    mosaic.innerHTML = PIECES.map(pc => {
      const p = PROJECTS[pc.i], title = p.title[lang];
      const media = pc.kind === 'video'
        ? `<img src="${pc.poster}" alt="${title}" loading="lazy"><video src="${pc.src}" muted loop playsinline preload="none"></video>`
        : `<img src="${pc.src}" alt="${title}" loading="lazy"${pc.list ? ` data-cycle="${pc.list.join('|')}"` : ''}>`;
      return `<button class="wc${p.wide ? ' wide' : ''}" data-i="${pc.i}" data-cursor="view"${passes(pc.i) ? '' : ' hidden'} aria-label="${title}">
        <span class="m">${media}</span><span class="cap"><span>${pname(p)}<em>${p.kind?.[lang] || ''}</em></span><i>${p.year}</i></span></button>`;
    }).join('');
    // índice: los nombres en columnas según la 1.ª etiqueta de cada proyecto
    workIdx.innerHTML = TAGS.map(c => `<div><h3>${shortTag(c)}</h3><ul>${PIECES.filter(pc => PROJECTS[pc.i].tags[0] === c)
      .map(pc => `<li><button data-i="${pc.i}" data-cursor="view">${pname(PROJECTS[pc.i])}<sup>${PROJECTS[pc.i].year.slice(2)}</sup></button></li>`).join('')}</ul></div>`).join('');
    // precarga las portadas que van a ir cambiando, para que no parpadee
    $$('img[data-cycle]', mosaic).forEach(img => img.dataset.cycle.split('|').slice(1).forEach(src => { new Image().src = src; }));
  }
  if (mosaic) {
    $('#workTabs').addEventListener('click', e => {
      const b = e.target.closest('.wtab'); if (!b || b.dataset.f === filter) return;
      filter = b.dataset.f;
      $$('.wtab').forEach(x => x.classList.toggle('on', x === b));
      mosaic.classList.add('is-switching');
      setTimeout(() => {
        $$('.wc', mosaic).forEach(el => { el.hidden = !passes(+el.dataset.i); });
        mosaic.classList.remove('is-switching');
        if ($('.work-bar').getBoundingClientRect().top < 0) $('.work-bar').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }, reduce ? 0 : 200);
    });
    $('#workViews').addEventListener('click', e => {
      const b = e.target.closest('.wview'); if (!b) return;
      view = b.dataset.v;
      $$('#workViews .wview').forEach(x => x.classList.toggle('on', x === b));
      workSec.classList.toggle('is-index', view === 'index');
      if ($('.work-bar').getBoundingClientRect().top < 0) $('.work-bar').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
    // con el mouse encima: el video se reproduce mudo, o las imágenes pasan rápido (280 ms)
    mosaic.addEventListener('pointerover', e => {
      const tl = e.target.closest('.wc'); if (!tl) return;
      const v = tl.querySelector('video');
      if (v && !reduce) v.play().then(() => tl.classList.add('playing')).catch(() => {});
      const img = tl.querySelector('img[data-cycle]');
      if (img && !img._cyc && !reduce) {
        const list = img.dataset.cycle.split('|'); let k = 0;
        img._cyc = setInterval(() => { k = (k + 1) % list.length; img.src = list[k]; }, 280);
      }
    });
    mosaic.addEventListener('pointerout', e => {
      const tl = e.target.closest('.wc'); if (!tl || tl.contains(e.relatedTarget)) return;
      tl.querySelector('video')?.pause(); tl.classList.remove('playing');
      const img = tl.querySelector('img[data-cycle]');
      if (img?._cyc) { clearInterval(img._cyc); img._cyc = null; img.src = img.dataset.cycle.split('|')[0]; }
    });
    mosaic.addEventListener('click', e => { const b = e.target.closest('.wc'); if (b) openModal(+b.dataset.i); });
    // flechita: se ve mientras estás dentro de Trabajos con la barra ya fuera de la pantalla; te lleva de vuelta a la barra
    const toBar = $('#workTop'), bar = $('.work-bar');
    let topRaf = 0;
    const showTop = () => {
      topRaf = 0;
      const b = bar.getBoundingClientRect(), s = workSec.getBoundingClientRect();
      toBar.classList.toggle('on', b.bottom < 0 && s.bottom > innerHeight * .6);
    };
    addEventListener('scroll', () => { if (!topRaf) topRaf = requestAnimationFrame(showTop); }, { passive: true });
    addEventListener('resize', showTop); showTop();
    toBar.addEventListener('click', () => bar.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }));
    // índice: click abre el proyecto; con el mouse encima aparece la miniatura al lado del cursor
    const peek = $('#workPeek');
    workIdx.addEventListener('click', e => { const b = e.target.closest('button'); if (b) openModal(+b.dataset.i); });
    workIdx.addEventListener('mouseover', e => {
      const b = e.target.closest('button'); if (!b) return;
      peek.innerHTML = `<img src="${thumbOf(PROJECTS[+b.dataset.i])}" alt="">`; peek.classList.add('on');
    });
    workIdx.addEventListener('mouseout', e => { if (e.target.closest('button')) peek.classList.remove('on'); });
    addEventListener('mousemove', e => { if (view === 'index') { peek.style.left = (e.clientX + 24) + 'px'; peek.style.top = (e.clientY - 130) + 'px'; } });
  }

  function renderCV() {
    if (!$('#cvExp')) return;
    $('#cvExp').innerHTML = CV.exp.map(x => `<div class="ab-col"><span class="ab-num">${x.y}</span><span class="ab-co">${x.co}</span>
      <ul>${x.rows[lang].map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul></div>`).join('');
    const entry = x => `<div class="ab-entry"><span><b>${x.r[lang]}</b>${x.p[lang]}${x.url
      ? `<br><a href="${x.url}" target="_blank" rel="noopener">${x.link[lang]}</a>` : ''}</span><i>${x.y}</i></div>`;
    $('#cvEdu').innerHTML = CV.edu.map(entry).join('');
    $('#cvAward').innerHTML = CV.award.map(entry).join('');
    drawPixTitle();
  }
  /* título "sobre mí" pixelado: Anybody bold en un canvas de 40 px de alto, sin grises; el CSS lo agranda sin suavizar */
  function drawPixTitle() {
    const c = $('#pixTitle'); if (!c) return;
    const draw = () => {
      const text = t('about.title'), H = 40, x = c.getContext('2d'), font = `800 ${H}px Anybody`;
      x.font = font; c.width = Math.ceil(x.measureText(text).width) + 4; c.height = Math.round(H * 1.05);
      x.font = font; x.fillStyle = getComputedStyle(c).color; x.fillText(text, 2, Math.round(H * .82));
      const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
      for (let i = 3; i < a.length; i += 4) a[i] = a[i] > 110 ? 255 : 0;
      x.putImageData(d, 0, 0);
    };
    document.fonts.load('800 40px Anybody').then(draw, draw);
  }


  $('#lang').addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('sgk-lang', lang); } catch (e) {}
    renderTexts();
  });

  /* ---------- modal de proyecto ---------- */
  const modal = $('#modal');
  let current = -1, lastFocus = null;
  function fillModal() {
    const p = PROJECTS[current];
    $('#mNum').textContent = `${String(current + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    split($('#mTitle'), p.title[lang]);
    $('#mCat').textContent = p.tags.map(tagLabel).join(' · ');
    $('#mYear').textContent = p.year;
    $('#mYear2').textContent = p.year;
    const hero = $('#mHero'); hero.setAttribute('style', artStyle(p.art));
    hero.hidden = !!p.imgs;   // con fotos reales no hace falta el placeholder grande: se ven todas en la galería
    const w = $('#mWord'); w.textContent = p.art.word; w.setAttribute('style', wordStyle(p.art));
    $('#mDesc').textContent = p.desc[lang];
    $('#mRole').textContent = p.role[lang];
    $('#mTools').textContent = p.tools;
    $('#mTools').parentElement.hidden = !p.tools;   // sin herramientas cargadas, no se muestra esa fila
    const gal = $('#mGallery');
    gal.classList.toggle('photos', !!p.imgs);
    // si tiene video: arriba a la izquierda el video (sin autoplay, con controles), a la derecha título y texto; abajo las capturas
    // video vertical (como Lemon): a la izquierda con el texto al lado. Horizontal (wide: true): arriba, a todo el ancho
    // varios reels (reels: [...]): se ve uno solo, como Lemon, con flechitas para pasar a los otros
    gal.classList.toggle('with-video', !!p.video || !!p.reels);
    // episodios horizontales de YouTube (reels con yt + wide, Humanos Mejorados): arriba a todo el ancho, miniaturas debajo
    $('.modal-panel').classList.toggle('has-video', (!!p.video || !!p.reels) && !p.wide);
    $('.modal-panel').classList.toggle('has-video-wide', (!!p.video || !!p.reels) && !!p.wide);
    $('.modal-panel').classList.toggle('imgs-top', !!p.imgsTop);
    $('.modal-panel').classList.toggle('vid-34', !!p.ratio34);   // ilustración y video 3:4 (Procreate)
    $('.modal-panel').classList.toggle('vid-square', !!p.square);   // videos cuadrados (Natura): recuadro y miniaturas 1:1   // capturas justo debajo del video (Núcleo)
    const vid = $('#mVideo');
    vid.hidden = !p.video && !p.reels;
    const media = p.reels
      ? `<div class="m-player${p.reels.length < 2 ? ' single' : ''}">${p.reels[0].yt ? '<div class="m-video m-yt"></div>' : '<video class="m-video" controls playsinline preload="metadata"></video>'}
          <button class="mp-arrow prev" data-d="-1" aria-label="${t('modal.prev')}"><span></span></button>
          <button class="mp-arrow next" data-d="1" aria-label="${t('modal.next')}"><span></span></button></div>`
      : p.video ? `<video class="m-video" src="${p.video}" poster="${p.cover || p.imgs?.[0] || ''}" controls playsinline preload="metadata"></video>` : '';
    const links = p.links ? `<div class="m-links"><span class="label">${t(p.linksLabel || 'modal.full')}</span>${p.links.map(l =>
        `<a href="${l.url}" target="_blank" rel="noopener" data-cursor="play">${l.label} <span aria-hidden="true">↗</span></a>`).join('')}</div>` : '';
    // con varios reels: cuál se ve + miniaturas + link van en la columna derecha, debajo del texto
    const side = $('#mSide');
    const thumbs = p.reels ? `<p class="label mp-name"${p.reels.length < 2 ? ' hidden' : ''}></p>
         <div class="mp-thumbs${p.reels.length > 6 ? ' many' : ''}${p.wide ? ' wide' : ''}"${p.reels.length < 2 ? ' hidden' : ''}>${p.reels.map((r, k) => `<button data-k="${k}" aria-label="${r.label[lang]}"><img src="${r.poster}" alt="" loading="lazy"><span>${r.label[lang]}</span></button>`).join('')}</div>` + links : '';
    // horizontales: las miniaturas van debajo del video (en la columna de al lado no hay lugar)
    side.hidden = !p.reels || !!p.wide;
    side.innerHTML = p.reels && !p.wide ? thumbs : '';
    vid.innerHTML = !media ? '' : media + (p.reels ? (p.wide ? `<div class="m-side-in">${thumbs}</div>` : '') : links);
    if (p.reels) showReel(p, p.tileVideo || 0);
    gal.innerHTML = (p.imgs
        ? p.imgs.map((src, k) => `<img src="${src}" alt="${p.title[lang]} — ${k + 1}" data-k="${k}" data-cursor="zoom" loading="lazy">`).join('')
        : t('modal.ph').map(x => `<div class="g" style="${artStyle(p.art)}">${x}</div>`).join(''));
  }
  // reproductor de varios reels: cambia el video principal (sin autoplay al entrar; si ya estaba sonando, sigue el nuevo)
  function showReel(p, k, play) {
    const n = p.reels.length; k = (k + n) % n;
    const box = $('#mVideo'), r = p.reels[k];
    let v = $('.m-video', box);
    box.dataset.k = k;
    // la lista puede mezclar imágenes ({ img }) y videos (Dillom): si cambia el tipo, se cambia el elemento
    const want = r.yt ? 'DIV' : r.img ? 'IMG' : 'VIDEO';
    if (v.tagName !== want) {
      if (v.tagName === 'VIDEO') v.pause();
      const n = document.createElement(want.toLowerCase());
      n.className = 'm-video' + (r.yt ? ' m-yt' : r.img ? ' m-still' : '');
      if (want === 'VIDEO') { n.controls = true; n.playsInline = true; n.preload = 'metadata'; }
      v.replaceWith(n); v = n;
    }
    if (r.yt) {
      // YouTube: primero solo la portada con un play; el reproductor se crea al tocarlo (nada de autoplay)
      v.innerHTML = `<button class="yt-poster" data-yt="${r.yt}" data-cursor="play" aria-label="play — ${r.label[lang]}"><img src="${r.poster}" alt=""><span class="yt-btn"><span></span></span></button>`;
      if (play) ytPlay(v);
    } else if (r.img) {
      v.src = r.img; v.alt = `${p.title[lang]} — ${r.label[lang]}`;
    } else {
      v.pause(); v.poster = r.poster; v.src = r.src;
      if (play) v.play().catch(() => {});
    }
    $('.mp-name', modal).textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')} · ${r.label[lang]}`;
    $$('.mp-thumbs button', modal).forEach((b, j) => b.classList.toggle('on', j === k));
  }
  function ytPlay(box) {
    const b = $('.yt-poster', box); if (!b) return;
    const f = document.createElement('iframe');
    f.title = b.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&controls=1&modestbranding=1&playsinline=1&rel=0`;
    b.replaceWith(f);
  }
  const onReelNav = e => {
    const p = PROJECTS[current]; if (!p?.reels) return;
    const yp = e.target.closest('.yt-poster'); if (yp) { ytPlay(yp.parentElement); return; }
    const a = e.target.closest('.mp-arrow, .mp-thumbs button'); if (!a) return;
    const v = $('#mVideo .m-video'), playing = v && (v.tagName === 'VIDEO' ? !v.paused : !!$('iframe', v));
    showReel(p, a.dataset.d ? +$('#mVideo').dataset.k + +a.dataset.d : +a.dataset.k, playing);
  };
  $('#mVideo')?.addEventListener('click', onReelNav);
  $('#mSide')?.addEventListener('click', onReelNav);
  function openModal(i) {
    current = i; fillModal();
    lastFocus = document.activeElement;
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    $('.modal-panel').scrollTop = 0;
    setTimeout(() => $('#mClose').focus({ preventScroll: true }), 50);
  }
  function closeModal() {
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    $$('video', modal).forEach(v => v.pause());   // que no siga sonando el video al cerrar
    $$('iframe', modal).forEach(f => f.remove());  // ni el de YouTube
    current = -1;
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  function step(d) {
    // navega solo entre los proyectos visibles con el filtro actual
    let vis = PROJECTS.map((p, i) => i).filter(i => PROJECTS[i].imgs && (filter === 'all' || PROJECTS[i].tags.includes(filter)));
    if (!vis.includes(current)) vis = PROJECTS.map((p, i) => i).filter(i => PROJECTS[i].imgs);
    const pos = vis.indexOf(current);
    current = vis[(pos + d + vis.length) % vis.length];
    fillModal(); $('.modal-panel').scrollTop = 0;
  }
  if (modal) {
    $('#mClose').addEventListener('click', closeModal);
    $('#mPrev').addEventListener('click', () => step(-1));
    $('#mNext').addEventListener('click', () => step(1));
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    $('#mGallery').addEventListener('click', e => { const im = e.target.closest('img[data-k]'); if (im) lbOpen(PROJECTS[current].imgs, +im.dataset.k); });
  }
  addEventListener('keydown', e => {
    if (current < 0 || lbK > -1) return;   // si el visor está abierto, las teclas son para el visor
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  /* ---------- visor de fotos grandes ----------
     Click en cualquier imagen de un proyecto (dentro del modal) = se abre grande, encima.
     Flechas / ← → / deslizar para pasar entre las imágenes de ese proyecto; Esc, "cerrar" o click afuera para volver. */
  const lb = document.createElement('div');
  lb.className = 'lightbox'; lb.hidden = true;
  lb.innerHTML = `<button class="lb-close label" data-cursor="close"></button>
    <button class="lb-arrow prev" aria-label="←"><span></span></button>
    <img class="lb-img" alt="">
    <button class="lb-arrow next" aria-label="→"><span></span></button>
    <span class="lb-count label"></span>`;
  document.body.append(lb);
  let lbList = [], lbK = -1, lx = null, lbSwiped = false;
  const lbShow = k => {
    lbK = (k + lbList.length) % lbList.length;
    $('.lb-img', lb).src = lbList[lbK];
    $('.lb-count', lb).textContent = `${String(lbK + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}`;
    $('.lb-close', lb).textContent = t('photo.close');
    lb.classList.toggle('single', lbList.length < 2);
  };
  function lbOpen(list, k) { lbList = list; lbShow(k); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-open')); }
  const lbClose = () => { lb.classList.remove('is-open'); lbK = -1; setTimeout(() => { if (lbK < 0) lb.hidden = true; }, 250); };
  $('.lb-close', lb).addEventListener('click', lbClose);
  $('.lb-arrow.prev', lb).addEventListener('click', () => lbShow(lbK - 1));
  $('.lb-arrow.next', lb).addEventListener('click', () => lbShow(lbK + 1));
  lb.addEventListener('click', e => { if (e.target === lb && !lbSwiped) lbClose(); lbSwiped = false; });
  addEventListener('keydown', e => {
    if (lbK < 0) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowRight') lbShow(lbK + 1);
    if (e.key === 'ArrowLeft') lbShow(lbK - 1);
  });
  lb.addEventListener('pointerdown', e => { lx = e.clientX; lbSwiped = false; });
  lb.addEventListener('pointerup', e => { if (lx === null) return; const dx = e.clientX - lx; lx = null; if (Math.abs(dx) > 50) { lbSwiped = true; lbShow(lbK + (dx < 0 ? 1 : -1)); } });

  /* ---------- reel: partículas líquidas que se juntan y forman el reel ----------
     Cada partícula es un "pixel" de la portada del reel. Al principio están desparramadas
     formando manchas líquidas iridiscentes (oscuro, oliva, dorado, rosa, lila); al scrollear
     viajan con un remolino hasta su lugar y arman la imagen. Ahí aparece la portada nítida y el play. */
  const reelSec = $('#reel'), reelStage = $('#reelStage');
  const ASSEMBLED_AT = .78;   // a qué parte del scroll la imagen queda formada
  const SHOW_PLAY_AT = .55;   // desde dónde se ve el botón de play

  const reelTick = (() => {
    if (!reelSec) return () => {};
    const cvs = $('#reelParticles'), poster = $('#reelPoster'), box = $('.reel-sticky');
    const gl = cvs.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false });

    // rectángulo donde se arma el reel
    let rect = { x: 0, y: 0, w: 0, h: 0 };
    function layout() {
      // el reel formado ocupa toda la pantalla (la imagen se recorta tipo "cover", sin deformarse)
      const W = box.clientWidth || innerWidth, H = box.clientHeight || innerHeight;
      rect = { x: 0, y: 0, w: W, h: H };
      reelSec.style.setProperty('--sx', rect.x + 'px'); reelSec.style.setProperty('--sy', rect.y + 'px');
      reelSec.style.setProperty('--sw', rect.w + 'px'); reelSec.style.setProperty('--sh', rect.h + 'px');
    }
    layout();

    // ruido para las manchas (value noise + fbm con "domain warp" para que se vean líquidas)
    let seed = 20; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const perm = new Uint8Array(512); for (let i = 0; i < 256; i++) perm[i] = i;
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];
    const hsh = (i, j) => perm[(perm[i & 255] + j) & 255] / 255;
    function vnoise(x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = hsh(xi, yi), b = hsh(xi + 1, yi), c = hsh(xi, yi + 1), d = hsh(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }
    function fbm(x, y) { let s = 0, a = .5; for (let o = 0; o < 4; o++) { s += a * vnoise(x, y); x = x * 2.03 + 5.1; y = y * 2.03 + 1.7; a *= .5; } return s / .9375; }
    function field(x, y) {
      const qx = fbm(x, y), qy = fbm(x + 5.2, y + 1.3);
      const rx = fbm(x + 3.2 * qx + 1.7, y + 3.2 * qy + 9.2), ry = fbm(x + 3.2 * qx + 8.3, y + 3.2 * qy + 2.8);
      return [fbm(x + 2.6 * rx, y + 2.6 * ry), rx, ry];
    }
    // paleta de la referencia: muy oscuro, oliva, dorado, rosa, lila, celeste
    // (los oscuros ocupan más rango: el dorado, el rosa y el lila quedan como vetas finas)
    const PAL = [[0, [12, 14, 11]], [.22, [36, 44, 28]], [.34, [92, 82, 44]], [.42, [214, 172, 70]], [.47, [240, 222, 150]],
                 [.53, [200, 78, 122]], [.6, [126, 106, 156]], [.66, [156, 176, 200]], [.76, [40, 46, 38]], [1, [12, 14, 11]]];
    function pal(t) {
      t = ((t % 1) + 1) % 1;
      for (let i = 1; i < PAL.length; i++) if (t <= PAL[i][0]) {
        const [t0, c0] = PAL[i - 1], [t1, c1] = PAL[i], k = (t - t0) / (t1 - t0);
        return c0.map((c, j) => (c + (c1[j] - c) * k) / 255);
      }
      return PAL[0][1].map(c => c / 255);
    }

    if (!gl) return () => {};
    const VS = `
      attribute vec2 aStart; attribute vec2 aUV; attribute vec3 aCol; attribute vec2 aR;
      uniform vec2 uRes; uniform vec4 uRect; uniform float uP, uT, uDpr, uCell;
      uniform vec3 uMouse;   // x, y, fuerza (0 = mouse fuera)
      varying vec2 vUV; varying vec3 vCol; varying float vK;
      void main(){
        float k = clamp((uP - aR.x * .42) / .58, 0., 1.);
        k = k * k * (3. - 2. * k);
        vec2 tgt = uRect.xy + aUV * uRect.zw;
        // mientras están sueltas, las manchas se mueven despacio como líquido
        vec2 drift = vec2(sin(uT * .55 + aR.y * 6.28 + aStart.y * .012), cos(uT * .47 + aR.y * 6.28 + aStart.x * .012)) * 7.;
        vec2 from = aStart + drift;
        vec2 dir = tgt - from;
        vec2 pos = mix(from, tgt, k) + vec2(-dir.y, dir.x) * sin(k * 3.14159) * .22 * (aR.y - .5);   // remolino en el viaje
        // el mouse empuja un poco las manchas sueltas (con un leve giro); ya formada la imagen, no
        vec2 dm = pos - uMouse.xy; float dd = length(dm) + .001;
        float push = exp(-dd * dd / 9000.) * uMouse.z * (1. - smoothstep(.0, .35, k)) * (.6 + .8 * aR.y);
        pos += (dm / dd + vec2(-dm.y, dm.x) / dd * .45) * push * 26.;
        vec2 clip = pos / uRes * 2. - 1.;
        gl_Position = vec4(clip.x, -clip.y, 0., 1.);
        gl_PointSize = mix(2.6 + aR.y * 2.8, uCell + .8, k) * uDpr;
        vUV = aUV; vCol = aCol; vK = k;
      }`;
    const FS = `precision mediump float;
      uniform sampler2D uImg; uniform float uHasImg; uniform vec4 uCrop;
      varying vec2 vUV; varying vec3 vCol; varying float vK;
      void main(){
        // sueltas: granos redondos; ya formando la imagen: cuadraditos que se tocan
        vec2 c = gl_PointCoord - .5;
        if (vK < .55 && dot(c, c) > .25) discard;
        vec3 img = mix(vCol, texture2D(uImg, uCrop.xy + vUV * uCrop.zw).rgb, uHasImg);
        gl_FragColor = vec4(mix(vCol, img, smoothstep(.25, .95, vK)), 1.);
      }`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw gl.getProgramInfoLog(prog);
    } catch (err) { console.warn('reel particles', err); return () => {}; }
    gl.useProgram(prog);
    const U = n => gl.getUniformLocation(prog, n);
    const attrs = { aStart: 2, aUV: 2, aCol: 3, aR: 2 }, bufs = {};
    for (const n in attrs) { bufs[n] = gl.createBuffer(); const l = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(l); bufs[n].loc = l; }
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(w => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(f => gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR));
    gl.uniform1i(U('uImg'), 0); gl.uniform1f(U('uHasImg'), 0);
    function loadImg() {
      try { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, poster); gl.uniform1f(U('uHasImg'), 1); }
      catch (err) { console.warn('reel poster', err); }
    }
    poster.addEventListener('load', () => { if (poster.naturalWidth <= 120) poster.src = 'https://i.ytimg.com/vi/nstePKdipyI/hqdefault.jpg'; else loadImg(); });
    if (poster.complete && poster.naturalWidth > 120) loadImg();

    let N = 0, cols = 0, built = false, dpr = 1;
    let msx = -1e4, msy = -1e4, mStr = 0;   // mouse suavizado para empujar partículas
    function build() {
      layout();
      const W = box.clientWidth || innerWidth, H = box.clientHeight || innerHeight;
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
      gl.viewport(0, 0, cvs.width, cvs.height);
      // grilla con la forma de la pantalla y más o menos la misma cantidad de partículas que antes
      const target = W < 700 ? 20000 : 47000;
      cols = Math.max(40, Math.round(Math.sqrt(target * W / H))); const rows = Math.max(40, Math.round(cols * H / W)); N = cols * rows;
      // recorte "cover" de la portada 16:9 para que llene la pantalla sin deformarse
      const a = W / H, IMG = 16 / 9;
      if (a > IMG) { const s = IMG / a; gl.uniform4f(U('uCrop'), 0, (1 - s) / 2, 1, s); }
      else { const s = a / IMG; gl.uniform4f(U('uCrop'), (1 - s) / 2, 0, s, 1); }
      const start = new Float32Array(N * 2), uv = new Float32Array(N * 2), col = new Float32Array(N * 3), rr = new Float32Array(N * 2);
      const sc = 2.3 / H, THR = .57;
      for (let i = 0; i < N; i++) {
        const c = i % cols, r = (i / cols) | 0;
        uv[i * 2] = (c + .5) / cols; uv[i * 2 + 1] = (r + .5) / rows;
        // busca un lugar dentro de una mancha
        let x, y, f, tries = 0;
        do { x = rnd() * W; y = rnd() * H; f = field(x * sc, y * sc); } while (f[0] < THR && ++tries < 60);
        start[i * 2] = x; start[i * 2 + 1] = y;
        // color en anillos desde el borde de la mancha hacia adentro: oscuro → oliva → dorado → rosa → lila
        const depth = Math.min(1, Math.max(0, (f[0] - THR) / .2));
        let rgb = pal(depth * 1.55 + (f[1] - .5) * .5 + .05);
        const edge = Math.min(1, Math.max(0, (f[0] - THR) / .035));   // filo de la mancha, casi negro
        const g = .8 + rnd() * .35;                                   // grano
        rgb = rgb.map(v => Math.min(1, v * (.25 + .75 * edge) * g));
        col.set(rgb, i * 3);
        rr[i * 2] = rnd(); rr[i * 2 + 1] = rnd();
      }
      const put = (n, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, bufs[n]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.vertexAttribPointer(bufs[n].loc, attrs[n], gl.FLOAT, false, 0, 0); };
      put('aStart', start); put('aUV', uv); put('aCol', col); put('aR', rr);
      gl.uniform2f(U('uRes'), W, H); gl.uniform1f(U('uDpr'), dpr);
      built = true;
    }
    // se arma recién cuando la sección se está por ver (no frena la carga de la página)
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !built) build(); }, { rootMargin: '100% 0px' }).observe(reelSec);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (built) build(); else layout(); }, 200); });

    return function tick(now) {
      const r = reelSec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = reduce ? 1 : Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
      reelSec.style.setProperty('--p', p.toFixed(4));
      const open = p >= ASSEMBLED_AT;
      reelSec.classList.toggle('is-open', open);
      reelSec.classList.toggle('show-play', p >= SHOW_PLAY_AT);
      if (open && !reelSec.classList.contains('has-sound')) reelStage.dataset.cursor = 'play';
      else delete reelStage.dataset.cursor;
      // si vuelven a subir y la imagen se desarma, el video se quita
      if (!open && reelSec.classList.contains('has-sound')) { $('#reelFrame')?.remove(); reelSec.classList.remove('has-sound'); }
      if (!built) return;
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(U('uRect'), rect.x, rect.y, rect.w, rect.h);
      gl.uniform1f(U('uCell'), rect.w / cols);
      gl.uniform1f(U('uP'), Math.min(1, p / ASSEMBLED_AT));
      gl.uniform1f(U('uT'), now / 1000);
      // posición del mouse suavizada (las manchas se corren y vuelven despacio)
      const br = box.getBoundingClientRect();
      const inside = !reduce && mx >= br.left && mx <= br.right && my >= br.top && my <= br.bottom;
      if (inside && msx < -1e3) { msx = mx - br.left; msy = my - br.top; }
      msx += (mx - br.left - msx) * .12; msy += (my - br.top - msy) * .12;
      mStr += ((inside ? 1 : 0) - mStr) * .06;
      gl.uniform3f(U('uMouse'), msx, msy, mStr);
      gl.drawArrays(gl.POINTS, 0, N);
    };
  })();

  // click en la imagen formada, en el botón grande o en el de abajo: arranca el video
  reelStage?.addEventListener('click', () => playReel());
  $('#reelPlayBig')?.addEventListener('click', () => playReel());
  $('#reelSound')?.addEventListener('click', () => playReel());
  function playReel() {
    if (!reelSec.classList.contains('is-open')) {
      // si todavía se está armando: termina con un scroll suave y recién ahí arranca
      if (!reelSec.classList.contains('show-play')) return;
      const target = reelSec.getBoundingClientRect().top + scrollY + (reelSec.offsetHeight - innerHeight) * (ASSEMBLED_AT + .04);
      scrollTo({ top: target, behavior: 'smooth' });
      const t0 = performance.now();
      const wait = () => {
        if (reelSec.classList.contains('is-open')) playReel();
        else if (performance.now() - t0 < 2000) requestAnimationFrame(wait);
      };
      requestAnimationFrame(wait);
      return;
    }
    // el video se carga recién acá: nada de autoplay
    if (!$('#reelFrame')) {
      const f = document.createElement('iframe');
      f.id = 'reelFrame'; f.title = 'Reel 2026 — Sofía García Katz';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      f.src = 'https://www.youtube-nocookie.com/embed/nstePKdipyI?autoplay=1&controls=1&modestbranding=1&playsinline=1&rel=0';
      reelStage.append(f);
    }
    reelSec.classList.add('has-sound');
  }

  /* ---------- menú mobile ---------- */
  const mm = $('#mmenu'), mb = $('#menuBtn');
  const setMenu = open => { mm.hidden = !open; mb.setAttribute('aria-expanded', open); document.body.classList.toggle('lock', open); };
  if (mm && mb) {
    mb.addEventListener('click', () => setMenu(mm.hidden));
    $$('a', mm).forEach(a => a.addEventListener('click', () => setMenu(false)));
  }

  /* ---------- estrellas / estallidos ---------- */
  $$('.burst polygon').forEach(p => {
    const n = +p.dataset.n || 14, r2 = +p.dataset.r || 75, pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = Math.PI * i / n - Math.PI / 2, r = i % 2 ? r2 : 100;
      pts.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`);
    }
    p.setAttribute('points', pts.join(' '));
  });

  /* ---------- letras que cambian de tipografía ---------- */
  function swapLetter(ch) {
    if (!ch || ch.classList.contains('sp') || !ch.closest('.swap')) return;
    ch.style.fontFamily = rnd(FONTS);
    ch.classList.add('swapped');
    clearTimeout(ch._t);
    ch._t = setTimeout(() => { ch.style.fontFamily = ''; ch.classList.remove('swapped'); }, 1200);
  }
  document.addEventListener('pointerover', e => { if (e.target.classList?.contains('ch')) swapLetter(e.target); });
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch') return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (el?.classList.contains('ch')) swapLetter(el);
  }, { passive: true });

  // palabras enteras (links): ciclan tipografías al pasar
  document.addEventListener('pointerover', e => {
    const el = e.target.closest?.('.swap-word');
    if (!el || el._iv || el.contains(e.relatedTarget)) return;
    let n = 0;
    el._iv = setInterval(() => {
      el.style.fontFamily = rnd(FONTS);
      if (++n > 5) { clearInterval(el._iv); el._iv = null; }
    }, 70);
  });
  document.addEventListener('pointerout', e => {
    const el = e.target.closest?.('.swap-word');
    if (!el || el.contains(e.relatedTarget)) return;
    clearInterval(el._iv); el._iv = null; el.style.fontFamily = '';
  });

  /* ---------- cursor ---------- */
  const cur = $('.cursor'), curLabel = $('.cursor-label');
  let mx = -1e4, my = -1e4, cx = -1e4, cy = -1e4, lastMouse = -1e4;
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    if (e.pointerType === 'mouse') {
      lastMouse = performance.now();
      if (cx < -1e3) { cx = mx; cy = my; }
      cur.classList.add('is-on');
    }
  }, { passive: true });
  document.addEventListener('pointerover', e => {
    const lbl = e.target.closest?.('[data-cursor]');
    const link = e.target.closest?.('a, button');
    if (lbl) { curLabel.textContent = t('cursor.' + lbl.dataset.cursor); cur.classList.add('has-label'); cur.classList.remove('on-link'); }
    else { cur.classList.remove('has-label'); cur.classList.toggle('on-link', !!link); }
    if (lbl) cur.classList.toggle('is-play', lbl.dataset.cursor === 'play' || lbl.dataset.cursor === 'view');   // "ver" (trabajos) también va en vidrio; al salir mantiene el estilo mientras se achica
  });
  addEventListener('pointerdown', () => cur.classList.add('is-down'));
  addEventListener('pointerup', () => cur.classList.remove('is-down'));
  document.documentElement.addEventListener('mouseleave', () => cur.classList.remove('is-on'));

  /* ---------- distorsión líquida ---------- */
  const disp = $('#liquid feDisplacementMap'), turb = $('#liquid feTurbulence');
  let liqEl = null, liqTarget = 0, liqVal = 0;
  document.addEventListener('pointerover', e => {
    const el = e.target.closest?.('.liquid');
    if (el) {
      if (liqEl && liqEl !== el) liqEl.classList.remove('is-liquid');
      liqEl = el; el.classList.add('is-liquid'); liqTarget = +el.dataset.liquid || 30;
    } else liqTarget = 0;
  });

  /* ---------- letras que se deforman ---------- */
  const visible = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
  $$('.deform').forEach(el => io.observe(el));

  function deform(now) {
    const idle = now - lastMouse > 2200;
    for (const el of visible) {
      const chs = el._chs || (el._chs = $$('.ch', el));
      const R = el.getBoundingClientRect();
      let px = mx, py = my;
      if (idle) { // sin mouse (o en celular): una onda que recorre la palabra sola
        px = R.left + R.width * (.5 + .55 * Math.sin(now / 1500 + R.top * .002));
        py = R.top + R.height * .5;
      }
      const radius = Math.max(160, R.height * 1.15);
      const bw = +el.dataset.wdth || 120, bg = +el.dataset.wght || 900;
      const rects = chs.map(c => c.getBoundingClientRect());
      chs.forEach((c, i) => {
        const r = rects[i];
        let f = Math.max(0, 1 - Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py) / radius);
        f = f * f * (3 - 2 * f);
        c._f = (c._f || 0) + (f - (c._f || 0)) * .16;
        const k = c._f;
        c.style.fontVariationSettings = `'wdth' ${(bw - (bw - 50) * k).toFixed(1)}, 'wght' ${Math.round(bg - (bg - 120) * k)}`;
        c.style.transform = `scaleY(${(1 + .32 * k).toFixed(3)}) skewX(${(-8 * k).toFixed(2)}deg)`;
      });
    }
  }

  /* ---------- hero: el metal se hunde donde pasa el mouse (WebGL) ----------
     Un mapa de alturas (canvas chico) guarda las "marcas" del mouse y se va
     aplanando solo. El shader usa ese mapa para doblar la foto y darle luz y sombra. */
  const foilTick = (() => {
    const hero = $('.hero-foil'); if (!hero || reduce) return () => {};
    const img = $('.foil-img', hero), cvs = $('.foil-gl', hero);
    const gl = cvs.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) return () => {};

    const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
    const FS = `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      varying vec2 v;
      uniform sampler2D uImg, uH;
      uniform vec2 uRes, uTexel;
      uniform float uImgAspect;

      // recorte: se descartan los bordes originales de la foto (la línea del corte del papel)
      const float CX0 = .03, CX1 = .97, CY0 = .035, CY1 = .962;

      // pliega un valor dentro de [a, b] ida y vuelta (espejo sin saltos)
      float fold(float x, float a, float b){ float w = b - a, t = mod(x - a, 2. * w); return a + (t < w ? t : 2. * w - t); }

      // la foto, extendida sin costuras arriba y abajo con arrugas de la misma foto
      vec3 photo(vec2 u){
        float t = 0., edge = CY0, dir = 1., bA = CY0, bB = .2;      // franja lisa de arriba (sin letras)
        if (u.y < CY0) { t = CY0 - u.y; edge = CY0 + .01; dir = 1.; }
        else if (u.y > CY1) { t = u.y - CY1; edge = CY1 - .01; dir = -1.; bA = .8; bB = CY1; }  // franja de abajo
        if (t <= 0.) return texture2D(uImg, clamp(u, vec2(CX0, CY0), vec2(CX1, CY1))).rgb;

        // 1) pegado al borde: espejo continuo, así no hay línea de corte
        vec3 c1 = texture2D(uImg, vec2(fold(u.x + t * .35, CX0, CX1), fold(edge + dir * t, bA, bB))).rgb;
        // 2) más lejos: dos capas de arrugas de la franja lisa, a otra escala y corridas, para que no se repita
        vec3 c2 = texture2D(uImg, vec2(fold(u.x * .42 + .31 + t * .12, CX0, CX1), fold(t * .26 + bA + .02, bA, bB))).rgb;
        vec3 c3 = texture2D(uImg, vec2(fold(u.x * .55 + .57 - t * .1, CX0, CX1), fold(bB - .01 - t * .19, bA, bB))).rgb;
        // tono promedio del borde, para empalmar el brillo
        vec3 avg = vec3(0.);
        for (int k = -3; k <= 3; k++) avg += texture2D(uImg, vec2(clamp(u.x + float(k) * .05, CX0, CX1), edge)).rgb;
        avg /= 7.;
        vec3 ext = (c2 + c3) * .5;
        ext = avg + (ext - avg) * 1.45;                               // recupera contraste de las arrugas
        return mix(c1, ext, smoothstep(.04, .22, t));
      }
      float H(vec2 s){ return max(texture2D(uH, s).r - .06, 0.) / .94; }
      void main(){
        vec2 s = vec2(v.x, 1. - v.y);
        vec2 d = uTexel * 3.;
        float h = H(s);
        vec2 g = vec2(H(s + vec2(d.x, 0.)) - H(s - vec2(d.x, 0.)), H(s + vec2(0., d.y)) - H(s - vec2(0., d.y)));
        // la foto (recortada) entra completa a lo ancho; si sobra alto, sigue el papel
        float viewAspect = uRes.x / uRes.y;
        float cw = CX1 - CX0;
        vec2 iu = vec2(CX0 + s.x * cw, (s.y - .5) * (cw * uImgAspect / viewAspect) + .5);
        iu -= g * .055;                               // el metal se dobla
        vec3 col = photo(iu);
        vec3 n = normalize(vec3(g * 6.5, 1.));        // normal de la superficie hundida
        vec3 L = normalize(vec3(-.55, -.65, .6));     // luz de arriba a la izquierda
        float shade = dot(n, L) - L.z;
        float spec = pow(max(dot(reflect(-L, n), vec3(0., 0., 1.)), 0.), 18.);
        col *= clamp(1. + shade * 1.25, .55, 1.55);
        col += spec * .25 * smoothstep(.01, .08, length(g));
        col *= 1. - h * .06;                          // fondo del hundido, apenas más oscuro
        gl_FragColor = vec4(col, 1.);
      }`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(s); return s; };
    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw gl.getProgramInfoLog(prog);
    } catch (err) { console.warn('foil shader', err); return () => {}; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const tex = unit => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(w => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(f => gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR)); return t; };
    const tImg = tex(0), tH = tex(1);
    gl.uniform1i(U('uImg'), 0); gl.uniform1i(U('uH'), 1);

    // mapa de alturas: blanco = hundido
    const hc = document.createElement('canvas'), hx = hc.getContext('2d');
    const SCALE = .4;
    let W = 0, Hh = 0, ready = false, active = 0, inside = false, px = null, py = null;

    function resize() {
      const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = r.width; Hh = r.height;
      cvs.width = Math.round(W * dpr); cvs.height = Math.round(Hh * dpr);
      hc.width = Math.max(2, Math.round(W * SCALE)); hc.height = Math.max(2, Math.round(Hh * SCALE));
      hx.fillStyle = '#000'; hx.fillRect(0, 0, hc.width, hc.height);
      gl.viewport(0, 0, cvs.width, cvs.height);
      gl.uniform2f(U('uRes'), cvs.width, cvs.height);
      gl.uniform2f(U('uTexel'), 1 / hc.width, 1 / hc.height);
      active = 2;
    }
    function stamp(x, y, strength, radius) {
      const R = radius * SCALE, g = hx.createRadialGradient(x * SCALE, y * SCALE, 0, x * SCALE, y * SCALE, R);
      g.addColorStop(0, `rgba(255,255,255,${strength})`);
      g.addColorStop(.45, `rgba(255,255,255,${strength * .55})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      hx.fillStyle = g; hx.beginPath(); hx.arc(x * SCALE, y * SCALE, R, 0, 7); hx.fill();
    }
    const radius = () => Math.max(26, Math.min(W, Hh) * .038);

    function start() {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tImg);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); }
      catch (err) { console.warn('foil image', err); return; }   // p.ej. abierto como archivo local
      gl.uniform1f(U('uImgAspect'), img.naturalWidth / img.naturalHeight);
      resize(); ready = true; hero.classList.add('gl-on');
    }
    if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
    new ResizeObserver(() => ready && resize()).observe(hero);

    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (px !== null) { // rellena el camino para que la marca sea continua
        const dist = Math.hypot(x - px, y - py), steps = Math.min(30, Math.ceil(dist / (radius() * .25)));
        for (let i = 1; i <= steps; i++) stamp(px + (x - px) * i / steps, py + (y - py) * i / steps, .1, radius());
      } else stamp(x, y, .1, radius());
      px = x; py = y; inside = true; active = 90;   // ~1,5 s después del último movimiento queda liso
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { px = py = null; inside = false; });
    hero.addEventListener('pointerdown', e => { // click: apretón más fuerte
      const r = hero.getBoundingClientRect();
      stamp(e.clientX - r.left, e.clientY - r.top, .7, radius() * 1.6); active = 90;
    });

    return function tick() {
      if (!ready || active <= 0) return;
      // el metal vuelve solo: la marca se borra en ~1 segundo y la palabra queda limpia
      active--;
      if (active <= 0) { hx.fillStyle = '#000'; hx.fillRect(0, 0, hc.width, hc.height); }  // borrado total al final
      else { hx.fillStyle = 'rgba(0,0,0,.06)'; hx.fillRect(0, 0, hc.width, hc.height); }
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tH);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, hc);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  })();

  /* ---------- loop principal ---------- */
  function frame(now) {
    foilTick();
    reelTick(now);
    if (fine) {
      cx += (mx - cx) * .22; cy += (my - cy) * .22;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
    }
    if (!reduce) deform(now);
    liqVal += (liqTarget - liqVal) * .1;
    if (liqEl) {
      disp.setAttribute('scale', liqVal.toFixed(1));
      turb.setAttribute('baseFrequency', `${(.011 + .004 * Math.sin(now / 500)).toFixed(4)} ${(.028 + .008 * Math.cos(now / 650)).toFixed(4)}`);
      if (liqTarget === 0 && liqVal < .3) { liqEl.classList.remove('is-liquid'); liqEl = null; }
    }
    requestAnimationFrame(frame);
  }

  /* ---------- aparición al scrollear ---------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12 });
  function observeReveals() { $$('.reveal:not(.in)').forEach(el => rio.observe(el)); }
  $$('.reel-frame, .ab-grid, .ab-toc, .links, .section-head').forEach(el => el.classList.add('reveal'));

  /* ---------- arranque ---------- */
  $$('[data-split]:not([data-i18n])').forEach(el => { if (el.textContent.trim()) split(el); });
  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();
  renderTexts();
  observeReveals();
  // link directo a un proyecto: tusitio.com/#proyecto-1 (el número es el orden en PROJECTS)
  const m = location.hash.match(/^#proyecto-(\d+)$/);
  if (m && PROJECTS[m[1] - 1] && modal) openModal(m[1] - 1);
  requestAnimationFrame(frame);
})();

/* =====================================================================
   EFECTOS DEL MURO DE TRABAJOS — tipo lusion.co (dic 2026, aprobado por Sofía)
   - Estela de color: el mouse deja una estela líquida de color que
     también dobla un poco las imágenes (simulación chiquita en WebGL2).
   - Entrada de cada pieza (copiada de Featured Work de Lusion): cuando entra
     a la pantalla aparece desde un círculo que crece hasta el rectángulo,
     la imagen hace zoom hacia atrás, entra corrida de costado y girada y se
     acomoda; el nombre se "tipea" con letras al azar y el epígrafe cae letra
     por letra. Se arma cada vez que entra scrolleando para abajo; si entra
     scrolleando para arriba, aparece ya armada.
   - Al scrollear rápido, arriba y abajo de la pantalla las imágenes se
     estiran un poco de costado (el "ripple" de Lusion).
   Cómo funciona: las imágenes/videos del muro se dibujan en un canvas
   (pegado detrás de los textos) y un shader les aplica los efectos.
   Las piezas reales siguen ahí (transparentes) para el click y el hover.
   Si no hay WebGL2 o el usuario pidió menos movimiento, no hace nada.
   ===================================================================== */
(() => {
  const sec = document.getElementById('trabajos');
  const mosaic = document.getElementById('mosaic');
  if (!sec || !mosaic || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ---------- ajustes (para tocar a gusto) ----------
  const TRAIL_RADIUS = 0.055; // grosor de la estela
  const TRAIL_COLOR = 0.6;    // cuánto color tiene la estela (0 = solo deforma)
  const TRAIL_BEND = 1.6;     // cuánto dobla las imágenes la estela
  const RIPPLE_MAX = 0.15;    // estirón máximo al scrollear (Lusion: .15)
  const SHOW_SECS = 1.5;      // lo que tarda el círculo → rectángulo (Lusion: 1,5 s)
  const MOVE_SECS = 2;        // lo que tarda en acomodarse de costado y derecha (Lusion: 2 s)
  const SLIDE = 0.1;          // cuánto entra corrida (fracción del ancho de pantalla)
  const TILT = 0.1;           // cuánto entra girada (radianes, Lusion: .1)
  const START_AT = 0.15;      // arranca la animación ya un poco armada (segundos adelantados; 0 = desde cero)

  const cv = document.createElement('canvas');
  cv.className = 'fx-canvas';
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl2', { alpha: false, antialias: false, premultipliedAlpha: false });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return;
  sec.prepend(cv);

  const scene = document.createElement('canvas');           // acá se dibuja el muro "plano"
  const sx = scene.getContext('2d');

  // ---------- shaders ----------
  const VS = `#version 300 es
  in vec2 p; out vec2 vUv;
  void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

  // estela: guarda velocidad (xy), cantidad de color (z) y tono (w)
  const SIM = `#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 o;
  uniform sampler2D uPrev; uniform vec2 uTexel, uMouse, uMouseV;
  uniform float uAspect, uRadius, uHue, uOn;
  void main(){
    vec2 v = texture(uPrev, vUv).xy;
    vec2 q = vUv - v;                                    // lleva todo con su propia velocidad
    vec4 s = texture(uPrev, q) * .6
           + (texture(uPrev, q + vec2(uTexel.x, 0.)) + texture(uPrev, q - vec2(uTexel.x, 0.))
            + texture(uPrev, q + vec2(0., uTexel.y)) + texture(uPrev, q - vec2(0., uTexel.y))) * .1;
    s.xy *= .955; s.z *= .968;
    vec2 d = vUv - uMouse; d.x *= uAspect;
    float g = exp(-dot(d, d) / (uRadius * uRadius)) * uOn;
    float sp = length(uMouseV);
    s.xy += uMouseV * g * .55;
    s.z = min(s.z + g * clamp(sp * 60., 0., 1.) * .45, 1.4);
    s.w = mix(s.w, uHue, g * .5);
    o = s;
  }`;

  const OUT = `#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 o;
  uniform sampler2D uScene, uTrail; uniform float uRipple, uColor, uBend;
  vec3 pal(float t){                                   // rosa → lila → celeste → lima (iridiscente)
    t = fract(t);
    vec3 a = vec3(1., .25, .64), b = vec3(.72, .55, 1.), c = vec3(.45, .85, 1.), d = vec3(.78, 1., .18);
    return t < .25 ? mix(a, b, t * 4.) : t < .5 ? mix(b, c, t * 4. - 1.) : t < .75 ? mix(c, d, t * 4. - 2.) : mix(d, a, t * 4. - 3.);
  }
  void main(){
    vec4 t = texture(uTrail, vUv);
    vec2 uv = vUv;
    // ripple de Lusion: arriba y abajo de la pantalla se estira de costado según la velocidad del scroll
    uv.x -= (uv.x - .5) * (1. - sin(uv.y * 3.141592)) * uRipple;
    uv -= t.xy * uBend;
    vec3 col = texture(uScene, uv).rgb;
    float dye = smoothstep(0., .9, t.z) * uColor;
    vec3 c = pal(t.w + t.z * .35);
    col = 1. - (1. - col) * (1. - c * dye);            // "trama": suma color sin quemar
    o = vec4(col, 1.);
  }`;

  function prog(fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p, u };
  }
  let sim, out;
  try { sim = prog(SIM); out = prog(OUT); } catch (err) { console.warn('[fx]', err); cv.remove(); return; }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  function makeTex(w, h, float) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (float) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    return t;
  }
  const sceneTex = makeTex(1, 1, false);
  let trail = [], fbos = [], tw = 0, th = 0, W = 0, H = 0, dpr = 1;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    const r = cv.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
    cv.width = scene.width = W; cv.height = scene.height = H;
    tw = Math.max(2, Math.round(r.width / 6)); th = Math.max(2, Math.round(r.height / 6));
    trail.forEach(t => gl.deleteTexture(t)); fbos.forEach(f => gl.deleteFramebuffer(f));
    trail = [makeTex(tw, th, true), makeTex(tw, th, true)];
    fbos = trail.map(t => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return f; });
    dirty = true;
  }

  // ---------- curvas de Lusion ----------
  const sat = x => Math.min(1, Math.max(0, x));
  const lin = (a, b, x) => sat((x - a) / (b - a));
  const expoOut = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  const expoInOut = t => t <= 0 ? 0 : t >= 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;

  // ---------- textos de cada pieza: nombre "tipeado" y epígrafe que cae letra por letra ----------
  const RAND = () => String.fromCharCode(33 + ~~(Math.random() * 93));
  function prepCaption(tile) {
    const span = tile.querySelector('.cap > span'), em = span?.querySelector('em'), yr = tile.querySelector('.cap > i');
    if (!span) return null;
    const node = [...span.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    let name = null;
    if (node) { name = document.createElement('b'); name.className = 'fx-type'; name.textContent = node.textContent; node.replaceWith(name); }
    const cols = [];
    if (em && em.textContent) {
      const txt = em.textContent; em.textContent = ''; em.classList.add('fx-roll');
      for (const ch of txt) {
        const c = document.createElement('span'); c.className = 'fx-col';
        if (ch === ' ') c.style.width = '.3em';
        else for (let g = 0; g < 4; g++) { const b = document.createElement('span'); b.textContent = ch; c.appendChild(b); }
        em.appendChild(c); cols.push(c);
      }
    }
    return { name, nameTxt: name?.textContent || '', yr, yrTxt: yr?.textContent || '', cols, done: false };
  }
  function typeText(el, txt, t) {                     // 40 letras por segundo, con 5 al azar adelante
    if (!el) return;
    const n = Math.min(txt.length, Math.floor(40 * t) - 5), a = Math.min(txt.length, Math.floor(40 * t));
    let s = txt.slice(0, Math.max(0, n)); for (let c = Math.max(0, n); c < a; c++) s += RAND();
    el.textContent = s;
  }
  function animCaption(cap, t) {
    if (!cap || (cap.done && t > 0)) return;
    typeText(cap.name, cap.nameTxt, t); typeText(cap.yr, cap.yrTxt, t);
    const L = cap.cols.length, tt = t * .8;
    cap.cols.forEach((c, f) => {
      const p = L > 1 ? Math.PI / 2 + f / (L - 1) * Math.PI : Math.PI;
      const g = sat(tt - Math.cos(p) / 20);
      c.style.transform = `translateY(-${500 * (1 - expoInOut(g))}%)`;
    });
    cap.done = t > 2;
  }

  // ---------- dibujar el muro "plano" en el canvas 2D ----------
  const st = new WeakMap();                                  // estado de cada pieza
  function cover(el, x, y, w, h, scale, alpha) {
    const iw = el.videoWidth || el.naturalWidth, ih = el.videoHeight || el.naturalHeight;
    if (!iw || !ih) return;
    const s = Math.max(w / iw, h / ih) * scale, dw = iw * s, dh = ih * s;
    sx.globalAlpha = alpha;
    sx.drawImage(el, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }
  function drawScene(cr, dt) {
    let busy = false, idx = 0;
    sx.setTransform(1, 0, 0, 1, 0, 0);
    sx.globalAlpha = 1; sx.fillStyle = '#0b0b0c'; sx.fillRect(0, 0, W, H);
    const fade = +getComputedStyle(mosaic).opacity;
    for (const tile of mosaic.querySelectorAll('.wc')) {
      let s = st.get(tile);
      if (!s) { s = { k: 1, v: 0, t: 0, cap: prepCaption(tile) }; st.set(tile, s); animCaption(s.cap, 0); }
      if (tile.hidden) continue;
      const m = tile.firstElementChild, r = m.getBoundingClientRect();
      const side = idx++ % 2 ? 1 : -1;
      // lo que se ve de verdad: el canvas puede pasarse de la pantalla cuando la sección recién entra
      const top = Math.max(cr.top, 0), bot = Math.min(cr.bottom, innerHeight);
      if (r.bottom < top || r.top > bot || !r.width) {
        // fuera de la pantalla: queda lista para volver a entrar
        if (s.started) { s.started = false; s.t = 0; }
        continue;
      }
      // cada vez que entra scrolleando para abajo, se arma de nuevo;
      // si entra scrolleando para arriba, aparece ya armada (pedido de Sofía)
      if (!s.started) { s.started = true; s.t = scrollDir < 0 ? 99 : START_AT; s.cap && (s.cap.done = false); animCaption(s.cap, s.t); }
      s.t += dt;
      animCaption(s.cap, s.t);
      const show = expoOut(lin(0, SHOW_SECS, s.t)), move = expoOut(lin(0, MOVE_SECS, s.t));
      const hov = tile.matches(':hover'), playing = tile.classList.contains('playing');
      s.k += ((hov ? 1.02 : 1) - s.k) * .12; s.v += ((playing ? 1 : 0) - s.v) * .2;
      if (s.t < MOVE_SECS + .1 || hov || playing || Math.abs(s.k - 1) > .0005 || (s.v > .01 && s.v < .99)) busy = true;

      const w = r.width * dpr, h = r.height * dpr;
      const cx = (r.left - cr.left) * dpr + w / 2, cy = (r.top - cr.top) * dpr + h / 2;
      // (igual que Lusion: las pares entran desde la derecha y las impares desde la izquierda, giradas)
      sx.setTransform(1, 0, 0, 1, cx - (1 - move) * side * SLIDE * .5 * cr.width * dpr, cy);
      sx.rotate((1 - move) * side * -TILT * .5);
      // máscara: círculo que crece hasta ser el rectángulo
      const sw = w * (.7 + .3 * show), sh = h * (.7 + .3 * show);
      const hw = sw / 2, hh = sh / 2, maxD = Math.hypot(hw, hh), mn = Math.min(hw, hh), mx = Math.max(hw, hh);
      const tR = show * maxD;
      const rad = mn * lin(0, mn, tR) * (1 - lin(mx, maxD, tR));
      const bw = Math.min(hw, tR), bh = Math.min(hh, tR);
      sx.save(); sx.beginPath();
      if (sx.roundRect) sx.roundRect(-bw, -bh, bw * 2, bh * 2, Math.min(rad, bw, bh)); else sx.rect(-bw, -bh, bw * 2, bh * 2);
      sx.clip();
      sx.globalAlpha = fade; sx.fillStyle = '#161618'; sx.fillRect(-bw, -bh, bw * 2, bh * 2);
      // la imagen arranca más grande (zoom) y se aleja hasta su tamaño
      const zoom = s.k / (.75 + .25 * show);
      const img = m.querySelector('img'), vid = m.querySelector('video');
      if (img?.complete) cover(img, -w / 2, -h / 2, w, h, zoom, fade);
      if (vid && s.v > .01 && vid.readyState >= 2) cover(vid, -w / 2, -h / 2, w, h, zoom, fade * s.v);
      sx.restore();
    }
    sx.setTransform(1, 0, 0, 1, 0, 0);
    return busy;
  }

  // ---------- mouse y scroll ----------
  const mouse = { x: .5, y: .5, px: .5, py: .5, vx: 0, vy: 0, on: 0 };
  addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) / r.width; mouse.y = 1 - (e.clientY - r.top) / r.height;
    mouse.on = 1;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.on = 0; });
  let dirty = true, lastY = scrollY, scrollDir = 1, sv = 0, hue = 0, visible = false, last = performance.now();
  mosaic.addEventListener('load', () => { dirty = true; }, true);
  mosaic.addEventListener('pointerover', () => { dirty = true; });
  new IntersectionObserver(es => {
    visible = es[0].isIntersecting;
    // al salir de Trabajos, todas quedan listas para volver a armarse
    if (!visible) mosaic.querySelectorAll('.wc').forEach(t => { const s = st.get(t); if (s) { s.started = false; s.t = 0; } });
    if (visible) { dirty = true; last = performance.now(); requestAnimationFrame(tick); }
  }).observe(sec);
  addEventListener('resize', resize);
  // si cambia el idioma o los filtros, el muro se vuelve a armar: hay que redibujar
  new MutationObserver(() => { dirty = true; }).observe(mosaic, { childList: true, attributes: true, subtree: true, attributeFilter: ['hidden', 'src'] });

  let read = 0;
  function tick(now) {
    if (!visible) return;
    requestAnimationFrame(tick);
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (sec.classList.contains('is-index')) return;
    const cr = cv.getBoundingClientRect();
    if (Math.round(cr.width * dpr) !== W || Math.round(cr.height * dpr) !== H) resize();

    // velocidad del scroll → ripple
    const dy = scrollY - lastY; lastY = scrollY;
    if (dy) { dirty = true; scrollDir = Math.sign(dy); }
    sv += (Math.abs(dy) - sv) * .1;
    const ripple = Math.min(RIPPLE_MAX, sv / cr.height * 2.5);

    // velocidad del mouse
    const mvx = mouse.x - mouse.px, mvy = mouse.y - mouse.py;
    mouse.px = mouse.x; mouse.py = mouse.y;
    mouse.vx += (mvx - mouse.vx) * .6; mouse.vy += (mvy - mouse.vy) * .6;
    hue += .0025 + Math.hypot(mvx, mvy) * .8;

    if (dirty) {
      dirty = drawScene(cr, dt);
      gl.bindTexture(gl.TEXTURE_2D, sceneTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene);
    }

    // estela
    gl.useProgram(sim.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbos[1 - read]); gl.viewport(0, 0, tw, th);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, trail[read]);
    gl.uniform1i(sim.u.uPrev, 0);
    gl.uniform2f(sim.u.uTexel, 1 / tw, 1 / th);
    gl.uniform2f(sim.u.uMouse, mouse.x, mouse.y);
    gl.uniform2f(sim.u.uMouseV, mouse.vx, mouse.vy);
    gl.uniform1f(sim.u.uAspect, cr.width / cr.height);
    gl.uniform1f(sim.u.uRadius, TRAIL_RADIUS);
    gl.uniform1f(sim.u.uHue, hue);
    gl.uniform1f(sim.u.uOn, mouse.on);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    read = 1 - read;

    // imagen final
    gl.useProgram(out.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneTex); gl.uniform1i(out.u.uScene, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, trail[read]); gl.uniform1i(out.u.uTrail, 1);
    gl.uniform1f(out.u.uRipple, ripple);
    gl.uniform1f(out.u.uColor, TRAIL_COLOR);
    gl.uniform1f(out.u.uBend, TRAIL_BEND);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  resize();
  sec.classList.add('fx-on');
})();
