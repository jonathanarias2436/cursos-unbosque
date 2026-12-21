export type ContenidoSeccion = {
  titulo: string;
  parrafos: string[];
  elementos?: string[];
};

export type PreguntaCuestionario = {
  id: string;
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: string;
  nota: string;
};

export type ConfiguracionModulo = {
  titulo: string;
  contenido: ContenidoSeccion[];
  preguntas: PreguntaCuestionario[];
};

export const contenidoModulo: ContenidoSeccion[] = [
  {
    titulo: "1. Glosario",
    parrafos: [
      "La política utiliza conceptos comunes para orientar la gestión del talento humano administrativo.",
    ],
    elementos: [
      "Gestión basada en evidencia: decisiones sustentadas en información, indicadores, resultados y evidencias objetivas.",
      "Gestión del Talento Humano: políticas, modelos, procesos, procedimientos e instrumentos que acompañan el ciclo de vida laboral.",
      "Modelo Institucional: marco que articula la planeación institucional, el talento humano y los componentes de gestión.",
      "Planeación institucional: instrumentos que definen el direccionamiento estratégico y orientan el desarrollo institucional.",
      "Capacidades organizacionales: conocimientos, habilidades, liderazgo, cultura, procesos, tecnología y mecanismos que permiten cumplir la misión.",
    ],
  },
  {
    titulo: "2. Introducción",
    parrafos: [
      "El Consejo Directivo actualizó el Proyecto Educativo Institucional mediante el Acuerdo n.º 18257 de 2025. El nuevo PEI propone un modelo educativo centrado en el aprendizaje del estudiante, la formación integral, la innovación, la transferencia del conocimiento, la responsabilidad social y la sostenibilidad.",
      "La actualización de esta política responde al fortalecimiento del PEI, la evolución del Modelo de Gestión Institucional y la necesidad de articular la gestión del talento humano con la estrategia, la calidad y el desarrollo integral de los colaboradores.",
      "La Universidad reconoce el talento humano como uno de los pilares para cumplir su misión. La política promueve entornos laborales saludables, inclusivos y colaborativos que favorecen la calidad de vida, el aprendizaje continuo, la innovación, el compromiso y el sentido de pertenencia.",
    ],
  },
  {
    titulo: "3. Normatividad institucional",
    parrafos: [
      "La política se articula con el PEI, el Modelo de Gestión Institucional, el Plan de Desarrollo, la Política de Planeación y Prospectiva, la Política de Aseguramiento de la Calidad, el Reglamento General, el Reglamento de Trabajo y las demás disposiciones relacionadas con la gestión del talento humano.",
      "Esta articulación busca coherencia entre la planeación, la calidad, los procesos institucionales y las capacidades necesarias para ejecutar la estrategia.",
    ],
  },
  {
    titulo: "4. Objetivo general",
    parrafos: [
      "Establecer los lineamientos estratégicos que orientan la gestión integral del talento humano administrativo, articulando el desarrollo de los colaboradores con el fortalecimiento de las capacidades organizacionales necesarias para cumplir la misión y ejecutar la estrategia institucional.",
    ],
    elementos: [
      "Fortalecer la planeación estratégica del talento.",
      "Promover atracción, selección y vinculación con capacidades, competencias y valores adecuados.",
      "Consolidar la inducción e integración organizacional.",
      "Impulsar el aprendizaje continuo, la gestión del conocimiento y el desarrollo de competencias.",
      "Promover una gestión del desempeño basada en retroalimentación y evidencia.",
      "Fortalecer bienestar, calidad de vida, clima organizacional y experiencia del colaborador.",
      "Integrar innovación, transformación digital y analítica del talento humano.",
      "Gestionar retiros y desvinculaciones con respeto, transferencia de conocimiento y aprendizaje.",
    ],
  },
  {
    titulo: "5. Alcance",
    parrafos: [
      "La política establece principios, enfoques y lineamientos para el Modelo Institucional de Gestión del Talento Humano Administrativo, en coherencia con el PEI, el enfoque biopsicosocial y cultural, la estrategia institucional y los instrumentos de direccionamiento.",
      "Aplica a todos los colaboradores que desempeñen funciones administrativas, independientemente de su modalidad de vinculación, y comprende todas las etapas del ciclo de gestión.",
    ],
  },
  {
    titulo: "6. Principios",
    parrafos: [
      "Los principios orientan la formulación de estrategias, la toma de decisiones y el desarrollo de los componentes del sistema.",
    ],
    elementos: [
      "Desarrollo integral: reconoce al colaborador como ser integral, sujeto de derechos, capacidades y potencialidades.",
      "Cultura de vida, bienestar y sentido: promueve entornos seguros, inclusivos y sostenibles.",
      "Equidad, inclusión y transparencia: utiliza criterios objetivos, verificables y transparentes.",
      "Reconocimiento y desarrollo: valora la contribución, el desempeño y el crecimiento.",
      "Corresponsabilidad: Universidad, líderes y colaboradores participan activamente.",
      "Ética y servicio: integridad, respeto, responsabilidad, confidencialidad y vocación de servicio.",
      "Trabajo colaborativo: cooperación, articulación interdisciplinaria y construcción conjunta.",
      "Adaptabilidad e innovación: aprendizaje permanente y respuesta ágil al cambio.",
      "Gestión basada en evidencia: decisiones sustentadas en información, indicadores y resultados.",
    ],
  },
  {
    titulo: "7. Modelo Institucional",
    parrafos: [
      "El modelo articula la planeación institucional, los colaboradores y los componentes de gestión para fortalecer las capacidades organizacionales necesarias para cumplir la misión y ejecutar la estrategia.",
      "Las personas están en el centro del modelo. Sus conocimientos, habilidades, experiencia, liderazgo y capacidad de aprendizaje contribuyen al fortalecimiento de capacidades, la mejora de procesos y la respuesta frente a las necesidades de la comunidad universitaria.",
      "El ciclo incluye planeación del talento, desarrollo del talento, gestión del desempeño, liderazgo, bienestar y experiencia, compensación y reconocimiento, movilidad y desarrollo profesional, y analítica del talento humano.",
    ],
  },
  {
    titulo: "8. Capacidades organizacionales",
    parrafos: [
      "Las capacidades organizacionales son un referente dinámico que debe revisarse conforme cambien la estrategia, el entorno y las necesidades institucionales.",
      "Se configuran mediante la interacción entre colaboradores, líderes, cultura, conocimiento, procesos, estructura, tecnología y mecanismos de coordinación.",
    ],
    elementos: [
      "Estratégicas: transformación educativa y digital, innovación, sostenibilidad, internacionalización, relacionamiento estratégico, adaptación y gestión del cambio.",
      "Funcionales: planeación, calidad, gestión por procesos, arquitectura organizacional, talento humano, conocimiento, analítica, servicio y cumplimiento normativo.",
      "Transversales: liderazgo, trabajo colaborativo, ética, comunicación, servicio, aprendizaje continuo, pensamiento analítico, adaptabilidad y orientación digital.",
    ],
  },
  {
    titulo: "9. Desarrollo del modelo",
    parrafos: [
      "Los componentes del modelo representan los ámbitos de gestión a lo largo del ciclo de vida laboral. No funcionan como procesos aislados: operan de manera articulada, comparten información y se retroalimentan permanentemente.",
      "La planeación estratégica identifica y proyecta las necesidades de colaboradores y cargos. Las solicitudes se analizan en el Comité de Cargos, que evalúa coherencia institucional, viabilidad técnica, organizacional y presupuestal.",
      "La atracción busca candidatos acordes con el perfil y las necesidades presentes y futuras. Se orienta por transparencia, objetividad, equidad, inclusión e igualdad de oportunidades.",
      "La selección evalúa correspondencia entre el candidato, el perfil del cargo, las responsabilidades, las necesidades de la unidad y los principios institucionales.",
    ],
  },
  {
    titulo: "10. Vinculación, inducción y compensación",
    parrafos: [
      "La vinculación formaliza el ingreso después de la selección y garantiza requisitos legales, administrativos e institucionales. Incluye contratación, afiliaciones al Sistema de Seguridad Social Integral y condiciones para el ingreso.",
      "La inducción acompaña el ingreso, facilita el conocimiento de la Institución y promueve la comprensión del cargo. Combina estrategias virtuales y presenciales; la inducción al cargo corresponde al jefe inmediato con apoyo de Talento Humano.",
      "La compensación reconoce la remuneración salarial según la estructura organizacional, los cargos, perfiles, responsabilidades, categorías y escalas salariales. El Consejo Directivo define anualmente el porcentaje de incremento.",
    ],
  },
  {
    titulo: "11. Desarrollo, desempeño y bienestar",
    parrafos: [
      "El desarrollo fortalece conocimientos, habilidades y capacidades mediante aprendizaje continuo y gestión del conocimiento. Incluye formación institucional, desarrollo académico y disciplinar, y desarrollo de carrera.",
      "La gestión del desempeño define expectativas, acompaña, realiza seguimiento, valora y retroalimenta la contribución. Se apoya en información, indicadores y evidencia organizacional.",
      "El bienestar y la experiencia del colaborador buscan entornos respetuosos, inclusivos y colaborativos. El Portafolio Institucional de Beneficios fortalece bienestar, desarrollo, flexibilidad y calidad de vida.",
    ],
  },
  {
    titulo: "12. Seguridad, retiro y liderazgo",
    parrafos: [
      "El SG-SST promueve la prevención de riesgos, la cultura del autocuidado y el mejoramiento continuo de las condiciones de trabajo. Es una responsabilidad compartida entre la Universidad y sus colaboradores.",
      "El retiro se gestiona de forma organizada y respetuosa. Incluye entrevista de retiro, entrega del cargo, empalme, transferencia de conocimiento, devolución de recursos, cierre de accesos, paz y salvo y liquidación.",
      "El liderazgo hace posible la implementación del modelo mediante decisiones, gestión de equipos y relaciones cotidianas. Los líderes son corresponsables del desarrollo, la gestión del desempeño, el aprendizaje, el bienestar y la cultura institucional.",
    ],
  },
  {
    titulo: "13. Evaluación y mejora continua",
    parrafos: [
      "La Universidad realiza seguimiento, evaluación y actualización periódica del modelo para fortalecer su pertinencia, efectividad y contribución a la misión.",
      "La Dirección de Talento Humano define indicadores de gestión; se integra retroalimentación multiactor; los resultados se articulan con el Sistema Institucional de Aseguramiento de la Calidad; y la política se revisa periódicamente.",
      "Los hallazgos se convierten en planes de acción y ajustes a componentes, instrumentos, procesos y procedimientos, promoviendo un ciclo permanente de aprendizaje organizacional.",
    ],
  },
];

export const preguntasCuestionario: PreguntaCuestionario[] = [
  {
    id: "p1",
    pregunta: "¿Cuál es el propósito principal de la política?",
    opciones: [
      "Establecer lineamientos para gestionar integralmente el talento humano administrativo.",
      "Regular únicamente la contratación de personal académico.",
      "Sustituir el Reglamento Interno de Trabajo.",
    ],
    respuestaCorrecta:
      "Establecer lineamientos para gestionar integralmente el talento humano administrativo.",
    nota:
      "La política orienta la gestión integral del talento humano administrativo y su articulación con la estrategia institucional.",
  },
  {
    id: "p2",
    pregunta: "¿A quiénes aplica la política?",
    opciones: [
      "A todos los colaboradores administrativos, sin importar su modalidad de vinculación.",
      "Solo a colaboradores de planta.",
      "Solo a directivos y jefes.",
    ],
    respuestaCorrecta:
      "A todos los colaboradores administrativos, sin importar su modalidad de vinculación.",
    nota:
      "El alcance incluye todas las modalidades de vinculación y todas las etapas del ciclo de gestión.",
  },
  {
    id: "p3",
    pregunta: "¿Qué significa gestión basada en evidencia?",
    opciones: [
      "Tomar decisiones con información, indicadores, resultados y evidencias objetivas.",
      "Tomar decisiones solo por experiencia personal.",
      "Tomar decisiones sin analizar información.",
    ],
    respuestaCorrecta:
      "Tomar decisiones con información, indicadores, resultados y evidencias objetivas.",
    nota:
      "La gestión basada en evidencia favorece objetividad, aprendizaje institucional y mejora continua.",
  },
  {
    id: "p4",
    pregunta: "¿Cuál es el centro del Modelo Institucional?",
    opciones: ["Las personas.", "Los indicadores.", "Los edificios."],
    respuestaCorrecta: "Las personas.",
    nota:
      "El modelo ubica a las personas en el centro porque hacen posible el desarrollo institucional.",
  },
  {
    id: "p5",
    pregunta: "¿Cuáles son los tres ámbitos de capacidades organizacionales?",
    opciones: [
      "Estratégicas, funcionales y transversales.",
      "Financieras, jurídicas y comerciales.",
      "Académicas, deportivas y culturales.",
    ],
    respuestaCorrecta: "Estratégicas, funcionales y transversales.",
    nota:
      "Las capacidades se agrupan en estratégicas, funcionales y transversales.",
  },
  {
    id: "p6",
    pregunta: "¿Quiénes participan en la implementación del modelo?",
    opciones: [
      "La Universidad, Talento Humano, líderes y colaboradores.",
      "Solo la Dirección de Talento Humano.",
      "Solo los colaboradores nuevos.",
    ],
    respuestaCorrecta:
      "La Universidad, Talento Humano, líderes y colaboradores.",
    nota:
      "La implementación es una responsabilidad compartida entre la Universidad, Talento Humano, líderes y colaboradores.",
  },
  {
    id: "p7",
    pregunta: "¿Qué busca la planeación estratégica del talento?",
    opciones: [
      "Proyectar las necesidades de colaboradores y cargos.",
      "Definir solo el salario anual.",
      "Eliminar los procesos de selección.",
    ],
    respuestaCorrecta:
      "Proyectar las necesidades de colaboradores y cargos.",
    nota:
      "La planeación identifica necesidades presentes y futuras para cumplir la misión y ejecutar la estrategia.",
  },
  {
    id: "p8",
    pregunta: "¿Qué instancia analiza las solicitudes de talento?",
    opciones: [
      "El Comité de Cargos.",
      "El Comité de Convivencia.",
      "El Consejo Estudiantil.",
    ],
    respuestaCorrecta: "El Comité de Cargos.",
    nota:
      "El Comité de Cargos evalúa coherencia, viabilidad técnica, organizacional y presupuestal.",
  },
  {
    id: "p9",
    pregunta: "¿Qué criterios orientan la atracción del talento?",
    opciones: [
      "Transparencia, objetividad, equidad, inclusión e igualdad de oportunidades.",
      "Preferencia personal y confidencialidad absoluta.",
      "Selección aleatoria sin perfil.",
    ],
    respuestaCorrecta:
      "Transparencia, objetividad, equidad, inclusión e igualdad de oportunidades.",
    nota:
      "La atracción se orienta por criterios de transparencia, objetividad, equidad, inclusión e igualdad de oportunidades.",
  },
  {
    id: "p10",
    pregunta: "¿Qué busca la selección del talento?",
    opciones: [
      "Elegir a quienes mejor corresponden con el perfil y los principios institucionales.",
      "Elegir al candidato con mayor antigüedad.",
      "Elegir sin evaluar responsabilidades ni competencias.",
    ],
    respuestaCorrecta:
      "Elegir a quienes mejor corresponden con el perfil y los principios institucionales.",
    nota:
      "La selección evalúa conocimientos, experiencia, competencias, valores y correspondencia con el cargo.",
  },
  {
    id: "p11",
    pregunta: "¿Qué garantiza la vinculación y contratación?",
    opciones: [
      "El cumplimiento de requisitos legales, administrativos e institucionales.",
      "La eliminación de afiliaciones de seguridad social.",
      "La contratación sin aprobación.",
    ],
    respuestaCorrecta:
      "El cumplimiento de requisitos legales, administrativos e institucionales.",
    nota:
      "La vinculación formaliza el ingreso y garantiza requisitos legales, administrativos e institucionales.",
  },
  {
    id: "p12",
    pregunta: "¿Quién lidera la inducción al cargo?",
    opciones: [
      "El jefe inmediato, con acompañamiento de Talento Humano.",
      "El colaborador nuevo sin apoyo.",
      "La unidad financiera.",
    ],
    respuestaCorrecta:
      "El jefe inmediato, con acompañamiento de Talento Humano.",
    nota:
      "La inducción al cargo es responsabilidad del jefe inmediato y cuenta con acompañamiento de Talento Humano.",
  },
  {
    id: "p13",
    pregunta: "¿Qué establece la compensación?",
    opciones: [
      "Las condiciones de remuneración según estructura y categorías institucionales.",
      "Solo las vacaciones del colaborador.",
      "Las responsabilidades de las unidades académicas.",
    ],
    respuestaCorrecta:
      "Las condiciones de remuneración según estructura y categorías institucionales.",
    nota:
      "La compensación se determina con criterios objetivos y según la estructura de cargos y escalas salariales.",
  },
  {
    id: "p14",
    pregunta: "¿Cuál es el propósito del desarrollo del talento?",
    opciones: [
      "Fortalecer conocimientos, habilidades y capacidades mediante aprendizaje continuo.",
      "Limitar el crecimiento profesional.",
      "Reemplazar la formación por evaluación.",
    ],
    respuestaCorrecta:
      "Fortalecer conocimientos, habilidades y capacidades mediante aprendizaje continuo.",
    nota:
      "El desarrollo promueve aprendizaje continuo, gestión del conocimiento y crecimiento profesional.",
  },
  {
    id: "p15",
    pregunta: "¿Qué incluye el desarrollo de carrera?",
    opciones: [
      "Movilidad interna, promoción y ascenso con criterios de mérito.",
      "Cambios de cargo sin evaluación.",
      "Solo formación académica.",
    ],
    respuestaCorrecta:
      "Movilidad interna, promoción y ascenso con criterios de mérito.",
    nota:
      "El desarrollo de carrera se fundamenta en mérito, objetividad, transparencia e igualdad de oportunidades.",
  },
  {
    id: "p16",
    pregunta: "¿Qué busca la gestión del desempeño?",
    opciones: [
      "Alinear el desempeño con objetivos, prioridades y estrategia.",
      "Calificar sin retroalimentación.",
      "Eliminar el acompañamiento del jefe.",
    ],
    respuestaCorrecta:
      "Alinear el desempeño con objetivos, prioridades y estrategia.",
    nota:
      "La gestión del desempeño incluye definición de expectativas, seguimiento, valoración y retroalimentación.",
  },
  {
    id: "p17",
    pregunta: "¿Qué fortalece el componente de bienestar?",
    opciones: [
      "Bienestar integral, calidad de vida y experiencia positiva.",
      "Solo la remuneración.",
      "Solo la capacitación técnica.",
    ],
    respuestaCorrecta:
      "Bienestar integral, calidad de vida y experiencia positiva.",
    nota:
      "El bienestar busca entornos respetuosos, inclusivos y colaborativos durante la relación laboral.",
  },
  {
    id: "p18",
    pregunta: "¿Qué promueve el SG-SST?",
    opciones: [
      "Prevención de riesgos y mejoramiento continuo de las condiciones de trabajo.",
      "Eliminación de controles de seguridad.",
      "Trabajo sin seguimiento de riesgos.",
    ],
    respuestaCorrecta:
      "Prevención de riesgos y mejoramiento continuo de las condiciones de trabajo.",
    nota:
      "El SG-SST fortalece prevención, cultura del autocuidado y ambientes seguros y saludables.",
  },
  {
    id: "p19",
    pregunta: "¿Qué incluye el proceso de retiro?",
    opciones: [
      "Entrevista, entrega del cargo, empalme y transferencia de conocimiento.",
      "Solo la devolución del equipo.",
      "Cierre inmediato sin análisis.",
    ],
    respuestaCorrecta:
      "Entrevista, entrega del cargo, empalme y transferencia de conocimiento.",
    nota:
      "El retiro incluye acciones organizadas para continuidad, transferencia de conocimiento y cierre respetuoso.",
  },
  {
    id: "p20",
    pregunta: "¿Qué garantiza la evaluación y mejora continua?",
    opciones: [
      "Mantener la política vigente, pertinente y alineada con la Universidad.",
      "Evitar cualquier actualización.",
      "Suspender el seguimiento de indicadores.",
    ],
    respuestaCorrecta:
      "Mantener la política vigente, pertinente y alineada con la Universidad.",
    nota:
      "El seguimiento, la evaluación y la actualización periódica fortalecen pertinencia, efectividad y alineación institucional.",
  },
];

export const configuracionModuloTalentoHumano: ConfiguracionModulo = {
  titulo: "Política de Gestión del Talento Humano Administrativo 2026",
  contenido: contenidoModulo,
  preguntas: preguntasCuestionario,
};
