/**
 * Cartas de amistad (+ especiales) — diseño compartido PART_1 + PART_2.
 *
 * ─── AMISTAD (amistad01…31) ──────────────────────────────────────
 * Opción A — genérica:
 *   createFriend({ id: 'amistad11', name: 'Carlos', gender: 'male' })
 * Opción B — personalizada:
 *   createFriend({ id, name, greeting, personal: ['¡Nombre! …', '…'] })
 * Opción C — plural (pareja):
 *   createFriend({ id, name, greeting, plural: true, personal: […] })
 *
 * ─── ESPECIALES (más variación / experiencia más personal) ───────
 *   createFriend({
 *     id: 'especial-nayeli',
 *     name: 'Nayeli',
 *     special: true,
 *     specialVariant: 'deep',  // 'deep' | 'mentor'
 *     personal: [ '...', '...', '...', '...' ],  // 3 o 4 párrafos
 *   })
 *
 * Links: npm run links
 */

import { asset } from '../lib/assets.js';

const SHARED_POSTCARD = {
  frontImage: asset('assets/postcard/postal_front.webp'),
  backImage: asset('assets/postcard/postal_back.webp'),
};

const SHARED_ENVELOPE = {
  closedImage: asset('assets/home/sobre_preview.webp'),
  openImage: asset('assets/envelope/sobre_carta_saliendo.webp'),
  letterImage: asset('assets/envelope/sobre_carta_saliendo.webp'),
};

const SHARED_LETTER_META = {
  paperImage: asset('assets/letter/hoja_carta.webp'),
  signatureImage: asset('assets/letter/firma_artista.webp'),
};

const SHARED_HUG = {
  image: asset('assets/hug/muneco_abrazo_final.webp'),
};

/**
 * PARTE 1 — igual en todas las cartas (antes de lo personal).
 */
const PART_1 = [
  'Han sido cuatro años maravillosos en Monterrey, y me hace muy feliz saber que tú has formado parte de esta etapa.',
  {
    parts: [
      { text: 'Me alegra mucho haberte conocido. Esta carta es una pequeña manera de ' },
      {
        text: 'agradecerte',
        accent: true,
        accentTone: 'rose',
      },
      { text: '.' },
    ],
  },
  'Quizá ya lo sepas, o quizá no. Mi visa para continuar en México venció y regresé a Costa Rica por un tiempo, mientras se abren nuevas puertas que me permitan volver a las bellas tierras regias.',
  {
    parts: [
      {
        text: 'No',
        circled: true,
      },
      { text: ' tomo este momento como ' },
      {
        text: 'una despedida definitiva',
        accent: true,
        accentTone: 'teal',
      },
      {
        text: ', sino como la oportunidad perfecta para cerrar una etapa y dar paso a una nueva, llena de sorpresas y experiencias, con nuevas oportunidades para reencontrarnos y seguir cultivando nuestra amistad.',
      },
    ],
  },
];

/**
 * Nombre corto para saludo y apertura del personal.
 * "Constanza Morales" → "Constanza"
 */
export function firstName(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)[0];
}

/**
 * Parte personal genérica (amistad general) — amigo / amiga.
 * El nombre aparece al inicio del texto.
 */
export function personalGenericMale(name) {
  const n = firstName(name);
  return [
    `${n}! Tal vez nuestra amistad se construyó entre pequeñas pláticas, saludos, risas y momentos sencillos, pero justamente esos pequeños detalles contigo son parte de los recuerdos que hoy atesoro tanto.`,
    `Ojalá todavía nos queden muchas oportunidades para seguir coincidiendo y conocernos mucho más!`,
  ];
}

/**
 * Parte personal genérica (amistad general) — amiga.
 * Mismo texto que male (neutro); se conserva la API por gender.
 */
export function personalGenericFemale(name) {
  return personalGenericMale(name);
}

/** Plantilla vacía (corchetes) — preferir gender o personal propio. */
const PERSONAL_TODO = [
  'Cuando pienso en ti, una de las primeras cosas que viene a mi mente es [cualidad o forma de ser]. Siempre he admirado de ti [segunda cualidad], porque [por qué importa].',
  'Recuerdo con mucho cariño [momento, anécdota o experiencia específica].',
];

/**
 * Plantilla ampliada para experiencias especiales (más personalización).
 * Completar los 3–4 párrafos; el diseño de acentos de PART_1/2 se mantiene.
 */
const PERSONAL_SPECIAL_TODO = [
  '[Nombre]! [Qué significa esta persona para ti / cómo llegó a tu vida].',
  '[Cualidades que admiras, con más detalle y ejemplos concretos].',
  '[Anécdotas o momentos que solo ustedes comparten].',
  '[Deseo, agradecimiento o bendición personal antes del cierre compartido].',
];

/**
 * PARTE 2 — igual en todas las cartas (después de lo personal).
 */
const PART_2 = [
  {
    parts: [
      {
        text: 'Gracias por',
        accent: true,
        accentTone: 'amber',
      },
      {
        text: ' cada conversación, cada risa y cada momento que pudimos compartir. Gracias por ser siempre una increíble persona, llena de luz, bondad y positivismo. Aunque quizá no lo creas, he aprendido mucho de ti al ver cómo Dios te usa y trabaja en tu vida.',
      },
    ],
  },
  {
    parts: [
      {
        text: 'Doy gracias a Dios por tu vida!',
        bold: true,
      },
    ],
  },
  'Quiero compartirte algo que he aprendido en los últimos días:',
  {
    text: 'Muchas veces vivimos pensando en el futuro, planeando y organizándolo todo, pero realmente no tenemos certeza de lo que sucederá mañana.',
    inspire: true,
    pageBreakBefore: true,
  },
  {
    text: 'Decirnos que más adelante encontraremos el momento perfecto para agradecerle a una amistad, dar un abrazo, compartir con alguien que queremos, hacer una llamada, reconciliarnos o dar el primer paso en un nuevo proyecto es, muchas veces, un engaño disfrazado de: «Pronto lo haré; ahorita no tengo tiempo».',
    inspire: true,
  },
  {
    text: 'Yo caí en ese error. Pensé que todavía tendría tiempo para agradecerte en persona, crear un nuevo recuerdo contigo y cultivar nuestra amistad.',
    inspire: true,
  },
  {
    text: 'Ahora que regresé a casa, entendí que muchas veces esperamos el momento perfecto y, sin darnos cuenta, terminamos aplazando lo que realmente importa.',
    inspire: true,
  },
  {
    text: 'Por eso quiero compartirte algo que también intento aprender: hazlo hoy. Aunque dé miedo, incomode o parezca que habrá una mejor oportunidad después. No siempre sabemos cuánto tiempo tendremos. El momento perfecto es ahora.',
    inspire: true,
  },
  {
    text: 'Vive el hoy.\nHazlo hoy.\nDisfruta el hoy.',
    punchline: true,
  },
  'Así que te pido una disculpa por a veces no haber sabido cuidar más nuestra amistad.',
  {
    parts: [
      { text: 'Perdón ' },
      {
        text: 'si en algún momento un gesto, una frase, un comentario, una actitud o algún comportamiento mío pudo haberte causado incomodidad o haberte herido',
        italic: true,
      },
      {
        text: '.',
      },
    ],
  },
  {
    parts: [
      { text: 'Perdón también ' },
      {
        text: 'si alguna vez pude parecer distante, tardé en responder o simplemente no supe acercarme más',
        italic: true,
      },
      {
        text: '. Nunca fue por falta de cariño ni porque no valorara nuestra amistad.',
      },
    ],
  },
  {
    text: 'A veces me encerraba demasiado en mis cosas y dejaba pasar oportunidades para compartir más con las personas que apreciaba.',
    pageBreakBefore: true,
  },
  {
    text: 'Gracias por recibirme con cariño cada vez que coincidimos.',
    punchline: true,
  },
  {
    parts: [
      { text: 'Finalmente, sigue disfrutando la vida al millón y ' },
      { text: 'creando recuerdos inolvidables', accent: true, accentTone: 'coral' },
      {
        text: '. Siempre podrás contar con mi cariño y mi apoyo.',
      },
    ],
  },
  {
    text: 'Que esta carta sea un recordatorio de ello!',
    bold: true,
  },
  'Me quedo expectante y feliz por las muchas historias más que Dios nos regalará a su tiempo.',
  {
    text: 'Te quiero mucho!',
    loveClose: true,
  },
];

/**
 * Variantes en plural (ustedes) — mismo diseño/acentos, otra conjugación.
 * Usar con createFriend({ plural: true }) p. ej. Rocha y Ashly.
 */
const PART_1_PLURAL = [
  'Han sido cuatro años maravillosos en Monterrey, y me hace muy feliz saber que ustedes han formado parte de esta etapa.',
  {
    parts: [
      { text: 'Me alegra mucho haberlos conocido. Esta carta es una pequeña manera de ' },
      {
        text: 'agradecerles',
        accent: true,
        accentTone: 'rose',
      },
      { text: '.' },
    ],
  },
  'Quizá ya lo sepan, o quizá no. Mi visa para continuar en México venció y regresé a Costa Rica por un tiempo, mientras se abren nuevas puertas que me permitan volver a las bellas tierras regias.',
  {
    parts: [
      {
        text: 'No',
        circled: true,
      },
      { text: ' tomo este momento como ' },
      {
        text: 'una despedida definitiva',
        accent: true,
        accentTone: 'teal',
      },
      {
        text: ', sino como la oportunidad perfecta para cerrar una etapa y dar paso a una nueva, llena de sorpresas y experiencias, con nuevas oportunidades para reencontrarnos y seguir cultivando nuestra amistad.',
      },
    ],
  },
];

const PART_2_PLURAL = [
  {
    parts: [
      {
        text: 'Gracias por',
        accent: true,
        accentTone: 'amber',
      },
      {
        text: ' cada conversación, cada risa y cada momento que pudimos compartir. Gracias por ser siempre increíbles personas, llenas de luz, bondad y positivismo. Aunque quizá no lo crean, he aprendido mucho de ustedes al ver cómo Dios los usa y trabaja en sus vidas.',
      },
    ],
  },
  {
    parts: [
      {
        text: '¡Doy gracias a Dios por sus vidas!',
        bold: true,
      },
    ],
  },
  'Quiero compartirles algo que he aprendido en los últimos días:',
  {
    text: 'Muchas veces vivimos pensando en el futuro, planeando y organizándolo todo, pero realmente no tenemos certeza de lo que sucederá mañana.',
    inspire: true,
    pageBreakBefore: true,
  },
  {
    text: 'Decirnos que más adelante encontraremos el momento perfecto para agradecerle a una amistad, dar un abrazo, compartir con alguien que queremos, hacer una llamada, reconciliarnos o dar el primer paso en un nuevo proyecto es, muchas veces, un engaño disfrazado de: «Pronto lo haré; ahorita no tengo tiempo».',
    inspire: true,
  },
  {
    text: 'Yo caí en ese error. Pensé que todavía tendría tiempo para agradecerles en persona, crear un nuevo recuerdo con ustedes y cultivar nuestra amistad.',
    inspire: true,
  },
  {
    text: 'Ahora que regresé a casa, entendí que muchas veces esperamos el momento perfecto y, sin darnos cuenta, terminamos aplazando lo que realmente importa.',
    inspire: true,
  },
  {
    text: 'Por eso quiero compartirles algo que también intento aprender: háganlo hoy. Aunque dé miedo, incomode o parezca que habrá una mejor oportunidad después. No siempre sabemos cuánto tiempo tendremos. El momento perfecto es ahora.',
    inspire: true,
  },
  {
    text: 'Vivan el hoy.\nHáganlo hoy.\nDisfruten el hoy.',
    punchline: true,
  },
  'Así que les pido una disculpa por a veces no haber sabido cuidar más nuestra amistad.',
  {
    parts: [
      { text: 'Perdón ' },
      {
        text: 'si en algún momento un gesto, una frase, un comentario, una actitud o algún comportamiento mío pudo haberles causado incomodidad o haberles herido',
        italic: true,
      },
      {
        text: '.',
      },
    ],
  },
  {
    parts: [
      { text: 'Perdón también ' },
      {
        text: 'si alguna vez pude parecer distante, tardé en responder o simplemente no supe acercarme más',
        italic: true,
      },
      {
        text: '. Nunca fue por falta de cariño ni porque no valorara nuestra amistad.',
      },
    ],
  },
  {
    text: 'A veces me encerraba demasiado en mis cosas y dejaba pasar oportunidades para compartir más con las personas que apreciaba.',
    pageBreakBefore: true,
  },
  {
    text: 'Gracias por recibirme con cariño cada vez que coincidimos.',
    punchline: true,
  },
  {
    parts: [
      { text: 'Finalmente, sigan disfrutando la vida al millón y ' },
      { text: 'creando recuerdos inolvidables', accent: true, accentTone: 'coral' },
      {
        text: '. Siempre podrán contar con mi cariño y mi apoyo.',
      },
    ],
  },
  {
    text: 'Que esta carta sea un recordatorio de ello!',
    bold: true,
  },
  'Me quedo expectante y feliz por las muchas historias más que Dios nos regalará a su tiempo.',
  {
    text: '¡Los quiero mucho!',
    loveClose: true,
  },
];

/**
 * Variante “deep” — apertura un poco más íntima (experiencias especiales).
 */
const PART_1_DEEP = [
  {
    parts: [
      {
        text: 'Hay personas que marcan una etapa de forma tan especial que uno no puede dejar de agradecerles. En Monterrey, tú has sido una de ellas: tienes un ',
      },
      {
        text: 'lugar muy especial en mi corazón',
        accent: true,
        accentTone: 'rose',
      },
      {
        text: ', y esta carta es una pequeña manera de expresártelo con más calma y detalle.',
      },
    ],
  },
  'Quizá ya lo sepas, o quizá no. Mi visa para continuar en México venció y regresé a Costa Rica por un tiempo, mientras se abren nuevas puertas que me permitan volver a las bellas tierras regias.',
  {
    parts: [
      {
        text: 'No',
        circled: true,
      },
      { text: ' tomo este momento como ' },
      {
        text: 'una despedida definitiva',
        accent: true,
        accentTone: 'teal',
      },
      {
        text: ', sino como la oportunidad perfecta para cerrar una etapa y dar paso a una nueva, llena de sorpresas y experiencias, con nuevas oportunidades para reencontrarnos y seguir cultivando nuestra amistad.',
      },
    ],
  },
];

/**
 * Variante “mentor” — apertura con gratitud por guía y acompañamiento.
 */
const PART_1_MENTOR = [
  {
    parts: [
      {
        text: 'Han sido cuatro años de mucho aprendizaje en Monterrey, y me hace muy feliz saber que tú has acompañado y guiado parte de este camino. Tienes un ',
      },
      {
        text: 'lugar muy especial en mi corazón',
        accent: true,
        accentTone: 'rose',
      },
      {
        text: ', y esta carta es una pequeña manera de expresarte mi gratitud.',
      },
    ],
  },
  'Quizá ya lo sepas, o quizá no. Mi visa para continuar en México venció y regresé a Costa Rica por un tiempo, mientras se abren nuevas puertas que me permitan volver a las bellas tierras regias.',
  {
    parts: [
      {
        text: 'No',
        circled: true,
      },
      { text: ' tomo este momento como ' },
      {
        text: 'una despedida definitiva',
        accent: true,
        accentTone: 'teal',
      },
      {
        text: ', sino como la oportunidad perfecta para cerrar una etapa y dar paso a una nueva, llena de sorpresas y experiencias, con nuevas oportunidades para reencontrarnos y seguir cultivando lo que juntos sembramos.',
      },
    ],
  },
];

function personalSpecialTodo(name) {
  const n = firstName(name);
  return [
    `${n}! [Qué significa esta persona para ti / cómo llegó a tu vida].`,
    '[Cualidades que admiras, con más detalle y ejemplos concretos].',
    '[Anécdotas o momentos que solo ustedes comparten].',
    '[Deseo, agradecimiento o bendición personal antes del cierre compartido].',
  ];
}

function paragraphText(paragraph) {
  if (typeof paragraph === 'string') return paragraph;
  if (paragraph.parts) {
    return paragraph.parts.map((part) => part.text).join('');
  }
  return paragraph.text || '';
}

/**
 * Empaqueta la carta completa (parte 1 + personal + parte 2)
 * en pantallas seguidas y llenas (reparte párrafos; no cambia tipografía).
 */
const SCREEN_CHAR_BUDGET = 820;
const FIRST_SCREEN_CHAR_BUDGET = 700; // apertura sola (personal empieza en pág. 2)
const LAST_SCREEN_CHAR_BUDGET = 460; // última deja espacio a firma
const MIN_SCREEN_FILL = 650; // evita pantallas a medias (p. ej. personal largo)
const SOFT_SCREEN_BUDGET = SCREEN_CHAR_BUDGET + 140; // margen al reequilibrar (personales largos)

function pageCharCount(page) {
  return page.paragraphs.reduce((n, p) => n + paragraphText(p).length, 0);
}

function hasPageBreakBefore(paragraph) {
  return typeof paragraph === 'object' && paragraph?.pageBreakBefore;
}

function packLetterScreens(paragraphs) {
  const pages = [];
  let current = [];
  let used = 0;
  let isFirst = true;

  const flush = () => {
    if (current.length === 0) return;
    pages.push({
      id: `page-${pages.length + 1}`,
      paragraphs: current,
    });
    current = [];
    used = 0;
    isFirst = false;
  };

  for (const paragraph of paragraphs) {
    if (hasPageBreakBefore(paragraph) && current.length > 0) {
      flush();
    }
    const budget = isFirst ? FIRST_SCREEN_CHAR_BUDGET : SCREEN_CHAR_BUDGET;
    const len = paragraphText(paragraph).length;
    if (current.length > 0 && used + len > budget) {
      flush();
    }
    current.push(paragraph);
    used += len;
  }

  flush();

  // Reequilibra pantallas cortas jalando párrafos de la siguiente
  // (no cruza cortes marcados con pageBreakBefore)
  for (let i = 0; i < pages.length - 1; i += 1) {
    let filled = pageCharCount(pages[i]);
    while (filled < MIN_SCREEN_FILL && pages[i + 1]?.paragraphs.length) {
      const softBudget = i === 0 ? FIRST_SCREEN_CHAR_BUDGET : SOFT_SCREEN_BUDGET;
      const nextPar = pages[i + 1].paragraphs[0];
      if (hasPageBreakBefore(nextPar)) break;
      const len = paragraphText(nextPar).length;
      if (filled + len > softBudget) break;
      // No vaciar el cierre con firma
      if (i + 1 === pages.length - 1 && pages[i + 1].paragraphs.length <= 2) {
        break;
      }
      pages[i].paragraphs.push(pages[i + 1].paragraphs.shift());
      filled += len;
      if (pages[i + 1].paragraphs.length === 0) {
        pages.splice(i + 1, 1);
      }
    }
  }

  // Si una pantalla intermedia quedó pasada de peso, empuja párrafos a la siguiente
  for (let i = 0; i < pages.length - 1; i += 1) {
    const softBudget = i === 0 ? FIRST_SCREEN_CHAR_BUDGET : SOFT_SCREEN_BUDGET;
    while (
      pageCharCount(pages[i]) > softBudget &&
      pages[i].paragraphs.length > 2
    ) {
      // No romper un corte forzado (p. ej. pág. 3 empieza en «Muchas veces…»)
      if (hasPageBreakBefore(pages[i + 1].paragraphs[0])) break;
      pages[i + 1].paragraphs.unshift(pages[i].paragraphs.pop());
    }
  }

  // Si la última pantalla está muy llena, separa el cierre para la firma
  let last = pages[pages.length - 1];
  if (last) {
    const lastChars = pageCharCount(last);
    if (last.paragraphs.length > 2 && lastChars > LAST_SCREEN_CHAR_BUDGET) {
      const take =
        lastChars > 650 || last.paragraphs.length > 4
          ? Math.min(3, last.paragraphs.length - 1)
          : 2;
      const tail = last.paragraphs.splice(-take, take);
      pages.push({
        id: `page-${pages.length + 1}`,
        paragraphs: tail,
      });
    }
  }

  // Si la penúltima quedó pesada y el cierre aún cabe un poco, pasa párrafos
  if (pages.length >= 2) {
    const prev = pages[pages.length - 2];
    last = pages[pages.length - 1];
    while (
      pageCharCount(prev) > SOFT_SCREEN_BUDGET &&
      prev.paragraphs.length > 2 &&
      pageCharCount(last) < 420
    ) {
      last.paragraphs.unshift(prev.paragraphs.pop());
    }
  }

  // Evita cierre casi vacío: jalá párrafos de la penúltima hasta llenar la firma
  if (pages.length >= 2) {
    const prev = pages[pages.length - 2];
    last = pages[pages.length - 1];
    while (
      pageCharCount(last) < 280 &&
      prev.paragraphs.length > 2 &&
      pageCharCount(prev) - paragraphText(prev.paragraphs[prev.paragraphs.length - 1]).length >=
        MIN_SCREEN_FILL * 0.75
    ) {
      last.paragraphs.unshift(prev.paragraphs.pop());
    }
  }

  // Renumerar ids tras reequilibrar
  pages.forEach((page, index) => {
    page.id = `page-${index + 1}`;
  });

  return pages;
}

function cloneParagraph(paragraph) {
  if (typeof paragraph === 'string') return paragraph;
  if (paragraph.parts) {
    return {
      ...paragraph,
      parts: paragraph.parts.map((part) => ({ ...part })),
    };
  }
  return { ...paragraph };
}

function withPageBreakBefore(paragraph) {
  if (typeof paragraph === 'string') {
    return { text: paragraph, pageBreakBefore: true };
  }
  return { ...cloneParagraph(paragraph), pageBreakBefore: true };
}

/** Carta = parte 1 + personal + parte 2 (mismo diseño base). */
function buildLetterPages(
  personal,
  { plural = false, specialVariant = null } = {},
) {
  let part1 = PART_1;
  let part2 = PART_2;
  if (plural) {
    part1 = PART_1_PLURAL;
    part2 = PART_2_PLURAL;
  } else if (specialVariant === 'mentor') {
    part1 = PART_1_MENTOR;
  } else if (specialVariant === 'deep') {
    part1 = PART_1_DEEP;
  }
  const personalBlocks = personal.map((paragraph, index) =>
    index === 0 ? withPageBreakBefore(paragraph) : cloneParagraph(paragraph),
  );
  return packLetterScreens([
    ...part1.map(cloneParagraph),
    ...personalBlocks,
    ...part2.map(cloneParagraph),
  ]);
}

/** Convierte un nombre en slug de URL: "Daniela Gómez" → "daniela-gomez" */
export function slugifyName(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * createFriend({
 *   id, name,
 *   gender: 'male' | 'female',
 *   personal: ['…'],
 *   plural: true,
 *   special: true,
 *   specialVariant: 'deep' | 'mentor',
 * })
 */
function createFriend({
  id,
  name,
  envelopeName,
  greeting,
  personal,
  gender,
  plural = false,
  special = false,
  specialVariant = null,
}) {
  const displayName = envelopeName || name;
  const shortName = firstName(displayName);
  const variant = specialVariant || (special ? 'deep' : null);

  const resolvedGreeting =
    greeting ||
    (gender === 'male'
      ? `Querido ${shortName},`
      : gender === 'female'
        ? `Querida ${shortName},`
        : `Querida ${shortName},`);

  const specialPlaceholder = personalSpecialTodo(shortName);
  const resolvedPersonal =
    personal ||
    (special || variant
      ? specialPlaceholder
      : gender === 'male'
        ? personalGenericMale(shortName)
        : gender === 'female'
          ? personalGenericFemale(shortName)
          : PERSONAL_TODO);

  const slug = slugifyName(displayName);
  const personalReady =
    JSON.stringify(resolvedPersonal) !== JSON.stringify(PERSONAL_TODO) &&
    JSON.stringify(resolvedPersonal) !== JSON.stringify(specialPlaceholder) &&
    JSON.stringify(resolvedPersonal) !==
      JSON.stringify(PERSONAL_SPECIAL_TODO);

  return {
    id,
    slug,
    name,
    envelopeName: displayName,
    greeting: resolvedGreeting,
    gender: gender || null,
    personalReady,
    plural,
    special: Boolean(special || variant),
    specialVariant: variant,
    postcard: { ...SHARED_POSTCARD },
    envelope: { ...SHARED_ENVELOPE },
    letter: {
      ...SHARED_LETTER_META,
      pages: buildLetterPages(resolvedPersonal, {
        plural,
        specialVariant: variant,
      }),
      closing: 'Con cariño,',
      signedName: 'Emma.',
    },
    hug: { ...SHARED_HUG },
  };
}

/**
 * Catálogo de amistades.
 * Para cada una: edita SOLO name / envelopeName / greeting / personal.
 */
export const letters = {
  amistad01: createFriend({
    id: 'amistad01',
    name: 'Daniela Gómez',
    envelopeName: 'Daniela Gómez',
    greeting: 'Querida Daniela,',
    gender: 'female',
  }),
  amistad02: createFriend({
    id: 'amistad02',
    name: 'Ximena',
    envelopeName: 'Ximena',
    greeting: 'Querida Ximena,',
    personal: [
      'Ximeninha! Siempre he admirado tu esencia y tu originalidad, porque te hacen resaltar en cualquier lugar sin siquiera intentarlo. Me encanta la energía y la actitud que pones en todo lo que haces.',
      'Recuerdo con mucho cariño cada uno de nuestros abrazos, nuestros comentarios súper funables y los bailes brasileños. Valoro muchísimo la sencillez y la naturalidad de cada una de nuestras interacciones, siempre tan genuinas y sinceras.',
    ],
  }),
  amistad03: createFriend({
    id: 'amistad03',
    name: 'Rubí',
    envelopeName: 'Rubí',
    greeting: 'Querida Rubí,',
    personal: [
      'Rubí! Me encanta tu disposición, tus gestos llenos de amor hacia los demás, la delicadeza que tienes y tu atención a los detalles.',
      'Recuerdo con mucho cariño nuestros momentos delulu, nuestros chistes locos y ese gusto que compartimos por salir a correr, especialmente por tu deseo de convertir el ejercicio en una manera de honrar a Dios. Admiro tu dedicación y la forma en que eres una amiga ejemplar, llena de la bondad de Dios. Agradezco muchísimo aquel reto de oración que nos permitió conocernos mejor. Eres una chica genial!',
    ],
  }),
  amistad04: createFriend({
    id: 'amistad04',
    name: 'Rocha y Ashly',
    envelopeName: 'Rocha y Ashly',
    greeting: 'Queridos Rocha y Ashly,',
    plural: true,
    personal: [
      'Rocha y Ashly! Siempre he disfrutado mucho cada conversación con ustedes, cada una tan particular y acorde con nuestras personalidades, pero siempre valiosa y llena de aprendizajes. Me encantó poder verlos liderar a jóvenes tan diferentes y únicos, con el único objetivo de guiarlos a poner su mirada en Cristo.',
      'He aprendido muchísimo sobre liderazgo a través de su ejemplo, y espero seguir aprendiendo de ustedes. Aprecio cada abrazo al saludarnos y cada recibimiento tan cálido y alegre. Aun siendo yo más tímido y reservado, siempre me han hecho sentir en confianza.',
    ],
  }),
  amistad05: createFriend({
    id: 'amistad05',
    name: 'Samuel',
    envelopeName: 'Samuel',
    greeting: 'Querido Samuel,',
    personal: [
      'Samuel! Fuiste uno de mis primeros amigos en la iglesia, y siempre recordaré con mucho cariño la calidez y apertura con las que me recibiste, por siempre saludarme con un gran abrazo y una sonrisa de oreja a oreja.',
      'Admiro mucho tu vocación, tu sabiduría y firmeza. Eres un ejemplo a seguir y deseo continuar viéndote crecer y alcanzar todo lo que Dios tiene preparado para ti. ¡Eres un gran hombre!',
    ],
  }),
  amistad06: createFriend({
    id: 'amistad06',
    name: 'Daniel',
    envelopeName: 'Daniel',
    greeting: 'Querido Daniel,',
    personal: [
      'Daniel! Fuiste quien me recibió la primera vez que fui a la iglesia, y siempre recordaré tu cariño y tu amor constante, así como cada salida a correr y cada conversación llena de todo tipo de matices.',
      'Admiro mucho tu creatividad y el esfuerzo que pones para hacer realidad tus sueños. Siempre disfruto compartir contigo, ya sea en un parque, en un depa jugando Lego, en una reta de básquet, en el estadio viendo ganar a las Chivas o en una carrera nocturna a NS.',
    ],
  }),
  amistad07: createFriend({
    id: 'amistad07',
    name: 'Aaron',
    envelopeName: 'Aaron',
    greeting: 'Querido Aaron,',
    personal: [
      'Aaron! Eres un gran amigo y siempre me la paso súper bien contigo. Tienes una vibra tranquila y relajante, y al mismo tiempo eres muy divertido. Siempre recuerdo con cariño cada vez que te he ido a visitar a tu depa, tu enorme hospitalidad y tu disposición para servir. Cada conversación contigo es única, desde hablar en portugués, pasar por el inglés y terminar en temas más serios. Admiro mucho tu esfuerzo y el empeño que pones en todo lo que haces.',
    ],
  }),
  amistad08: createFriend({
    id: 'amistad08',
    name: 'Bri',
    envelopeName: 'Bri',
    greeting: 'Querida Bri,',
    personal: [
      'Bri! Me encanta tu amistad porque, sin necesidad de decirnos demasiado, siento que tenemos mucho en común. Conversar contigo es súper lindo, tu madurez genera mucha comodidad y confianza, además eres súper divertida. Admiro mucho tu firmeza y seguridad, no dejes de irradiar sabiduría! Siempre recordaré con especial cariño esa última conversación en el café. Gracias a Dios se nos dio.',
    ],
  }),
  amistad09: createFriend({
    id: 'amistad09',
    name: 'Guadalupe Santiago',
    envelopeName: 'Guadalupe Santiago',
    greeting: 'Querida Guadalupe,',
    gender: 'female',
  }),
  amistad10: createFriend({
    id: 'amistad10',
    name: 'Beatriz',
    envelopeName: 'Beatriz',
    greeting: 'Querida Beatriz,',
    gender: 'female',
  }),

  // ── Amistad general (plantilla compartida + nombre) ──
  amistad11: createFriend({
    id: 'amistad11',
    name: 'Angelita',
    envelopeName: 'Angelita',
    greeting: 'Querida Angelita,',
    gender: 'female',
  }),
  amistad12: createFriend({
    id: 'amistad12',
    name: 'Dianita',
    envelopeName: 'Dianita',
    greeting: 'Querida Dianita,',
    gender: 'female',
  }),
  amistad13: createFriend({
    id: 'amistad13',
    name: 'Ed',
    envelopeName: 'Ed',
    greeting: 'Querido Ed,',
    gender: 'male',
  }),
  amistad14: createFriend({
    id: 'amistad14',
    name: 'Ferxxis',
    envelopeName: 'Ferxxis',
    greeting: 'Querida Ferxxis,',
    gender: 'female',
  }),
  amistad15: createFriend({
    id: 'amistad15',
    name: 'Sebas',
    envelopeName: 'Sebas',
    greeting: 'Querido Sebas,',
    gender: 'male',
  }),
  amistad16: createFriend({
    id: 'amistad16',
    name: 'Siba',
    envelopeName: 'Siba',
    greeting: 'Querido Siba,',
    gender: 'male',
  }),
  amistad17: createFriend({
    id: 'amistad17',
    name: 'Andy',
    envelopeName: 'Andy',
    greeting: 'Querida Andy,',
    gender: 'female',
  }),
  amistad18: createFriend({
    id: 'amistad18',
    name: 'Pao',
    envelopeName: 'Pao',
    greeting: 'Querida Pao,',
    gender: 'female',
  }),
  amistad19: createFriend({
    id: 'amistad19',
    name: 'Ameyayo',
    envelopeName: 'Ameyayo',
    greeting: 'Querido Ameyayo,',
    gender: 'male',
  }),
  amistad20: createFriend({
    id: 'amistad20',
    name: 'Abraham',
    envelopeName: 'Abraham',
    greeting: 'Querido Abraham,',
    gender: 'male',
  }),
  amistad21: createFriend({
    id: 'amistad21',
    name: 'Adrián',
    envelopeName: 'Adrián',
    greeting: 'Querido Adrián,',
    gender: 'male',
  }),
  amistad22: createFriend({
    id: 'amistad22',
    name: 'Dani Acosta',
    envelopeName: 'Dani Acosta',
    greeting: 'Querido Dani,',
    gender: 'male',
  }),
  amistad23: createFriend({
    id: 'amistad23',
    name: 'Fer Cabral',
    envelopeName: 'Fer Cabral',
    greeting: 'Querida Fer,',
    gender: 'female',
  }),
  amistad24: createFriend({
    id: 'amistad24',
    name: 'Alondra',
    envelopeName: 'Alondra',
    greeting: 'Querida Alondra,',
    gender: 'female',
  }),
  amistad25: createFriend({
    id: 'amistad25',
    name: 'Vale Diru',
    envelopeName: 'Vale Diru',
    greeting: 'Querida Vale,',
    gender: 'female',
  }),
  amistad26: createFriend({
    id: 'amistad26',
    name: 'Lucio',
    envelopeName: 'Lucio',
    greeting: 'Querido Lucio,',
    gender: 'male',
  }),
  amistad27: createFriend({
    id: 'amistad27',
    name: 'Vale',
    envelopeName: 'Vale',
    greeting: 'Querida Vale,',
    gender: 'female',
  }),
  amistad28: createFriend({
    id: 'amistad28',
    name: 'Alex',
    envelopeName: 'Alex',
    greeting: 'Querido Alex,',
    gender: 'male',
  }),
  amistad29: createFriend({
    id: 'amistad29',
    name: 'Gersinho',
    envelopeName: 'Gersinho',
    greeting: 'Querido Gersinho,',
    gender: 'male',
  }),
  amistad30: createFriend({
    id: 'amistad30',
    name: 'Coco',
    envelopeName: 'Coco',
    greeting: 'Querido Coco,',
    gender: 'male',
  }),
  amistad31: createFriend({
    id: 'amistad31',
    name: 'Jose Ángel',
    envelopeName: 'Jose Ángel',
    greeting: 'Querido Jose Ángel,',
    gender: 'male',
  }),
  amistad32: createFriend({
    id: 'amistad32',
    name: 'Didi',
    envelopeName: 'Didi',
    greeting: 'Querida Didi,',
    gender: 'female',
  }),
  amistad33: createFriend({
    id: 'amistad33',
    name: 'Brisa',
    envelopeName: 'Brisa',
    greeting: 'Querida Brisa,',
    gender: 'female',
  }),
  amistad34: createFriend({
    id: 'amistad34',
    name: 'Anny',
    envelopeName: 'Anny',
    greeting: 'Querida Anny,',
    gender: 'female',
  }),
  amistad35: createFriend({
    id: 'amistad35',
    name: 'Alex Palagot',
    envelopeName: 'Alex Palagot',
    greeting: 'Querida Alex,',
    gender: 'female',
  }),
  amistad36: createFriend({
    id: 'amistad36',
    name: 'David',
    envelopeName: 'David',
    greeting: 'Querido David,',
    gender: 'male',
  }),
  amistad37: createFriend({
    id: 'amistad37',
    name: 'Frank',
    envelopeName: 'Frank',
    greeting: 'Querido Frank,',
    gender: 'male',
  }),

  // ── Experiencias especiales (más variación de marco + personal largo) ──
  // Completar `personal` con 3–4 párrafos propios cuando tengas el texto.
  'especial-nayeli': createFriend({
    id: 'especial-nayeli',
    name: 'Nayeli',
    envelopeName: 'Nayeli',
    greeting: 'Querida Nayeli,',
    gender: 'female',
    special: true,
    specialVariant: 'deep',
  }),
  'especial-ale-naranjo': createFriend({
    id: 'especial-ale-naranjo',
    name: 'Ale Naranjo',
    envelopeName: 'Ale Naranjo',
    greeting: 'Querido Ale,',
    gender: 'male',
    special: true,
    specialVariant: 'deep',
  }),
  'especial-mentora': createFriend({
    id: 'especial-mentora',
    name: 'Mentora',
    envelopeName: 'Mentora',
    greeting: 'Querida Mentora,',
    gender: 'female',
    special: true,
    specialVariant: 'mentor',
  }),
};

export const currentLetter = letters.amistad01;

const DEFAULT_PUBLIC_ORIGIN = 'https://carta-digital-ashy.vercel.app';

/** Link relativo al sitio: /?para=daniela-gomez */
export function getSharePath(letter) {
  return `/?para=${letter.slug}`;
}

/** URL absoluta para compartir (WhatsApp, etc.). */
export function getShareUrl(letter, baseUrl = DEFAULT_PUBLIC_ORIGIN) {
  const origin = String(baseUrl || DEFAULT_PUBLIC_ORIGIN).replace(/\/$/, '');
  return `${origin}/?para=${letter.slug}`;
}

/** Lista cartas con slug + URL pública (para `npm run links`). */
export function listShareLinks(baseUrl = DEFAULT_PUBLIC_ORIGIN) {
  return Object.values(letters).map((letter) => ({
    id: letter.id,
    name: letter.name,
    envelopeName: letter.envelopeName,
    greeting: letter.greeting,
    slug: letter.slug,
    gender: letter.gender,
    special: letter.special,
    specialVariant: letter.specialVariant,
    personalReady: letter.personalReady,
    path: getSharePath(letter),
    url: getShareUrl(letter, baseUrl),
  }));
}

/**
 * Resuelve SOLO por id exacto o slug único del nombre.
 * No usa “primer nombre” suelto (evita mezclar cartas).
 * Sin ?para= o param inválido → null (no cae en otra persona).
 */
export function getLetterByRecipient(recipientId) {
  if (!recipientId) {
    return null;
  }

  if (letters[recipientId]) {
    return letters[recipientId];
  }

  const key = slugifyName(recipientId);
  if (!key) {
    return null;
  }

  const matches = Object.values(letters).filter(
    (letter) =>
      letter.slug === key ||
      slugifyName(letter.name) === key ||
      slugifyName(letter.envelopeName || '') === key,
  );

  if (matches.length === 1) {
    return matches[0];
  }

  // Ambiguo o inexistente: no adivinar
  return null;
}

/** Garantiza que ningún slug se repita entre cartas. */
(function assertUniqueLetterSlugs() {
  const seen = new Map();
  for (const letter of Object.values(letters)) {
    if (seen.has(letter.slug)) {
      throw new Error(
        `Slug duplicado "${letter.slug}": ${seen.get(letter.slug)} y ${letter.id}. Cada persona necesita un nombre/slug único.`,
      );
    }
    seen.set(letter.slug, letter.id);
  }
})();
