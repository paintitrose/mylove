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

export interface LoveConfig {
  audio: {
    /** Si colocas un MP3 en public/audio/our-song.mp3, cambia null por 'audio/our-song.mp3' */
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
    cta: string;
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
  distanceAct: {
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
    portalTitle: string;
    portalSubtitle: string;
    portalImage: string;
    whispers: string[];
  };
  chapters: ScrapbookChapter[];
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
    hugMilestones: HugMilestone[];
    goldenCoupon: {
      eyebrow: string;
      title: string;
      description: string;
      code: string;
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
    customTrackUrl: null,
    customTrackTitle: 'Nuestra Canción',
    customTrackArtist: 'Solo tú y yo',
    synthTrackTitle: 'Nubes de Algodón (Lo-Fi)',
    synthTrackArtist: 'Cajita Musical para Ti',
  },

  gate: {
    eyebrow: 'entrega directa a tu corazón',
    title: 'Oye, hice algo pensando en ti…',
    subtitle:
      'Sube un poquito el volumen, ponte cómoda y toca el sello del sobre. Prometo que es 100% cursilería de la buena.',
    cta: 'Abrir mi sorpresa',
    soundHint: 'Con música suavecita y soniditos interactivos',
  },

  hero: {
    handwrittenGreeting: 'para mi niña bonita',
    headlineTop: 'Mi lugar favorito',
    headlineAccent: 'siempre eres tú',
    subcopy:
      'No importa si hoy nos separa una pantalla o un montón de kilómetros: tu risa sigue siendo lo mejor de mi día y contigo hasta platicar de tonterías se siente como estar en casa.',
    primaryCta: 'Baja despacito conmigo',
    floatingNotes: [
      'me gustas muchísimo',
      'tus ojitos = mi debilidad',
      'mi notificación favorita',
      'siempre tú 1000/10',
    ],
    heroImage: 'illustrations/hero-couple.jpg',
  },

  distanceAct: {
    roman: 'I.',
    eyebrow: 'dos ciudades, el mismo latido',
    headlineTop: 'Aunque haya kilómetros',
    headlineAccent: 'en medio de los dos',
    subcopy:
      'A veces da coraje no poder abrazarte ahorita mismo, pero luego miro el cielo en la noche y me acuerdo de algo bien bonito: estamos mirando exactamente la misma luna.',
    herPortrait: {
      image: 'illustrations/distance-her-window.jpg',
      caption: 'Tú en tu ventanita',
      note: '“ojalá estuvieras aquí ahorita…”',
    },
    hisPortrait: {
      image: 'illustrations/distance-his-window.jpg',
      caption: 'Yo desde la mía',
      note: '“contando las horas para verte”',
    },
    portalTitle: 'Cada kilómetro se rinde cuando sonríes',
    portalSubtitle: 'Hasta que las videollamadas se conviertan en abrazos de verdad',
    portalImage: 'illustrations/future-reunion-hug.jpg',
    whispers: [
      'ni la distancia nos gana',
      'misma luna, mismo cielo',
      'ya falta menos para vernos',
    ],
  },

  chapters: [
    {
      id: 'spark',
      chapterNum: '01',
      label: 'el chispazo',
      title: 'Cuando un mensajito tuyo se volvió mi parte favorita del día',
      subtitle: 'De "solo vamos a platicar un rato" a sonreírle a la pantalla como tonto.',
      note: 'Todavía me acuerdo de lo nervioso que me ponía esperando tu respuesta. Compartir música, hablar de puras ocurrencias y sentir que contigo todo fluye tan fácil… ahí supe que ya estaba perdido por ti.',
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
      title: 'Pláticas eternas y quedarnos cerquita aunque sea en audio',
      subtitle: 'Hasta el sueño se me quita si eres tú quien me está contando su día.',
      note: 'Amo nuestras madrugadas contándonos el chisme completo, mandándonos audios largos, diciendo “ya me voy a dormir” tres veces seguidas y sintiendo que tu voz me abraza a través de los audífonos.',
      doodleQuote: '“ya cuelga tú” *nadie cuelga*',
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
      subtitle: 'Eres mi lugar seguro incluso a kilómetros de distancia.',
      note: 'Me encanta cómo un mensaje tuyo o escuchar tu risa me cambia el ánimo en segundos. Incluso cuando el día viene pesado, saber que te tengo a ti hace que todo valga la pena.',
      doodleQuote: 'tu voz = calma instantánea',
      image: 'illustrations/chapter-rainy-walk.jpg',
      accentColor: '#d6efff',
      tapeColor: 'sky',
      rotation: -1.5,
    },
    {
      id: 'rooftop',
      chapterNum: '04',
      label: 'lo que viene',
      title: 'Todas las estrellas que vamos a ver sin pantallas en medio',
      subtitle: 'Esto apenas empieza y ya es mi historia favorita.',
      note: 'Cada día que pasa es un día menos para soltar el celular, agarrarte de la mano y no soltarte en horas. Gracias por elegirme y por construir algo tan bonito conmigo.',
      doodleQuote: 'tú + yo = mejor equipo del universo',
      image: 'illustrations/chapter-stardust-rooftop.jpg',
      accentColor: '#ffe3cc',
      tapeColor: 'peach',
      rotation: 2.0,
    },
  ],

  reunionAct: {
    roman: 'III.',
    eyebrow: 'el día que desaparezca la distancia',
    title: 'Todo lo que nos espera',
    titleItalic: 'cuando por fin te abrace',
    lead: 'Mientras llega ese día, ya tengo guardada una listita oficial de cosas que te debo en persona (y no acepto devoluciones).',
    reunionImage: 'illustrations/future-reunion-hug.jpg',
    reunionCaption: 'Capítulo pendiente: el abrazo que nos debe la vida',
    picnicImage: 'illustrations/future-dream-picnic.jpg',
    picnicCaption: 'Tarde de picnic, nubes gigantes y cero prisas',
    checklistTitle: 'Toca las que más ganas te den de cumplir conmigo:',
    promises: [
      { id: 'p1', text: 'Quedarme abrazándote mínimo 5 minutos sin decir nada', emoji: '🫂' },
      { id: 'p2', text: 'Tomarnos mil fotos chistosas y una súper bonita para mi fondo', emoji: '📸' },
      { id: 'p3', text: 'Salir por cafecito y robarte probaditas de tu postre', emoji: '🍓' },
      { id: 'p4', text: 'Escuchar nuestras canciones compartiendo el mismo par de audífonos', emoji: '🎧' },
      { id: 'p5', text: 'Caminar agarrados de la mano aunque no tengamos destino', emoji: '🌸' },
      { id: 'p6', text: 'Mirar el atardecer juntos sin tener que colgar la llamada', emoji: '☁️' },
    ],
  },

  polaroids: [
    {
      id: 'pol-1',
      title: 'Cita de cafecito & postres',
      planCode: 'plan pendiente #01',
      image: 'illustrations/polaroid-coffee-date.jpg',
      backMessage:
        'Promesa en persona: vamos por algo súper rico, platicamos horas sin mirar el reloj y te dejo escoger el postre (aunque te voy a robar una cucharada).',
      backSignature: '— pendiente contigo ✓',
      sticker: '🍓',
      rotation: -5,
      accent: '#ffd6e8',
    },
    {
      id: 'pol-2',
      title: 'Promesa de meñique real',
      planCode: 'plan pendiente #02',
      image: 'illustrations/polaroid-sunset-hands.jpg',
      backMessage:
        'Cuando tengamos las manos cerquita, sellamos promesa oficial de meñique: siempre cuidarnos, escucharnos y celebrar cada paso juntos.',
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
        'Cada vez que veo un cielo bonito le tomo foto para mandártela, pero mi sueño es verlo abrazado a ti sin ninguna pantalla de por medio.',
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
        'Ya tenemos una playlist entera esperando el día en que nos sentemos pegaditos en una banca y nos pongamos un audífono cada quien.',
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
        'Vamos a mirar el cielo de noche recargados el uno en el otro, riéndonos de lo lejos que estuvimos alguna vez y lo cerquita que por fin estamos.',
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
      text: 'En serio debería ser patrimonio de la humanidad. Escucharte reír en llamada o en audio me reinicia la vida en dos segundos.',
      emoji: '🌸',
      xPercent: 14,
      yPercent: 24,
      size: 'lg',
      color: '#ffd6e8',
    },
    {
      id: 'r2',
      title: 'Cómo brillan tus ojitos',
      text: 'Sobre todo cuando me cuentas emocionada algo que te gustó o te apasiona. Podría quedarme viéndote horas enteras.',
      emoji: '✨',
      xPercent: 34,
      yPercent: 16,
      size: 'md',
      color: '#fff3c7',
    },
    {
      id: 'r3',
      title: 'Tu cariño a prueba de kilómetros',
      text: 'La forma en la que me haces sentir acompañado, querido y cerquita aunque estemos en lugares distintos vale oro.',
      emoji: '🧸',
      xPercent: 56,
      yPercent: 22,
      size: 'lg',
      color: '#ffe3cc',
    },
    {
      id: 'r4',
      title: 'Tu corazón enorme',
      text: 'Eres tan noble, dulce y atenta con la gente que quieres. Admiro muchísimo la persona tan bonita que eres por dentro.',
      emoji: '💗',
      xPercent: 79,
      yPercent: 20,
      size: 'md',
      color: '#ffb7d5',
    },
    {
      id: 'r5',
      title: 'Nuestros chistes internos',
      text: 'Esos stickers, frases raras y bromas que nadie más entendería pero que a nosotros nos matan de risa.',
      emoji: '🫧',
      xPercent: 22,
      yPercent: 55,
      size: 'md',
      color: '#d6efff',
    },
    {
      id: 'r6',
      title: 'Tus mensajitos random',
      text: 'Cuando me mandas foto de tu día, me cuentas qué comiste o solo pones “te extraño”. Mi pantalla favorita siempre eres tú.',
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
      salutation: 'Hey, mi amor 💗',
      body: [
        'Si abriste este sobre es porque ahorita nos faltan unos cuantos abrazos. Primero que nada: te prometo que yo también te estoy pensando (seguro mucho más de lo que te imaginas).',
        'Cierra los ojitos un segundo e imagina que te doy un beso en la frente y te aprieto súper fuerte. Mándame un mensaje ahorita diciendo “cupón de abrazo” y cuando nos veamos te lo pago con intereses.',
      ],
      postscript: 'P.D.: Cada segundo que pasa nos acerca un poquito más.',
      vibeEmoji: '🫂',
    },
    {
      id: 'hate-distance',
      label: 'Ábreme cuando odies la distancia',
      moodNote: 'cuando los kilómetros se sientan pesados',
      envelopeTint: '#d7f7ea',
      sealColor: '#4da885',
      salutation: 'Oye, escúchame bien 🌿💌',
      body: [
        'Sé que hay días en los que la distancia desespera y solo quisieras teletransportarte aquí (créeme, yo también lo deseo a diario). Pero quiero que recuerdes algo: si duele no tenernos cerca es justo porque lo que sentimos es súper real.',
        'La distancia es temporal; lo bonito que estamos construyendo no. Vale totalmente la pena esperar por alguien como tú.',
      ],
      postscript: 'P.D.: Cuando te abrace, no te pienso soltar fácil.',
      vibeEmoji: '✈️💗',
    },
    {
      id: 'bad-day',
      label: 'Ábreme cuando tengas un día pesado',
      moodNote: 'curita instantánea para el corazón',
      envelopeTint: '#e4d5ff',
      sealColor: '#8d6ce8',
      salutation: 'Mi niña valiente 🌷',
      body: [
        'Respira hondo conmigo: inhala… exhala… Ya pasó lo más pesado y no tienes que cargar con todo tú sola. Está súper bien sentirse cansada o bajoneada a veces.',
        'Quiero recordarte que eres muchísimo más fuerte y capaz de lo que crees, que estoy súper orgulloso de ti y que aquí tienes un refugio seguro para desahogarte o desconectarte conmigo.',
      ],
      postscript: 'P.D.: Hoy mereces tu comida favorita y cero presiones.',
      vibeEmoji: '🩹✨',
    },
    {
      id: 'cant-sleep',
      label: 'Ábreme cuando no puedas dormir',
      moodNote: 'modo 2:00 a.m. bajo la luna',
      envelopeTint: '#d6efff',
      sealColor: '#5c9de5',
      salutation: 'Hola, personita nocturna 🌙',
      body: [
        'Si tu cabecita anda dando mil vueltas a esta hora, deja que yo me quede con tus pendientes un ratito. Pon la musiquita de esta página bajito, tápate rico con tu cobija y respira lento.',
        'Piensa en nuestro próximo reencuentro, en el sonido de nuestras risas y en lo bonito que se siente cuando estamos tranquilos. Nos vemos en los sueños, ¿va?',
      ],
      postscript: 'P.D.: Si sigues despierta, escríbeme… capaz yo también sigo pensando en ti.',
      vibeEmoji: '☁️⭐',
    },
    {
      id: 'before-call',
      label: 'Ábreme antes de nuestra llamada',
      moodNote: 'recordatorio rápido de cita virtual',
      envelopeTint: '#fff3c7',
      sealColor: '#d99a32',
      salutation: '¡Cita en camino! 📞🎀',
      body: [
        'Solo pasaba a avisarte que llevo rato esperando escuchar tu voz. No importa si estás en pijama, despeinada o cansada: para mí te ves y te escuchas hermosa siempre.',
        'Prepara algo rico para tomar, cuéntame hasta el último detalle de tu día y déjame consentirte aunque sea a través de la pantalla.',
      ],
      postscript: 'P.D.: Ya tengo la sonrisa lista para cuando contestes.',
      vibeEmoji: '🎧💘',
    },
    {
      id: 'smile',
      label: 'Ábreme solo porque sí (para sonreír)',
      moodNote: 'aviso urgente de cursilería',
      envelopeTint: '#ffe3cc',
      sealColor: '#eb7d5b',
      salutation: 'Alerta importante 🚨💘',
      body: [
        'Aviso oficial del universo para confirmarte que: 1) Estás guapísima hoy (y todos los días), 2) Me encantas de pies a cabeza, y 3) No tienes idea de lo feliz que haces mi vida solo existiendo en ella.',
        'Gracias por cada detalle, cada audio tierno y cada sonrisa que me regalas. Me sacaste la lotería contigo.',
      ],
      postscript: 'P.D.: Listo, ya te saqué una sonrisa. Misión cumplida.',
      vibeEmoji: '🍓🎀',
    },
  ],

  finale: {
    roman: 'VII.',
    eyebrow: 'para cerrar (pero sin final)',
    title: 'Gracias por hacer mi mundo tan bonito',
    paragraphs: [
      'A veces me quedo pensando en cómo serían mis días si no hubieras aparecido, y la verdad es que todo sería muchísimo más gris y aburrido. Llegaste con tu luz, tu dulzura y tu forma tan bonita de querer, y pintaste mi mundo de colores pastel.',
      'Sé que estar lejos a veces cuesta, y que un botón en una página web nunca va a reemplazar abrazarte de verdad… pero quería que tuvieras un rinconcito tuyo al que pudieras entrar siempre que me extrañes y sentir cuánto te quiero.',
      'Quiero seguir cuidando lo que tenemos, acompañándote en tus días buenos y en los nublados, cumpliendo cada plan pendiente contigo y recordándote siempre que eres mi persona favorita en todo el universo.',
    ],
    closingLine: 'Con todo mi corazón (y un poquito más),',
    buttonIdle: 'Toca aquí para mandarte un abrazo virtual 💌',
    buttonTriggered: '¡Otro abrazo fuerte! (Sigue tocando ✨)',
    hugMilestones: [
      {
        threshold: 1,
        badge: 'Primer apapacho enviado 💗',
        message: 'Primer abrazo entregado directo a tu pantalla (con besito en la frente incluido).',
        extraBurst: 75,
      },
      {
        threshold: 3,
        badge: 'Combo ternura x3 😳🌸',
        message: 'Ok, ya me pusiste todo rojo… pero no te detengas, aquí sobran abrazos para ti.',
        extraBurst: 95,
      },
      {
        threshold: 5,
        badge: 'Modo Apapacho Activado 🧸✨',
        message: '¡5 abrazos! Oficialmente tu nivel de cariño rompió el medidor pastel.',
        extraBurst: 120,
      },
      {
        threshold: 10,
        badge: '¡Secreto Desbloqueado! 🎟️💘',
        message: '¡Llegaste a 10 abrazos! Desbloqueaste tu Cupón Dorado Oficial de reencuentro.',
        extraBurst: 160,
      },
      {
        threshold: 20,
        badge: 'Récord Mundial de Amor a Distancia 🏆🌙',
        message: '20+ abrazos… ya confirmamos científicamente que somos la pareja más cursi y bonita.',
        extraBurst: 180,
      },
    ],
    goldenCoupon: {
      eyebrow: '✦ cupón dorado desbloqueado ✦',
      title: 'Vale por un Abrazo Interminable en Persona',
      description:
        'Canjeable en nuestro próximo reencuentro por un abrazo súper apretado de mínimo 5 minutos, beso en la frente y tu postre favorito sin fecha de caducidad.',
      code: 'LOVE-∞-SIEMPRE',
    },
    footerNote: 'Hecho desde cero con mucho cariño, música suavecita y cero ganas de soltarte.',
  },
};
