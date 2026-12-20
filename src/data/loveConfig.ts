import type { SynthMoodId } from '../core/audio/soundEngine';

export type EnvelopeSealVariant =
  | 'paper-plane'
  | 'celestial-compass'
  | 'cozy-tea'
  | 'dream-moon'
  | 'melody-headphones'
  | 'sakura-butterfly';

export interface ScrapbookChapter {
  id: string;
  chapterNum: string;
  label: string;
  title: string;
  subtitle: string;
  note: string;
  doodleQuote: string;
  image: string;
  accentColor: string;
  tapeColor: 'pink' | 'lavender' | 'peach' | 'sky' | 'mint';
  rotation: number;
}

export interface PolaroidMemory {
  id: string;
  title: string;
  planCode: string;
  image: string;
  backMessage: string;
  backSignature: string;
  sticker: string;
  rotation: number;
  accent: string;
}

export interface LoveReason {
  id: string;
  title: string;
  text: string;
  emoji: string;
  xPercent: number;
  yPercent: number;
  size: 'sm' | 'md' | 'lg';
  color: string;
}

export interface OpenWhenLetter {
  id: string;
  label: string;
  moodNote: string;
  envelopeTint: string;
  sealColor: string;
  sealVariant: EnvelopeSealVariant;
  salutation: string;
  body: string[];
  postscript: string;
  vibeEmoji: string;
}

export interface FuturePromiseItem {
  id: string;
  text: string;
  emoji: string;
}

export interface HugMilestone {
  threshold: number;
  badge: string;
  message: string;
  extraBurst: number;
}

export interface VinylTrack {
  id: string;
  number: string;
  moodId: SynthMoodId;
  title: string;
  artist: string;
  subtitle: string;
  /** Portada del álbum en public/covers/... */
  coverImage: string;
  /** Ruta relativa del fragmento MP3 en public/audio/tracks/... */
  audioUrl: string;
  vinylAccent: string;
  lyricsQuote: string;
  linerNote: string;
}

export interface NarrativeBeat {
  id: string;
  numeral: string;
  lead: string;
  accent: string;
  body: string;
  marginNote: string;
}

export interface LoveConfig {
  audio: {
    /** Si colocas un MP3 en public/audio/our-song.mp3, pon 'audio/our-song.mp3' abajo en loveConfig.audio */
    customTrackUrl: string | null;
    customTrackTitle: string;
    customTrackArtist: string;
    synthTrackTitle: string;
    synthTrackArtist: string;
  };
  gate: {
    eyebrow: string;
    title: string;
    subtitle: string;
    envelopeHint: string;
    soundHint: string;
  };
  hero: {
    handwrittenGreeting: string;
    headlineTop: string;
    headlineAccent: string;
    subcopy: string;
    primaryCta: string;
    floatingNotes: string[];
    heroImage: string;
  };
  portraitsAndStory: {
    roman: string;
    eyebrow: string;
    headlineTop: string;
    headlineAccent: string;
    subcopy: string;
    herPortrait: {
      image: string;
      caption: string;
      note: string;
    };
    hisPortrait: {
      image: string;
      caption: string;
      note: string;
    };
    verticalBeats: NarrativeBeat[];
    crescendoImage: string;
    crescendoCaption: string;
  };
  chapters: ScrapbookChapter[];
  /**
   * MÓDULO OPCIONAL PARA PAREJAS MELÓMANAS
   * Para desactivarlo en otras dedicatorias, solo comenta <VinylMixtapeDedication /> en src/App.tsx
   */
  melomanoVinyl: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    intro: string;
    sideLabel: string;
    tracks: VinylTrack[];
  };
  reunionAct: {
    roman: string;
    eyebrow: string;
    title: string;
    titleItalic: string;
    lead: string;
    reunionImage: string;
    reunionCaption: string;
    picnicImage: string;
    picnicCaption: string;
    checklistTitle: string;
    promises: FuturePromiseItem[];
  };
  polaroids: PolaroidMemory[];
  reasons: LoveReason[];
  openWhenLetters: OpenWhenLetter[];
  finale: {
    roman: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
    closingLine: string;
    buttonIdle: string;
    buttonTriggered: string;
    hugWhispers: string[];
    hugMilestones: HugMilestone[];
    eternalPromise: {
      eyebrow: string;
      title: string;
      message: string;
    };
    footerNote: string;
  };
}

/**
 * ============================================================================
 *  CONFIGURACIÓN CENTRALIZADA DE LA EXPERIENCIA (LISTA PARA GITHUB PAGES)
 *  Todas las rutas de imagen son relativas ('illustrations/...') para funcionar
 *  automáticamente en localhost y en cualquier subruta de GitHub Pages.
 * ============================================================================
 */
export const loveConfig: LoveConfig = {
  audio: {
    customTrackUrl: 'audio/our-song.mp3',
    customTrackTitle: 'Your lips, my lips, apocalypse',
    customTrackArtist: 'Cigarettes After Sex',
    synthTrackTitle: 'Nubes de Algodón (Lo-Fi)',
    synthTrackArtist: 'Cajita Musical para Ti',
  },

  gate: {
    eyebrow: 'entrega directa a tu corazón',
    title: 'Oye, hice algo pensando en ti…',
    subtitle:
      'Sube un poquito el volumen, ponte cómoda y toca el sello del sobre para abrir lo que guardé adentro.',
    envelopeHint: 'toca el sobre para abrirlo',
    soundHint: 'Con música suavecita y soniditos interactivos',
  },

  hero: {
    handwrittenGreeting: 'para mi niña bonita',
    headlineTop: 'Mi lugar favorito',
    headlineAccent: 'siempre eres tú',
    subcopy:
      'Quería dejarte un rinconcito hecho con todo mi cariño para recordarte que tu risa me alegra cualquier día, que pensar en ti me calma el mundo entero y que contigo todo se vuelve más bonito.',
    primaryCta: 'Baja despacito conmigo',
    floatingNotes: [
      'me gustas muchísimo',
      'tus ojitos = mi debilidad',
      'mi notificación favorita',
      'siempre tú 1000/10',
    ],
    heroImage: 'illustrations/hero-couple.jpg',
  },

  portraitsAndStory: {
    roman: 'I.',
    eyebrow: 'tú, yo y el mismo cielo',
    headlineTop: 'Dos historias que',
    headlineAccent: 'siempre se encuentran',
    subcopy:
      'Me encanta pensar que, estemos donde estemos, nuestros días se cruzan en cada risa compartida, en cada conversación bonita y bajo la misma luna.',
    herPortrait: {
      image: 'illustrations/distance-her-window2.jpg',
      caption: 'Tú, mi persona favorita',
      note: '“esa luz bonita que traes contigo”',
    },
    hisPortrait: {
      image: 'illustrations/distance-his-window2.jpg',
      caption: 'Yo, pensando en ti',
      note: '“añorando el día que te conocí”',
    },
    verticalBeats: [
      {
        id: 'beat-1',
        numeral: '01',
        lead: 'Primero llegas en los detalles chiquitos',
        accent: 'sin avisar.',
        body: 'En una canción que suena de la nada, en un cielo color algodón de azúcar o en algo gracioso que muero por contarte.',
        marginNote: 'todo me recuerda a ti',
      },
      {
        id: 'beat-2',
        numeral: '02',
        lead: 'Luego escucho tu voz en llamada',
        accent: 'y el ruido del mundo baja.',
        body: 'No importa qué tan pesado haya sido el día: bastan cinco minutos platicando contigo para que vuelva la calma y la sonrisa.',
        marginNote: 'tu voz = mi paz favorita',
      },
      {
        id: 'beat-3',
        numeral: '03',
        lead: 'Y al final, todo me lleva',
        accent: 'siempre de regreso a ti.',
        body: 'Porque querer a alguien así no entiende de horarios ni de mapas: incluso a la distancia, contigo me siento en casa.',
        marginNote: 'siempre tú, siempre nosotros',
      },
    ],
    crescendoImage: 'illustrations/future-reunion-hug.jpg',
    crescendoCaption: 'El lugar donde siempre quiero volver',
  },

  chapters: [
    {
      id: 'spark',
      chapterNum: '01',
      label: 'el chispazo',
      title: 'Cuando un mensajito tuyo se volvió mi parte favorita del día',
      subtitle: 'Desde un simple "papoi" a no querer dejar de hablar nunca.',
      note: 'Todavía me da risa acordarme de lo nervioso que me ponía esperando tu respuesta. Compartir experiencias, hablar de puras ocurrencias y sentir que contigo todo fluye tan fácil… ahí supe que ya no había vuelta atrás.',
      doodleQuote: 'spoiler: me enamoré rapidísimo',
      image: 'illustrations/chapter-first-spark.jpg',
      accentColor: '#ffd6e8',
      tapeColor: 'pink',
      rotation: -2.0,
    },
    {
      id: 'midnight',
      chapterNum: '02',
      label: 'madrugadas en llamada',
      title: 'Pláticas eternas que hacen volar las horas sin darnos cuenta',
      subtitle: 'Hasta el sueño se me quita si eres tú quien me está contando su día.',
      note: 'Amo cuando te quedas mandándome audios contando el chisme completo, audios largos, diciendo tu día a día una infinidad de veces seguidas y sintiendo que tu voz me abraza suavecito.',
      doodleQuote: '“dulces sueños” *amolcito*',
      image: 'illustrations/chapter-late-night.jpg',
      accentColor: '#e4d5ff',
      tapeColor: 'lavender',
      rotation: 1.7,
    },
    {
      id: 'rain',
      chapterNum: '03',
      label: 'días nublados',
      title: 'Aunque llueva afuera, contigo siempre sale el solecito',
      subtitle: 'Eres mi refugio bonito en cualquier momento.',
      note: 'Me encanta cómo un audio tuyo o escuchar tu risa me cambia el ánimo en segundos. Incluso en los días grises, acordarme de lo bonito que es quererte ilumina todo.',
      doodleQuote: 'tu risa = calma instantánea',
      image: 'illustrations/chapter-rainy-walk.jpg',
      accentColor: '#d6efff',
      tapeColor: 'sky',
      rotation: -1.5,
    },
    {
      id: 'rooftop',
      chapterNum: '04',
      label: 'lo que soñamos',
      title: 'Todas las estrellas que todavía queremos mirar juntos',
      subtitle: 'Esto apenas empieza y ya es mi historia favorita.',
      note: 'Quiero seguir coleccionando atardeceres, risas, lloviznas a media tarde, abrazos eternos y mil planes improvisados contigo. Gracias por elegirme cada día.',
      doodleQuote: 'tú + yo = mejor equipo del universo',
      image: 'illustrations/chapter-stardust-rooftop.jpg',
      accentColor: '#ffe3cc',
      tapeColor: 'peach',
      rotation: 2.0,
    },
  ],

  melomanoVinyl: {
    eyebrow: 'lado a · edición para ti',
    title: 'Si fueras un disco,',
    titleItalic: 'te pondría en bucle toda la vida',
    intro:
      'Cuando uno ama la música, su forma más sincera de decir “te amo” es dedicarte las canciones que te describen sin que falte una sola nota. Pon la aguja sobre cualquiera de estas cinco pistas.',
    sideLabel: 'LADO A · 33 RPM',
    tracks: [
      {
        id: 'track-1',
        number: '01',
        moodId: 'clouds',
        title: 'Those Eyes',
        artist: 'New West',
        subtitle: 'Todas las cositas pequeñas que me enamoran de ti',
        coverImage: 'covers/01-those-eyes.jpg',
        audioUrl: 'audio/tracks/01-those-eyes.mp3',
        vinylAccent: '#ff9ec7',
        lyricsQuote:
          'Porque todas las cositas que haces son las que me recuerdan por qué me enamoré de ti… y cuando estamos lejos y te extraño, cierro los ojos y todo lo que veo eres tú.',
        linerNote:
          'Cada detalle chiquito tuyo se queda guardado en mi cabeza; cerrar los ojos y pensarte siempre termina en esos ojitos tuyos.',
      },
      {
        id: 'track-2',
        number: '02',
        moodId: 'sunset',
        title: 'Last Night on Earth',
        artist: 'Green Day',
        subtitle: 'Todo mi amor viajando directo hacia ti',
        coverImage: 'covers/02-last-night-on-earth.jpg',
        audioUrl: 'audio/tracks/02-last-night-on-earth.mp3',
        vinylAccent: '#ffb88c',
        lyricsQuote:
          'Eres la luz de la luna de mi vida, cada noche entregándote todo mi amor. Mi corazón que late te pertenece; caminé kilómetros hasta encontrarte, estoy aquí para honrarte. Si pierdo todo en el fuego, te envío todo mi amor.',
        linerNote:
          'Si el mundo se acabara esta noche, lo único que me importaría sería asegurarte que todo mi amor ya te pertenece.',
      },
      {
        id: 'track-3',
        number: '03',
        moodId: 'midnight',
        title: "When It's Time",
        artist: 'Green Day',
        subtitle: 'Sin ninguna duda: ya descubrí que te amo',
        coverImage: 'covers/03-when-its-time.jpg',
        audioUrl: 'audio/tracks/03-when-its-time.mp3',
        vinylAccent: '#c4a3ff',
        lyricsQuote:
          'Así que dime cuándo es el momento de decir “te amo”. Todo lo que quiero es que entiendas que cuando tomo tu mano es porque quiero hacerlo. Todos nacemos en un mundo de dudas, pero ya no tengo ninguna, ya lo descubrí… te amo.',
        linerNote:
          'En un mundo lleno de dudas, lo único de lo que estoy completamente seguro cada día es de cuánto te amo.',
      },
      {
        id: 'track-4',
        number: '04',
        moodId: 'rain',
        title: 'Tejano Blue',
        artist: 'Cigarettes After Sex',
        subtitle: 'Hacerte parte de mi vida para siempre',
        coverImage: 'covers/04-tejano-blue.jpg',
        audioUrl: 'audio/tracks/04-tejano-blue.mp3',
        vinylAccent: '#8fd3ff',
        lyricsQuote:
          'Así que entra en las olas, nada en tu cuero; siempre te haré sentir como si fueras la última. Entra en las olas como si fuera la primera vez; bendito sea tu corazón, hacerte parte de mi vida para siempre.',
        linerNote:
          'Quiero que siempre sientas esa misma emoción de la primera vez y hacerte parte de mi vida para siempre.',
      },
      {
        id: 'track-5',
        number: '05',
        moodId: 'clouds',
        title: "I'm In Love With You",
        artist: 'The 1975',
        subtitle: 'Sin vueltas, simple y directo al corazón',
        coverImage: 'covers/05-im-in-love-with-you.jpg',
        audioUrl: 'audio/tracks/05-im-in-love-with-you.mp3',
        vinylAccent: '#ffe29e',
        lyricsQuote:
          'Puedo resumírtelo: es simple y va así… estoy enamorado de ti, estoy enamorado de ti.',
        linerNote:
          'Para resumir toda esta página en una sola frase que nunca me voy a cansar de decirte: estoy perdidamente enamorado de ti.',
      },
    ],
  },

  reunionAct: {
    roman: 'III.',
    eyebrow: 'planes que brillan en nuestra agenda',
    title: 'Todo lo bonito que',
    titleItalic: 'nos espera abrazados',
    lead: 'Ya tengo guardada una listita oficial de cosas que quiero vivir contigo en persona (y no acepto devoluciones).',
    reunionImage: 'illustrations/future-reunion-hug.jpg',
    reunionCaption: 'Escena favorita: ese abrazo largo donde sobran las palabras',
    picnicImage: 'illustrations/future-dream-picnic.jpg',
    picnicCaption: 'Tarde de picnic, nubes gigantes y cero prisas',
    checklistTitle: 'Toca las que más ganas te den de cumplir conmigo:',
    promises: [
      { id: 'p1', text: 'Quedarme abrazándote mínimo 5 minutos sin decir nada', emoji: '🫂' },
      { id: 'p2', text: 'Tomarnos mil fotos chistosas y una súper bonita para mi fondo', emoji: '📸' },
      { id: 'p3', text: 'Salir por cafecito y robarte probaditas de tu postre', emoji: '🍓' },
      { id: 'p4', text: 'Escuchar nuestras canciones compartiendo el mismo par de audífonos', emoji: '🎧' },
      { id: 'p5', text: 'Caminar agarrados de la mano aunque no tengamos destino', emoji: '🌸' },
      { id: 'p6', text: 'Mirar el atardecer juntos hasta que salgan las primeras estrellas', emoji: '☁️' },
    ],
  },

  polaroids: [
    {
      id: 'pol-1',
      title: 'Cita de cafecito & postres',
      planCode: 'plan pendiente #01',
      image: 'illustrations/polaroid-coffee-date.jpg',
      backMessage:
        'Promesa oficial: vamos por algo súper rico, platicamos horas sin mirar el reloj y te dejo escoger el postre (aunque te voy a robar una cucharada).',
      backSignature: '— pendiente contigo ✓',
      sticker: '🍓',
      rotation: -5,
      accent: '#ffd6e8',
    },
    {
      id: 'pol-2',
      title: 'Promesa de meñique',
      planCode: 'plan pendiente #02',
      image: 'illustrations/polaroid-sunset-hands.jpg',
      backMessage:
        'Promesa oficial de meñique: siempre cuidarnos, escucharnos, reírnos hasta de lo más tonto y celebrar cada paso juntos.',
      backSignature: '— firmado sin devoluciones ✓',
      sticker: '🤙✨',
      rotation: 4.5,
      accent: '#ffe3cc',
    },
    {
      id: 'pol-3',
      title: 'Atardecer color algodón',
      planCode: 'plan pendiente #03',
      image: 'illustrations/hero-couple.jpg',
      backMessage:
        'Cada vez que veo un cielo bonito se plasma en mi mente, soñando con quedarnos quietecitos mirando uno igual abrazados.',
      backSignature: '— mi vista favorita eres tú ✓',
      sticker: '☁️💗',
      rotation: -3.2,
      accent: '#e4d5ff',
    },
    {
      id: 'pol-4',
      title: 'Audífonos compartidos',
      planCode: 'plan pendiente #04',
      image: 'illustrations/chapter-first-spark.jpg',
      backMessage:
        'Contruir una playlist entera esperando el momento de sentarnos pegaditos en una banca con un audífono cada quien.',
      backSignature: '— soundtrack oficial nuestro ✓',
      sticker: '🎧🌸',
      rotation: 3.8,
      accent: '#d7f7ea',
    },
    {
      id: 'pol-5',
      title: 'Caminata bajo la lluvia',
      planCode: 'plan pendiente #05',
      image: 'illustrations/chapter-rainy-walk.jpg',
      backMessage:
        'Nos debemos una caminata pegaditos bajo el mismo paraguas, riéndonos de cualquier cosa y buscando dónde tomar algo calientito.',
      backSignature: '— contigo siempre sí ✓',
      sticker: '☔💜',
      rotation: -4.2,
      accent: '#d6efff',
    },
    {
      id: 'pol-6',
      title: 'Noche de estrellitas',
      planCode: 'plan pendiente #06',
      image: 'illustrations/chapter-stardust-rooftop.jpg',
      backMessage:
        'Vamos a mirar el cielo de noche recargados el uno en el otro, pidiendo deseos y susurrándonos bajo las estrellas.',
      backSignature: '— mi estrella favorita ✓',
      sticker: '🌙⭐',
      rotation: 2.8,
      accent: '#fff3c7',
    },
  ],

  reasons: [
    {
      id: 'r1',
      title: 'Tu risa contagiosa',
      text: 'En serio debería ser patrimonio de la humanidad. Escucharte reír me reinicia la vida entera en dos segundos.',
      emoji: '🌸',
      xPercent: 14,
      yPercent: 24,
      size: 'lg',
      color: '#ffd6e8',
    },
    {
      id: 'r2',
      title: 'Cómo brillas a diario',
      text: 'Sobre todo cuando me cuentas emocionada algo que te gustó o te apasiona. Podría quedarme escuchándote horas enteras.',
      emoji: '✨',
      xPercent: 34,
      yPercent: 16,
      size: 'md',
      color: '#fff3c7',
    },
    {
      id: 'r3',
      title: 'Tu forma tan dulce de querer',
      text: 'Me haces sentir acompañado, escuchado y cerquita en cada detalle chiquito que tienes conmigo.',
      emoji: '🧸',
      xPercent: 56,
      yPercent: 22,
      size: 'lg',
      color: '#ffe3cc',
    },
    {
      id: 'r4',
      title: 'Tu corazón enorme',
      text: 'Eres tan perfecta, tierna, divertida y atenta. Admiro muchísimo la persona tan bonita que eres por dentro.',
      emoji: '💗',
      xPercent: 79,
      yPercent: 20,
      size: 'md',
      color: '#ffb7d5',
    },
    {
      id: 'r5',
      title: 'Nuestros chistes internos',
      text: 'Esos stickers, frases raras y bromas que son tan absurdos, pero que a nosotros nos encanta compartir.',
      emoji: '🫧',
      xPercent: 22,
      yPercent: 55,
      size: 'md',
      color: '#d6efff',
    },
    {
      id: 'r6',
      title: 'Tus mensajitos random',
      text: 'Cuando me cuentas qué comiste, me mandas una fotito o solo pones “te amo”. Siempre me sacas una sonrisa boba.',
      emoji: '💌',
      xPercent: 45,
      yPercent: 48,
      size: 'lg',
      color: '#e4d5ff',
    },
    {
      id: 'r7',
      title: 'Tu forma de ser tan tú',
      text: 'Con tus ocurrencias, tus caritas cuando haces puchero y esa autenticidad que hace que no te parezcas a nadie.',
      emoji: '🦋',
      xPercent: 70,
      yPercent: 54,
      size: 'lg',
      color: '#d7f7ea',
    },
    {
      id: 'r8',
      title: 'La paz que me das',
      text: 'Contigo no tengo que fingir nada. Siento calma, hogar y mil ganas de ser mejor cada día.',
      emoji: '☁️',
      xPercent: 31,
      yPercent: 79,
      size: 'md',
      color: '#ffd6e8',
    },
    {
      id: 'r9',
      title: 'Que me elijas a mí',
      text: 'Entre millones de personas en este mundo, coincidir contigo es sin duda la mejor suerte que he tenido.',
      emoji: '🌙',
      xPercent: 61,
      yPercent: 78,
      size: 'lg',
      color: '#fff3c7',
    },
  ],

  openWhenLetters: [
    {
      id: 'miss-me',
      label: 'Ábreme cuando me extrañes',
      moodNote: 'para esos ratitos de falta de abrazos',
      envelopeTint: '#ffd6e8',
      sealColor: '#e55c95',
      sealVariant: 'paper-plane',
      salutation: 'Hey, mi amor 💗',
      body: [
        'Si abriste este sobre es porque ahorita nos faltan unos cuantos abrazos. Primero que nada: te prometo que yo también te estoy pensando (seguro mucho más de lo que te imaginas).',
        'Cierra los ojitos un segundo e imagina que te doy un beso en la frente y te aprieto súper fuerte. <3',
      ],
      postscript: 'P.D.: Siempre estoy a un latido de distancia de ti.',
      vibeEmoji: '🫂',
    },
    {
      id: 'feel-close',
      label: 'Ábreme cuando quieras sentirme cerca',
      moodNote: 'brújula directa hacia mi corazón',
      envelopeTint: '#d7f7ea',
      sealColor: '#4da885',
      sealVariant: 'celestial-compass',
      salutation: 'Oye, aquí estoy contigo 🌿',
      body: [
        'Hay momentos en los que uno solo quiere acurrucarse y no pensar en nada más. Quiero que sepas que aunque no esté justo a tu lado en este segundo, todo mi cariño está envolviéndote.',
        'Con esta musiquita suavecita, respira despacio y recuerda que eres lo más bonito que tengo en la vida.',
      ],
      postscript: 'P.D.: Mi lugar seguro siempre tiene tu nombre.',
      vibeEmoji: '🧭✨',
    },
    {
      id: 'bad-day',
      label: 'Ábreme cuando tengas un día pesado',
      moodNote: 'curita instantánea para el corazón',
      envelopeTint: '#e4d5ff',
      sealColor: '#8d6ce8',
      sealVariant: 'cozy-tea',
      salutation: 'Mi niña valiente 🌷',
      body: [
        'Respira hondo conmigo: inhala… exhala… Ya pasó lo más pesado y no tienes que cargar con todo tú sola. Está súper bien sentirse cansada o bajoneada a veces.',
        'Quiero recordarte que eres muchísimo más fuerte y capaz de lo que crees, que estoy súper orgulloso de ti y que aquí tienes un refugio seguro para desahogarte conmigo.',
      ],
      postscript: 'P.D.: Mereces el mundo entero y cero presiones.',
      vibeEmoji: '🍵✨',
    },
    {
      id: 'cant-sleep',
      label: 'Ábreme cuando no puedas dormir',
      moodNote: 'modo 2:00 a.m. bajo la luna',
      envelopeTint: '#d6efff',
      sealColor: '#5c9de5',
      sealVariant: 'dream-moon',
      salutation: 'Hola, personita nocturna 🌙',
      body: [
        'Si tu cabecita anda dando mil vueltas a esta hora, deja que yo me quede con tus pendientes un ratito. Pon la musiquita de esta página bajito, tápate con tu cobija y respira lento.',
        'Piensa en nosotros, en nuestro próximo abrazo y en lo bonito que se siente cuando estamos tranquilos. Nos vemos en los sueños, ¿va?',
      ],
      postscript: 'P.D.: Si sigues despierta, escríbeme… ten por seguro que yo sigo pensando en ti.',
      vibeEmoji: '☁️⭐',
    },
    {
      id: 'before-call',
      label: 'Ábreme antes de nuestra llamada',
      moodNote: 'recordatorio rápido de nuestra cita',
      envelopeTint: '#fff3c7',
      sealColor: '#d99a32',
      sealVariant: 'melody-headphones',
      salutation: '¡Tu voz en mil poemas! 🎧',
      body: [
        'Solo pasaba a avisarte que llevo rato esperando escuchar tu voz. No importa si estás somnolienta, frustrada o cansada: para mí siempre te ves y te escuchas hermosa.',
        'Prepara algo rico para tomar, cuéntame hasta el último detalle de tu día y déjame consentirte un buen rato.',
      ],
      postscript: 'P.D.: Ya tengo la sonrisa lista para cuando contestes.',
      vibeEmoji: '🎶💘',
    },
    {
      id: 'smile',
      label: 'Ábreme solo porque sí (para sonreír)',
      moodNote: 'aviso urgente de cursilería',
      envelopeTint: '#ffe3cc',
      sealColor: '#eb7d5b',
      sealVariant: 'sakura-butterfly',
      salutation: 'Alerta importante 🦋',
      body: [
        'Aviso oficial del universo para confirmarte que: 1) Estás guapísima hoy (y todos los días), 2) Me encantas de pies a cabeza, y 3) No tienes idea de lo feliz que haces mi vida solo existiendo en ella.',
        'Gracias por cada detalle, cada audio tierno y cada sonrisa que me regalas. Me sacaste la lotería contigo.',
      ],
      postscript: 'P.D.: Listo, ya te saqué una sonrisa. Misión cumplida.',
      vibeEmoji: '🌸🎀',
    },
  ],

  finale: {
    roman: 'VII.',
    eyebrow: 'para cerrar (pero sin final)',
    title: 'Gracias por hacer mi mundo tan bonito',
    paragraphs: [
      'A veces me quedo pensando en cómo serían mis días si no hubieras aparecido, y la verdad es que todo sería muchísimo más gris y aburrido. Llegaste con tu luz, tu dulzura y tu forma tan bonita de querer, y pintaste mi mundo de colores pastel.',
      'Quería que tuvieras un rinconcito tuyo al que pudieras entrar siempre que quieras sonreír, escuchar una melodía suavecita y sentir exactamente cuánto te quiero.',
      'Quiero seguir cuidando lo que tenemos, acompañándote en tus días buenos y en los nublados, cumpliendo cada plan pendiente contigo y recordándote siempre que eres mi persona favorita en todo el universo.',
    ],
    closingLine: 'Con todo mi corazón (y un poquito más),',
    buttonIdle: 'Toca aquí para mandarte un abrazo virtual 💌',
    buttonTriggered: '¡Otro abrazo fuerte! (Sigue tocando ✨)',
    hugWhispers: [
      'te abrazo fuerte',
      'besito en la frente',
      'aquí estoy contigo',
      'te amo muchísimo',
      'mi niña bonita',
      'siempre cerquita',
    ],
    hugMilestones: [
      {
        threshold: 1,
        badge: 'Primer apapacho enviado',
        message: 'Primer abrazo entregado directo a tu corazón (con besito en la frente incluido).',
        extraBurst: 75,
      },
      {
        threshold: 3,
        badge: 'Latido en sincronía',
        message: 'Tres abrazos seguidos… ya me pusiste todo rojo, pero aquí sobra cariño para ti.',
        extraBurst: 95,
      },
      {
        threshold: 5,
        badge: 'Modo Apapacho Infinito',
        message: '¡5 abrazos! Oficialmente llenaste esta carta entera de tu luz.',
        extraBurst: 120,
      },
      {
        threshold: 10,
        badge: 'Promesa del Corazón',
        message: 'Diez abrazos guardados… desbloqueaste la notita secreta que dejé para ti aquí abajo.',
        extraBurst: 160,
      },
      {
        threshold: 20,
        badge: 'Amor sin límites',
        message: '20+ abrazos… ya quedó clarísimo que no existe distancia capaz de enfriar lo nuestro.',
        extraBurst: 180,
      },
    ],
    eternalPromise: {
      eyebrow: '✦ susurro desbloqueado con tus abrazos ✦',
      title: 'Cada abrazo aquí es una promesa real',
      message:
        'Aunque hoy estos abrazos viajen en forma de pétalos y música, cada uno guarda exactamente las mismas ganas de quedarme contigo, cuidarte bonito y elegirte todos los días.',
    },
    footerNote: 'Hecho con mucho amor, melomanía y ganas de nunca soltarte.',
  },
};
