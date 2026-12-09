export interface GuideSection {
  h2: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  title: string; // H1
  metaTitle: string; // <title> (sin sufijo de marca; el template lo agrega)
  description: string;
  answer: string; // respuesta directa de 40-60 palabras (AEO)
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  related: string[];
  published: string;
  modified: string;
}

const PUBLISHED = "2026-12-09";

export const guides: Guide[] = [
  {
    slug: "que-hacer-en-un-ataque-de-ansiedad",
    title: "¿Qué hacer en un ataque de ansiedad? Guía práctica paso a paso",
    metaTitle: "Qué hacer en un ataque de ansiedad: guía paso a paso",
    description:
      "Pasos simples para calmarte durante un ataque de ansiedad: respiración, anclaje 5-4-3-2-1 y cuándo llamar a la Línea 106 o buscar ayuda profesional en Colombia.",
    answer:
      "En un ataque de ansiedad, detente y recuerda que pasará: los síntomas suelen alcanzar su punto máximo en unos minutos. Respira lento (inhala 4 segundos, exhala 6), apoya los pies en el suelo y nombra cinco cosas que ves. Si sientes dolor intenso en el pecho o riesgo para tu vida, llama al 123.",
    sections: [
      {
        h2: "Qué es un ataque de ansiedad y cómo se siente",
        paragraphs: [
          "Es una oleada intensa de miedo o malestar que aparece de golpe. Puede incluir corazón acelerado, falta de aire, nudo en el pecho, mareo, temblor, sudor o sensación de irrealidad. Es muy angustiante, pero en sí misma no es peligrosa y suele ceder en minutos.",
        ],
      },
      {
        h2: "Qué hacer durante el ataque: 5 pasos",
        list: [
          "Ponle nombre: «Esto es ansiedad, es incómodo pero va a pasar».",
          "Respira lento por la nariz: inhala contando 4 y exhala contando 6, durante 2 a 3 minutos. La exhalación larga ayuda a bajar la activación del cuerpo.",
          "Ancla tus pies: siente el suelo, apoya la espalda en algo firme.",
          "Técnica 5-4-3-2-1: nombra 5 cosas que ves, 4 que puedes tocar, 3 que oyes, 2 que hueles y 1 que saboreas.",
          "Baja la exigencia: no luches contra la sensación; déjala pasar mientras sigues respirando.",
        ],
      },
      {
        h2: "Después del ataque: cómo recuperarte",
        paragraphs: [
          "Toma agua, descansa y evita juzgarte por lo ocurrido. Hablar con alguien de confianza ayuda a procesar el susto. Si no tienes a nadie, una sesión de escucha como la de Desahogo Pro te permite poner en palabras lo que sentiste, sin juicios.",
        ],
      },
      {
        h2: "Cuándo buscar ayuda profesional o llamar de inmediato",
        list: [
          "Si es la primera vez y tienes dolor fuerte en el pecho, desmayo o dificultad real para respirar: llama al 123 o acude a urgencias, porque podría ser otra condición médica.",
          "Si los ataques se repiten, te hacen evitar lugares o afectan tu sueño y trabajo: pide cita de psicología o medicina general por tu EPS.",
          "Si piensas en hacerte daño: llama ya a la Línea 106 (gratuita, 24 horas) o al 123.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuánto dura un ataque de ansiedad?",
        a: "Por lo general, los síntomas más intensos alcanzan su pico en unos 10 minutos y luego disminuyen, aunque puedes sentirte agotado un rato más. Si dura mucho más o es distinto a lo habitual, consulta a un profesional de salud.",
      },
      {
        q: "¿Un ataque de ansiedad puede matarme?",
        a: "Un ataque de ansiedad no suele ser mortal, aunque se sienta así. Como los síntomas se parecen a los de problemas cardíacos, ante un dolor de pecho intenso o una primera vez es mejor que te evalúen en urgencias.",
      },
      {
        q: "¿Dónde puedo hablar gratis con alguien en Colombia durante una crisis?",
        a: "Puedes llamar a la Línea 106 (orientación en salud mental, gratuita y 24 horas) o al 123 en emergencias. Para una conversación tranquila de 30 minutos sin costo, puedes reservar una sesión de escucha en Desahogo Pro.",
      },
    ],
    related: ["como-dejar-de-sobrepensar", "lineas-de-ayuda-salud-mental-colombia"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
  {
    slug: "como-dejar-de-sobrepensar",
    title: "Cómo dejar de sobrepensar: 7 estrategias para calmar la mente",
    metaTitle: "Cómo dejar de sobrepensar: 7 estrategias para calmar la mente",
    description:
      "Qué es sobrepensar, por qué ocurre y 7 estrategias prácticas para cortar el bucle mental, dormir mejor y hablar con alguien gratis en Colombia.",
    answer:
      "Para dejar de sobrepensar, saca los pensamientos de tu cabeza: escríbelos o dilos en voz alta, separa lo que puedes controlar de lo que no, y define una pequeña acción concreta. Poner un límite de tiempo a la preocupación y hablar con alguien que te escuche sin juzgar rompe el bucle mental.",
    sections: [
      {
        h2: "Qué es sobrepensar y por qué ocurre",
        paragraphs: [
          "Sobrepensar es darle vueltas una y otra vez a un mismo problema, error pasado o escenario futuro sin llegar a una solución. Suele aumentar con el estrés, la incertidumbre y la falta de descanso, y alimenta la ansiedad y el insomnio.",
        ],
      },
      {
        h2: "7 estrategias para cortar el bucle mental",
        list: [
          "Verbaliza: decir lo que piensas en voz alta o a otra persona lo ordena y le quita fuerza.",
          "Escribe sin filtro durante 10 minutos: vacía la mente en papel.",
          "Separa lo controlable de lo incontrolable: actúa solo sobre lo primero.",
          "Fija una «hora de preocupación» de 15 minutos al día; fuera de ella, anota el pensamiento y pospónlo.",
          "Elige una acción pequeña para hoy en vez de resolver todo.",
          "Mueve el cuerpo: una caminata corta cambia el foco mental.",
          "Prepara el sueño: sin pantallas antes de dormir y con una rutina fija.",
        ],
      },
      {
        h2: "Por qué hablar ayuda más que seguir pensando",
        paragraphs: [
          "Cuando alguien te escucha con atención y sin interrumpirte, tus ideas dejan de dar vueltas y toman forma. Por eso una conversación de escucha activa suele dar claridad que horas de pensar a solas no dan.",
        ],
      },
      {
        h2: "Cuándo pedir ayuda profesional",
        paragraphs: [
          "Si el sobrepensar te impide dormir durante semanas, te paraliza o viene con tristeza profunda o pensamientos de hacerte daño, consulta a un profesional de salud mental por tu EPS o llama a la Línea 106, gratuita y 24 horas.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Sobrepensar es una enfermedad?",
        a: "No es un diagnóstico por sí mismo, pero puede ser un síntoma de ansiedad o depresión cuando es constante y afecta tu vida diaria. Si te ocurre así, conviene consultar a un profesional.",
      },
      {
        q: "¿Cómo dejar de sobrepensar por las noches?",
        a: "Anota lo que te preocupa antes de acostarte, deja el celular lejos, practica respiración lenta y recuerda que puedes retomar el tema mañana. Si el insomnio dura semanas, consulta a un profesional de salud.",
      },
    ],
    related: ["que-hacer-en-un-ataque-de-ansiedad", "no-tengo-con-quien-hablar"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
  {
    slug: "no-tengo-con-quien-hablar",
    title: "No tengo con quién hablar: qué hacer cuando te sientes solo",
    metaTitle: "No tengo con quién hablar: qué hacer si te sientes solo",
    description:
      "Si sientes que no tienes con quién hablar, estas son opciones reales y gratuitas en Colombia: líneas de ayuda, escucha voluntaria y pasos para reconectar.",
    answer:
      "Si no tienes con quién hablar, puedes empezar hoy: reserva una sesión gratuita de escucha anónima, llama a la Línea 106 si estás en crisis, escribe en un diario o retoma el contacto con una sola persona. Sentirte solo es común y no significa que haya algo mal contigo.",
    sections: [
      {
        h2: "Es más común de lo que parece",
        paragraphs: [
          "Puedes sentirte solo incluso rodeado de gente: por una ruptura, un cambio de ciudad, un duelo o simplemente porque no quieres preocupar a tu familia. La soledad emocional es una señal de que necesitas ser escuchado, no un defecto personal.",
        ],
      },
      {
        h2: "Opciones gratuitas para hablar hoy en Colombia",
        list: [
          "Sesión de escucha de 30 minutos, anónima y gratuita con Desahogo Pro (voluntaria, no clínica).",
          "Línea 106: orientación en salud mental gratuita, confidencial y 24 horas.",
          "Línea 123: emergencias y riesgo para la vida.",
          "Escuchaderos y líneas locales de tu ciudad (por ejemplo, la Línea Amiga Saludable en Medellín, (604) 444 44 48).",
        ],
      },
      {
        h2: "Pequeños pasos para reconectar",
        list: [
          "Escribe a una sola persona y cuéntale algo pequeño, sin pedir nada.",
          "Únete a una actividad con rutina: deporte, voluntariado, grupo de estudio.",
          "Sal a un espacio público a diario, aunque sea 15 minutos.",
          "Lleva un diario emocional para ordenar lo que sientes.",
        ],
      },
      {
        h2: "Cuándo es una señal de alerta",
        paragraphs: [
          "Si la soledad viene con desesperanza, ganas de desaparecer o pensamientos de hacerte daño, no esperes: llama ya a la Línea 106 o al 123. Mereces apoyo inmediato.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Con quién puedo hablar si me siento solo y no tengo dinero para terapia?",
        a: "Puedes usar servicios gratuitos como la Línea 106, los escuchaderos de tu ciudad o una sesión de escucha voluntaria de 30 minutos en Desahogo Pro. También puedes solicitar psicología por tu EPS.",
      },
      {
        q: "¿Hablar con un desconocido sirve?",
        a: "Sí. Muchas personas encuentran más fácil hablar con alguien ajeno a su entorno porque no temen decepcionar ni ser juzgadas. La escucha atenta ayuda a ordenar emociones.",
      },
    ],
    related: ["lineas-de-ayuda-salud-mental-colombia", "como-dejar-de-sobrepensar"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
  {
    slug: "psicologo-gratis-en-colombia",
    title: "Psicólogo gratis en Colombia: 5 opciones reales para recibir ayuda",
    metaTitle: "Psicólogo gratis en Colombia: 5 opciones reales",
    description:
      "Cómo acceder a atención psicológica gratis o de bajo costo en Colombia: EPS, consultorios universitarios, líneas de ayuda y escucha voluntaria.",
    answer:
      "En Colombia puedes acceder a ayuda psicológica sin pagar por varias vías: solicitando psicología a tu EPS, en consultorios de psicología de universidades, en líneas como la 106, en escuchaderos comunitarios y en espacios de escucha voluntaria como Desahogo Pro, que no reemplaza la terapia clínica.",
    sections: [
      {
        h2: "1. Tu EPS o el régimen subsidiado",
        paragraphs: [
          "Si estás afiliado, puedes solicitar una cita de psicología o de medicina general que te remita a salud mental. Las citas pueden tardar; pide siempre la orden por escrito y consulta con tu EPS los tiempos de atención.",
        ],
      },
      {
        h2: "2. Consultorios de psicología de universidades",
        paragraphs: [
          "Muchas universidades con programa de psicología ofrecen atención a la comunidad a bajo costo o gratuita, con estudiantes en práctica bajo supervisión. Pregunta en las facultades de tu ciudad.",
        ],
      },
      {
        h2: "3. Líneas de orientación gratuitas",
        paragraphs: [
          "La Línea 106 ofrece orientación en salud mental gratuita y confidencial las 24 horas. En emergencias, marca el 123.",
        ],
      },
      {
        h2: "4. Escuchaderos y programas municipales",
        paragraphs: [
          "Algunas ciudades, como Medellín, cuentan con puntos de escucha comunitaria y líneas locales. Consulta la secretaría de salud de tu municipio.",
        ],
      },
      {
        h2: "5. Escucha voluntaria: Desahogo Pro",
        paragraphs: [
          "Desahogo Pro ofrece 30 minutos de escucha activa, anónima y gratuita. Es un espacio voluntario y humanitario: quien escucha no es psicólogo ni psiquiatra y no hace diagnósticos ni tratamientos. Sirve como primer respiro mientras accedes a atención profesional.",
        ],
      },
      {
        h2: "Cuándo necesitas atención clínica",
        paragraphs: [
          "Si hay síntomas persistentes (tristeza profunda, ataques de pánico frecuentes, insomnio prolongado), consumo problemático o ideas de hacerte daño, busca atención profesional. En peligro inmediato, llama al 123 o a la Línea 106.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Desahogo Pro es terapia psicológica?",
        a: "No. Es un servicio voluntario de escucha activa; no es psicología clínica ni psiquiatría, no diagnostica ni prescribe medicamentos. Te orientamos hacia las rutas profesionales cuando lo necesitas.",
      },
      {
        q: "¿Puedo pedir psicología por mi EPS?",
        a: "Sí, puedes solicitar una cita por tu EPS. Si tarda demasiado, puedes dejar constancia de tu solicitud y complementar con líneas gratuitas o consultorios universitarios.",
      },
    ],
    related: ["lineas-de-ayuda-salud-mental-colombia", "no-tengo-con-quien-hablar"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
  {
    slug: "como-superar-una-ruptura-amorosa",
    title: "Cómo superar una ruptura amorosa: guía para sobrellevar el dolor",
    metaTitle: "Cómo superar una ruptura amorosa: guía para el dolor",
    description:
      "Consejos prácticos para atravesar una ruptura amorosa: validar tu dolor, poner límites, cuidar tu rutina y dónde hablar gratis en Colombia.",
    answer:
      "Superar una ruptura lleva tiempo y no es lineal. Permítete sentir, evita el contacto constante con tu ex durante unas semanas, mantén rutinas básicas de sueño y comida, y habla con alguien que te escuche sin juzgar. Si el dolor te desborda o piensas en hacerte daño, pide ayuda de inmediato.",
    sections: [
      {
        h2: "Es normal sentirte así",
        paragraphs: [
          "Tristeza, rabia, vacío, falta de apetito o dificultad para dormir son reacciones comunes ante una ruptura. Es un duelo, y cada persona lo vive a su ritmo.",
        ],
      },
      {
        h2: "Qué puedes hacer esta semana",
        list: [
          "Permítete llorar y nombrar lo que sientes en lugar de reprimirlo.",
          "Reduce el contacto y el «stalkeo» en redes durante un tiempo.",
          "Cuida lo básico: dormir, comer, moverte y salir al sol.",
          "Evita decisiones grandes en los primeros días.",
          "Habla de lo que sientes: con un amigo, con una línea de apoyo o en una sesión de escucha.",
        ],
      },
      {
        h2: "Cuando tus amigos ya se cansaron de escuchar",
        paragraphs: [
          "Es común sentir que ya agotaste a tu círculo cercano. Un espacio de escucha anónimo, como los 30 minutos gratuitos de Desahogo Pro, te permite desahogarte sin sentir que molestas.",
        ],
      },
      {
        h2: "Señales para pedir ayuda profesional",
        paragraphs: [
          "Si pasadas varias semanas no puedes funcionar con normalidad, sientes desesperanza o tienes pensamientos de hacerte daño, acude a un profesional o llama a la Línea 106 (24 horas) o al 123.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Cuánto tarda en superarse una ruptura?",
        a: "No hay un plazo fijo; depende de la relación y de tu situación. Lo importante es que con el tiempo el dolor vaya disminuyendo. Si no mejora o empeora, consulta a un profesional.",
      },
      {
        q: "¿Es bueno hablar con un desconocido sobre una ruptura?",
        a: "Puede ser muy útil: sin temor a ser juzgado ni a cansar a nadie, es más fácil expresar lo que sientes y ordenar tus ideas.",
      },
    ],
    related: ["no-tengo-con-quien-hablar", "como-dejar-de-sobrepensar"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
  {
    slug: "estres-laboral-y-agotamiento-que-hacer",
    title: "Estrés laboral y agotamiento (burnout): qué hacer cuando ya no das más",
    metaTitle: "Estrés laboral y burnout: qué hacer cuando ya no das más",
    description:
      "Señales de estrés laboral y burnout, qué hacer para recuperarte y cuándo pedir ayuda. Orientación y escucha gratuita en Colombia.",
    answer:
      "Si sientes agotamiento constante, desmotivación y cinismo hacia tu trabajo, puede ser burnout. Empieza por poner límites de horario, descansar de verdad, priorizar tareas y hablar de lo que te pasa con alguien. Si afecta tu salud o tu ánimo de forma persistente, consulta a un profesional.",
    sections: [
      {
        h2: "Señales de estrés laboral y burnout",
        list: [
          "Cansancio que no se quita con el descanso.",
          "Desmotivación, irritabilidad o sensación de vacío frente al trabajo.",
          "Dificultad para concentrarte y mayor número de errores.",
          "Dolores de cabeza, problemas de sueño o tensión muscular.",
          "Ganas de desconectarte de todo o de renunciar.",
        ],
      },
      {
        h2: "Qué hacer para recuperarte",
        list: [
          "Define horarios: desconéctate del trabajo al terminar la jornada.",
          "Prioriza: elige 2 o 3 tareas clave al día.",
          "Pide ayuda o redistribuye carga cuando sea posible.",
          "Programa pausas reales y al menos un espacio semanal para ti.",
          "Verbaliza lo que sientes con alguien de confianza o en un espacio de escucha.",
        ],
      },
      {
        h2: "Cuándo pedir ayuda profesional",
        paragraphs: [
          "Si el agotamiento dura semanas, aparecen síntomas físicos intensos, ansiedad o tristeza profunda, consulta a tu EPS o a tu ARL, que pueden orientarte sobre atención en salud mental relacionada con el trabajo. Ante ideas de hacerte daño, llama a la Línea 106 o al 123.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Qué diferencia hay entre estrés y burnout?",
        a: "El estrés suele sentirse como exceso de demandas y tensión; el burnout es un estado de agotamiento prolongado con desmotivación y distanciamiento del trabajo. Si dudas, conviene que lo evalúe un profesional.",
      },
      {
        q: "¿Dónde puedo hablar gratis sobre mi estrés laboral?",
        a: "Puedes reservar 30 minutos de escucha gratuita en Desahogo Pro o llamar a la Línea 106 para orientación en salud mental.",
      },
    ],
    related: ["como-dejar-de-sobrepensar", "psicologo-gratis-en-colombia"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
  {
    slug: "lineas-de-ayuda-salud-mental-colombia",
    title: "Líneas de ayuda de salud mental en Colombia: teléfonos gratuitos",
    metaTitle: "Líneas de ayuda de salud mental en Colombia (gratis)",
    description:
      "Directorio de líneas gratuitas de apoyo emocional y salud mental en Colombia: Línea 106, 123, Línea Púrpura, Línea Calma y escuchaderos en Medellín.",
    answer:
      "En Colombia puedes llamar gratis a la Línea 106 para orientación en salud mental las 24 horas, al 123 en emergencias, a la Línea Púrpura Distrital (01 8000 112 137) si eres mujer, a la Línea Calma (01 8000 423 614) si eres hombre, o a la Línea Amiga Saludable de Medellín, (604) 444 44 48.",
    sections: [
      {
        h2: "Líneas principales",
        list: [
          "Línea 106: orientación en salud mental gratuita y confidencial, 24 horas. En Bogotá también por WhatsApp: 300 754 8933.",
          "Línea 123: emergencias, riesgo para la vida o urgencia médica.",
          "Línea Púrpura Distrital: orientación para mujeres, 01 8000 112 137.",
          "Línea Calma: escucha para hombres, 01 8000 423 614.",
          "Línea Amiga Saludable (Medellín): (604) 444 44 48.",
        ],
      },
      {
        h2: "Cuándo llamar a cada una",
        paragraphs: [
          "Llama al 123 si hay peligro inmediato para tu vida o la de otra persona. Usa la Línea 106 si estás en crisis emocional, tienes pensamientos de hacerte daño o simplemente necesitas orientación. Para una conversación tranquila fuera de una urgencia, puedes reservar una sesión de escucha gratuita de 30 minutos en Desahogo Pro.",
        ],
      },
      {
        h2: "Importante",
        paragraphs: [
          "Los números y horarios pueden cambiar. Verifica siempre en los canales oficiales de tu ciudad o del Ministerio de Salud. Desahogo Pro no es un servicio de emergencias.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿La Línea 106 es gratuita?",
        a: "Sí. Es un servicio gratuito y confidencial de orientación en salud mental que funciona las 24 horas.",
      },
      {
        q: "¿A quién llamo si hay riesgo inmediato de suicidio?",
        a: "Llama de inmediato al 123 o a la Línea 106. Si puedes, avisa a alguien cercano y no te quedes solo.",
      },
    ],
    related: ["no-tengo-con-quien-hablar", "psicologo-gratis-en-colombia"],
    published: PUBLISHED,
    modified: PUBLISHED,
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
