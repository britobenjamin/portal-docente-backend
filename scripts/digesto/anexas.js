// Leyes que NO están en el Digesto 2015 ("LEYES ANEXAS" que pasó ATEP:
// PORTAL-DOCENTE-INFO/2/LEYES ANEXAS/LEYES). generar-demo.js las suma a la sección Leyes.
//
// Los PDFs ya están en leyes-frontend/public/leyes-anexas/ (copiados a mano el 2026-12-17;
// los 3 .docx se pasaron a PDF con Word). Cada ley tiene su texto y, si existe, el
// resumen hecho por el equipo de ATEP. Las reseñas de acá resumen esos resúmenes.
//
// OJO con los .docx originales: "LEY 27.764 … Niñez con Cáncer" es en realidad la Ley 27.674 y
// "LEY 27674 Cuidados Paliativos" es la Ley 27.678 (se cargan con el número correcto).

const T = ['Todos los niveles'];
const DIR = '/leyes-anexas';

/** Documentos extra que se muestran en la ficha de la norma. */
const resumenATEP = (archivo) => ({ titulo: 'Resumen elaborado por ATEP', url: `${DIR}/${archivo}` });

export const LEYES_ANEXAS = [
  {
    tipo: 'ley',
    numero: '9897',
    fecha: '2025-06-26',
    titulo: 'Desconexión digital docente',
    pdf: 'ley-9897.pdf',
    resumen:
      'Reconoce el derecho de los docentes del primer grado del escalafón (gestión estatal y privada) a no responder mensajes, llamadas ni pedidos laborales desde 1 hora después de terminar la jornada hasta 1 hora antes del turno siguiente, salvo urgencias acreditadas. Las escuelas debían incorporarlo a sus reglamentos y acuerdos de convivencia en 90 días. No alcanza a cargos directivos.',
    categorias: ['Organización escolar', 'Convivencia y evaluación'],
    niveles: T,
    palabras_clave: ['desconexión digital', 'whatsapp', 'horario', 'descanso', 'salud mental', 'mensajes'],
    anexos: [resumenATEP('ley-9897-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '9986',
    fecha: '2026-06-18',
    titulo: 'Acceso al cargo de Supervisor Docente (modifica el Estatuto, arts. 37, 38 y 43)',
    pdf: 'ley-9986.pdf',
    resumen:
      'Modifica el Estatuto del Docente para cubrir los cargos de Supervisor en tres etapas: un primer llamado con 15 años de antigüedad en el nivel y 3 como titular en el cargo inmediato inferior; si queda desierto, un segundo con 12 años y 3 en el cargo directivo en cualquier carácter; y, si aún no hay titulares, la designación interina de directivos interinos por el Ministerio.',
    categorias: ['Estatuto', 'Concursos'],
    niveles: T,
    palabras_clave: ['supervisor', 'ascenso', 'estatuto docente', 'antigüedad', 'director', 'interino', '3470'],
    anexos: [resumenATEP('ley-9986-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '10007',
    fecha: '2026-09-30',
    titulo: 'Régimen especial de permuta de cargos u horas cátedra para docentes interinos',
    pdf: 'ley-10007.pdf',
    resumen:
      'Permuta excepcional y por única vez entre docentes interinos de cargos u horas de igual denominación y jerarquía, de mutuo acuerdo, para concentrar horas o acercarse al domicilio, sin perder estabilidad, antigüedad ni puntaje. Solicitudes hasta el 30/11/2026, dictamen de Junta hasta fin de diciembre y toma de posesión el 01/02/2027. Reglamentada por la Resolución 2899/5 (MEd) 2026.',
    categorias: ['Traslados'],
    niveles: T,
    palabras_clave: ['permuta', 'interinos', 'horas cátedra', 'concentración horaria', 'junta de clasificación'],
    anexos: [
      resumenATEP('ley-10007-resumen.pdf'),
      { titulo: 'Resolución N° 2899/5 (MEd) 2026 — Régimen especial de permutas', url: `${DIR}/resolucion-2899-5-med-2026.pdf` },
    ],
  },
  {
    tipo: 'ley',
    numero: '9254',
    fecha: '2020-05-27',
    titulo: 'Licencias especiales y asignación para agentes públicos con familiar con discapacidad a cargo',
    pdf: 'ley-9254.pdf',
    resumen:
      'Reemplaza a la Ley 5.806. Para agentes públicos con un hijo, cónyuge, conviviente o persona a cargo con discapacidad: licencia con goce de 90 días por año (180 si el tratamiento es fuera de la provincia), una asignación anual del 50 % o 100 % de los haberes y un permiso de 1 a 2 horas diarias. No descuenta la licencia anual ordinaria.',
    categorias: ['Licencias', 'Salario'],
    niveles: T,
    palabras_clave: ['discapacidad', 'familiar a cargo', 'licencia especial', 'asignación', 'franquicia horaria', '5806', 'CUD'],
    anexos: [resumenATEP('ley-9254-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '7463',
    fecha: '2004-11-25',
    titulo: 'Disposiciones generales del sistema educativo: derechos, obligaciones y garantías',
    pdf: 'ley-7463.pdf',
    resumen:
      'Régimen general del sistema educativo provincial anterior a la Ley 8.391: define la educación como bien social y derecho de orden público, fija la obligatoriedad, la estructura de niveles (Inicial, EGB, Polimodal y Superior), los derechos y deberes de alumnos, docentes y familias, y el financiamiento.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['sistema educativo', 'derechos', 'obligaciones', 'comunidad educativa', 'EGB', 'polimodal'],
    anexos: [resumenATEP('ley-7463-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '9575',
    fecha: '2022-04-28',
    titulo: 'Inclusión educativa de personas con discapacidad y necesidades educativas especiales',
    pdf: 'ley-9575.pdf',
    resumen:
      'Reemplaza a la Ley 7.857. Obliga a todas las escuelas, de gestión estatal o privada, a incluir a estudiantes con discapacidad, necesidades educativas especiales, TEA o TGD: no pueden negar la vacante, deben incorporarlo al proyecto institucional y contar con docentes de apoyo convocados según el Estatuto.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['inclusión', 'discapacidad', 'necesidades educativas especiales', 'TEA', 'TGD', 'docente de apoyo', '7857'],
    anexos: [resumenATEP('ley-9575-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '9010',
    fecha: '2017-04-27',
    titulo: 'Agresiones al personal docente y no docente',
    pdf: 'ley-9010.pdf',
    resumen:
      'Ante amenazas o lesiones al personal docente y no docente de escuelas públicas o privadas (y a trabajadores de la salud), o daños a los establecimientos, la policía debe intervenir de oficio, aprehender a los autores y ponerlos a disposición de la fiscalía. Los hechos se tratan como flagrancia.',
    categorias: ['Convivencia y evaluación'],
    niveles: T,
    palabras_clave: ['agresión', 'violencia', 'amenazas', 'lesiones', 'policía', 'flagrancia'],
    anexos: [],
  },
  {
    tipo: 'ley',
    numero: '9291',
    fecha: '2020-08-06',
    titulo: 'Instalación y uso de videocámaras en espacios públicos y privados',
    pdf: 'ley-9291.pdf',
    resumen:
      'Regula la instalación de videocámaras y el tratamiento de imágenes y sonidos en espacios públicos y privados, con el Ministerio de Seguridad como autoridad. Los organismos estatales deben conservar las grabaciones 60 días y los particulares al menos 40, resguardando la privacidad.',
    categorias: ['Otros'],
    niveles: T,
    palabras_clave: ['videocámaras', 'cámaras', 'seguridad', 'imágenes', 'privacidad'],
    anexos: [resumenATEP('ley-9291-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '8277',
    fecha: '2010-03-23',
    titulo: 'Protección del niño y adolescente con cáncer',
    pdf: 'ley-8277.pdf',
    resumen:
      'Crea el sistema provincial de protección de niños y adolescentes con cáncer (hasta los 18 años, y hasta terminar el tratamiento): cobertura del 100 % de medicamentos, nutrición, tratamiento del dolor y apoyo psicológico a la familia, también para afiliados al Subsidio de Salud, y traslados y estadía gratuitos para el paciente y un acompañante.',
    categorias: ['Salud'],
    niveles: T,
    palabras_clave: ['cáncer infantil', 'oncología', 'subsidio de salud', 'siprosa', 'traslados'],
    anexos: [resumenATEP('ley-8277-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '8973',
    fecha: '2016-12-07',
    titulo: 'Octubre, mes de concientización sobre el cáncer de mama',
    pdf: 'ley-8973.pdf',
    resumen:
      'Instituye octubre como mes de concientización, prevención y detección precoz del cáncer de mama en Tucumán, con campañas de difusión de Salud Pública y la iluminación de edificios de color rosa.',
    categorias: ['Salud'],
    niveles: T,
    palabras_clave: ['cáncer de mama', 'octubre', 'prevención', 'concientización'],
    anexos: [resumenATEP('ley-8973-resumen.pdf')],
  },
  {
    tipo: 'ley',
    numero: '9519',
    fecha: '2020-02-20',
    titulo: 'Protección integral de los derechos de las personas mayores',
    pdf: 'ley-9519.pdf',
    resumen:
      'Protege a todas las personas desde los 60 años en Tucumán: trato digno y preferencial, prioridad de atención, permanencia en su hogar con asistencia del Estado a las familias, atención de la salud y denuncia gratuita e inmediata ante maltrato.',
    categorias: ['Salud'],
    niveles: T,
    palabras_clave: ['adultos mayores', 'personas mayores', 'jubilados', 'maltrato', 'derechos'],
    anexos: [resumenATEP('ley-9519-resumen.pdf')],
  },
  {
    tipo: 'ley',
    jurisdiccion: 'nacional',
    numero: '26206',
    fecha: '2006-12-14',
    titulo: 'Ley de Educación Nacional',
    pdf: 'ley-26206.pdf',
    resumen:
      'Marco del sistema educativo argentino que reemplazó a la Ley Federal 24.195: educación obligatoria desde los 5 años hasta terminar la secundaria, cuatro niveles (Inicial, Primaria, Secundaria y Superior) y ocho modalidades (técnica, especial, rural, de adultos, entre otras), y los derechos y deberes de docentes y alumnos.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['educación nacional', 'obligatoriedad', 'niveles', 'modalidades', 'ley federal', '24195'],
    anexos: [resumenATEP('ley-26206-resumen.pdf')],
  },
  {
    tipo: 'ley',
    jurisdiccion: 'nacional',
    numero: '27674',
    fecha: '2022-06-30',
    titulo: 'Régimen de protección integral del niño, niña y adolescente con cáncer',
    pdf: 'ley-27674.pdf',
    resumen:
      'Crea el Programa Nacional de Cuidado Integral del Niño, Niña y Adolescente con Cáncer y reconoce sus derechos: acompañamiento familiar en la internación, información, apoyo psicológico, educación, juego y cuidados paliativos.',
    categorias: ['Salud'],
    niveles: T,
    palabras_clave: ['cáncer infantil', 'ley oncopediátrica', 'derechos', 'cuidados paliativos'],
    anexos: [],
  },
  {
    tipo: 'ley',
    jurisdiccion: 'nacional',
    numero: '27678',
    fecha: '2022-07-05',
    titulo: 'Cuidados paliativos',
    pdf: 'ley-27678.pdf',
    resumen:
      'Asegura el acceso de los pacientes con enfermedades que amenazan o limitan la vida a cuidados paliativos integrales en el ámbito público, privado y de la seguridad social, con acompañamiento a sus familias.',
    categorias: ['Salud'],
    niveles: T,
    palabras_clave: ['cuidados paliativos', 'enfermedad', 'dolor', 'familia'],
    anexos: [],
  },
];

/**
 * Documentos extra para normas que SÍ están en el digesto (clave = número).
 * El digesto las tiene escaneadas; ATEP pasó el texto completo y un resumen.
 */
export const ANEXOS_DIGESTO = {
  '3470': [
    { titulo: 'Texto del Estatuto (versión de ATEP)', url: `${DIR}/ley-3470-texto.pdf` },
    { titulo: 'Resumen por capítulos elaborado por ATEP', url: `${DIR}/ley-3470-resumen.pdf` },
  ],
  '8391': [
    { titulo: 'Texto de la Ley Provincial de Educación (versión de ATEP)', url: `${DIR}/ley-8391-texto.pdf` },
    resumenATEP('ley-8391-resumen.pdf'),
  ],
};

/** Normas del digesto que fueron derogadas por leyes posteriores: se avisa en la reseña. */
export const DEROGACIONES = {
  '5806': 'Derogada por la Ley 9.254 (2020).',
  '7857': 'Derogada por la Ley 9.575 (2022).',
};
