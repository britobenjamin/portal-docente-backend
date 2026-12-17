// Ficha de cada norma del digesto para el portal: reseña breve, categorías, niveles y
// palabras clave para el buscador. Clave = "numero" de normas.json.
// Las reseñas resumen las síntesis preparadas por el equipo de ATEP
// (PORTAL-DOCENTE-INFO/2/1- LEYES, 2- DECRETO, 3- DECRETO ACUERDO y 4- RESOLUCIONES).
// Las del Decreto 4274/1 y el 85/3 (sin síntesis) se redactaron a partir del texto del digesto.

export const CATEGORIAS = [
  'Licencias',
  'Salario',
  'Jubilación',
  'Concursos',
  'Estatuto',
  'Titularizaciones',
  'Calificaciones',
  'Traslados',
  'Convivencia y evaluación',
  'Organización escolar',
  'Salud',
  'Otros',
];
export const NIVELES = ['Inicial', 'Primario', 'Secundario', 'Superior', 'Todos los niveles'];

const T = ['Todos los niveles'];

export const FICHAS = {
  // ───────────── LEYES ─────────────
  '3470': {
    resumen:
      'El Estatuto del Docente de Tucumán (texto consolidado por Ley 8.240). Establece los deberes, derechos, carrera, ingreso, ascensos, traslados, régimen disciplinario y estructura salarial de los docentes que dependen del Gobierno de la Provincia.',
    categorias: ['Estatuto', 'Concursos', 'Traslados'],
    niveles: T,
    palabras_clave: ['estatuto docente', 'derechos', 'deberes', 'carrera docente', 'estabilidad', 'disciplina', '8240'],
  },
  '3780': {
    resumen:
      'Establece que el escalafón por antigüedad en la docencia es compatible con el beneficio similar que corresponde por el desempeño de un cargo administrativo en la provincia.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['antigüedad', 'escalafón', 'cargo administrativo', 'compatibilidad'],
  },
  '4537': {
    resumen:
      'Ley de Procedimiento Administrativo de la Provincia: regula cómo deben tramitarse las actuaciones ante la Administración Pública provincial (centralizada y descentralizada). Se aplica de forma supletoria a los procedimientos especiales, como recursos, plazos y notificaciones.',
    categorias: ['Otros'],
    niveles: T,
    palabras_clave: ['procedimiento administrativo', 'recursos', 'expediente', 'plazos', 'notificaciones'],
  },
  '5473': {
    resumen:
      'Estatuto del Empleado Público provincial: regula el régimen laboral del personal permanente y no permanente del Poder Ejecutivo de Tucumán. Se aplica a los docentes de forma supletoria en lo que su propio régimen no prevé.',
    categorias: ['Estatuto'],
    niveles: T,
    palabras_clave: ['empleado público', 'administración pública', 'régimen laboral', 'asignaciones familiares'],
  },
  '5806': {
    resumen:
      'Régimen de licencias especiales y asignación para agentes públicos —incluidos los docentes— con hijo o cónyuge con discapacidad, para su atención y tratamiento. Está reglamentada por el Decreto 2622/14 (MGEyJ).',
    categorias: ['Licencias', 'Salario'],
    niveles: T,
    palabras_clave: ['discapacidad', 'hijo discapacitado', 'cónyuge', 'licencia especial', 'asignación especial'],
  },
  '24049': {
    resumen:
      'Ley nacional que facultó al Poder Ejecutivo Nacional a transferir a las provincias y a la Ciudad de Buenos Aires los servicios educativos que administraban el Ministerio de Cultura y Educación y el CONET, junto con las facultades sobre los establecimientos privados reconocidos.',
    categorias: ['Otros'],
    niveles: T,
    palabras_clave: ['transferencia', 'servicios educativos nacionales', 'CONET', 'escuelas nacionales'],
  },
  '6516': {
    resumen:
      'Aprueba el convenio firmado el 12 de noviembre de 1992 entre la Nación y Tucumán para transferir a la Provincia los servicios educativos nacionales ubicados en su territorio y las facultades sobre la gestión privada, conforme a la Ley Nacional 24.049.',
    categorias: ['Otros'],
    niveles: T,
    palabras_clave: ['transferencia', 'convenio', 'servicios educativos nacionales', '24049'],
  },
  '8391': {
    resumen:
      'Ley de Educación de la Provincia de Tucumán: regula el derecho de enseñar y aprender, organiza el sistema educativo provincial y fija sus principios, niveles, modalidades, actores, gobierno y financiamiento.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['ley de educación', 'sistema educativo', 'niveles', 'modalidades', 'obligatoriedad'],
  },
  '7857': {
    resumen:
      'Garantiza los derechos a la integración, la información y la equiparación de oportunidades de las personas con necesidades educativas especiales en el sistema educativo de Tucumán.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['integración escolar', 'necesidades educativas especiales', 'inclusión', 'discapacidad', 'educación especial'],
  },

  // ───────────── DECRETOS ─────────────
  '558/14 (SSE)': {
    resumen:
      'Reglamenta el concurso de títulos, antecedentes y oposición para cubrir los cargos de Director del Gabinete Psicopedagógico y de Estudios Sociales y de Director del Museo Pedagógico de Ciencias Naturales: requisitos, inscripción, jurado, etapas de evaluación y plazos.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['gabinete psicopedagógico', 'GPI', 'director', 'concurso', 'museo pedagógico'],
  },
  '4092/14 (SE)': {
    resumen:
      'Reglamento orgánico del Centro de Documentación e Información Educativa de Tucumán: define sus funciones con alcance provincial, regional y nacional, su dependencia, su estructura interna y las atribuciones de su dirección y divisiones.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['centro de documentación', 'información educativa', 'reglamento orgánico'],
  },
  '5161/14 (SE)': {
    resumen:
      'Reglamento del Capítulo VII del Estatuto del Docente sobre el ingreso a la docencia como titular: convocatorias, inscripciones, recusaciones, valoración de títulos, padrones, exámenes de oposición, elección de vacantes, cambio de especialidad y acrecentamiento de horas.',
    categorias: ['Concursos', 'Titularizaciones'],
    niveles: T,
    palabras_clave: ['ingreso a la docencia', 'titularidad', 'padrones', 'inscripción', 'vacantes', 'acrecentamiento'],
  },
  '5340/14 (SE)': {
    resumen:
      'Reglamento del Capítulo XI del Estatuto del Docente: regula en 41 artículos los requisitos, plazos, valoración de antecedentes y procedimientos para las permutas, los traslados anuales y los convenios interjurisdiccionales del personal titular.',
    categorias: ['Traslados'],
    niveles: T,
    palabras_clave: ['permutas', 'traslados', 'traslado anual', 'titulares'],
  },
  '1381/14 (SE)': {
    resumen:
      'Reglamento del Capítulo VIII del Estatuto del Docente sobre nombramientos de titulares, interinos y suplentes. Organiza las designaciones por circuitos a través de escuelas cabeceras y fija plazos, responsabilidades y reglas de cobertura de vacantes y licencias.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['escuelas cabeceras', 'interinatos', 'suplencias', 'nombramientos', 'designaciones'],
  },
  '4680/14 (SE)': {
    resumen:
      'Reglamenta la calificación del personal del Gabinete Psicopedagógico y de Estudios Sociales (GPI): régimen de evaluación y calificación profesional de ese personal docente.',
    categorias: ['Calificaciones'],
    niveles: T,
    palabras_clave: ['GPI', 'gabinete psicopedagógico', 'calificación', 'concepto'],
  },
  '5223/1 (SE)': {
    resumen:
      'Modifica los decretos reglamentarios 5161/14 y 5340/14 del Estatuto del Docente para unificar las fechas y plazos de los concursos de ingreso, traslados y permutas.',
    categorias: ['Concursos', 'Traslados'],
    niveles: T,
    palabras_clave: ['plazos', 'concursos de ingreso', 'traslados', 'permutas', '5161'],
  },
  '662/1 (SE)': {
    resumen:
      'Normas complementarias para el ingreso a la docencia en los niveles secundario y postprimario: reglamentación concursal, jurados de oposición, grupos de vacantes y prioridad de acrecentamiento de horas.',
    categorias: ['Concursos', 'Titularizaciones'],
    niveles: ['Secundario'],
    palabras_clave: ['ingreso a la docencia', 'secundario', 'postprimario', 'jurado', 'horas cátedra'],
  },
  '4274/1 (SE)': {
    resumen:
      'Modifica los artículos 1 y 2 del reglamento de permutas y traslados (Decreto 5340/14) para que la permuta, entendida como un derecho para resolver emergencias como un cambio de residencia o la integración familiar, no exija la antigüedad mínima en el último destino que se pide para los traslados.',
    categorias: ['Traslados'],
    niveles: T,
    palabras_clave: ['permutas', 'traslados', 'antigüedad en el destino', '5340'],
  },
  '418/1 (SE)': {
    resumen:
      'Dispone el traspaso y la nueva dependencia del Servicio de Asistencia Social Escolar (SASE), que pasa a integrarse orgánicamente al ámbito del Consejo de Educación.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['SASE', 'asistencia social escolar', 'consejo de educación'],
  },
  '217/1 (SE)': {
    resumen:
      'Aprueba el estatuto y la reglamentación del Instituto de Perfeccionamiento Docente (IPD): su creación, estructura orgánico-funcional y el régimen de capacitación docente continua.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['instituto de perfeccionamiento docente', 'IPD', 'capacitación', 'perfeccionamiento'],
  },
  '2589/5 (MEd)': {
    resumen:
      'Modifica la escala de valoración de títulos (Decreto 2925/5) para la Educación Técnico Profesional: adecua titulaciones y requisitos para cubrir horas cátedra, cargos directivos y ascensos en la modalidad técnica.',
    categorias: ['Concursos'],
    niveles: ['Secundario'],
    palabras_clave: ['escala de valoración', 'títulos', 'incumbencias', 'educación técnica', '2925'],
  },
  '119/14 (SE)': {
    resumen:
      'Reglamento General de las Escuelas Primarias de la Provincia: régimen orgánico-funcional, estructura pedagógica, deberes del personal y gobierno de los establecimientos primarios.',
    categorias: ['Organización escolar'],
    niveles: ['Primario'],
    palabras_clave: ['reglamento escuelas primarias', 'directores', 'deberes', 'primaria'],
  },
  '646/1': {
    resumen:
      'Reglamenta el Estatuto del Empleado Público (Ley 5.473): ingreso y concursos, reemplazos y adscripciones, salario y adicionales, asignaciones familiares, calificación anual, vacaciones y licencias especiales, régimen disciplinario y legajo personal.',
    categorias: ['Estatuto', 'Licencias', 'Salario'],
    niveles: T,
    palabras_clave: ['empleado público', '5473', 'asignaciones familiares', 'adscripción', 'legajo'],
  },
  '1315/14 (SE)': {
    resumen:
      'Reglamenta el acto electoral para elegir a los representantes de los docentes ante la Junta de Clasificación, en el marco del Estatuto del Docente, y deroga la normativa anterior (Decretos 4110/14 y 2090/14).',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['junta de clasificación', 'elecciones', 'vocales', 'representantes docentes'],
  },
  '3131/14 (SE)': {
    resumen:
      'Regula la validez de los títulos habilitantes para la enseñanza de Religión en las escuelas provinciales, a los efectos de la inscripción o reinscripción de postulantes ante la Junta de Clasificación.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['religión', 'título docente', 'junta de clasificación', 'inscripción'],
  },
  '464/14 (SE)': {
    resumen:
      'Da prioridad a los aspirantes que no tienen cargos titulares (en jurisdicción nacional, provincial, municipal o privada) en la cobertura de vacantes de ingreso a la docencia.',
    categorias: ['Concursos', 'Titularizaciones'],
    niveles: T,
    palabras_clave: ['prioridad', 'aspirantes sin cargo', 'ingreso a la docencia', 'vacantes'],
  },
  '888/14 (SE)': {
    resumen:
      'Modifica la forma de difundir las convocatorias a concursos docentes para reducir el gasto de publicarlas íntegras en la prensa, manteniendo una difusión amplia, en el marco de la emergencia económica provincial.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['convocatoria', 'concursos', 'publicación', 'difusión'],
  },
  '2601/91': {
    resumen:
      'Decreto nacional que observa (veta) parcialmente y promulga la Ley 24.016 de jubilación docente, respecto del cómputo de remuneraciones del artículo 4° (cargo de mayor jerarquía y plazos) y de los artículos 5° y 7°.',
    categorias: ['Jubilación'],
    niveles: T,
    palabras_clave: ['jubilación docente', 'ley 24016', 'veto', 'régimen previsional'],
  },
  '2622/14 (MGEyJ)': {
    resumen:
      'Reglamenta la Ley 5.806 sobre licencia por hijo o cónyuge con discapacidad: requisitos médicos para acreditarla, plazos de espera para nuevas solicitudes y forma de pago de la asignación especial.',
    categorias: ['Licencias', 'Salario'],
    niveles: T,
    palabras_clave: ['discapacidad', 'licencia', 'asignación especial', '5806'],
  },
  '2191': {
    resumen:
      'Aprueba la Reglamentación para los Establecimientos Privados de Enseñanza de la Provincia, incorporados a la enseñanza oficial, con intervención de la Dirección de Enseñanza Privada.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['enseñanza privada', 'colegios privados', 'establecimientos incorporados', 'gestión privada'],
  },
  '505/14 (MGEyJ)': {
    resumen:
      'Régimen de Licencias, Justificaciones y Franquicias del personal docente de la Provincia, incluido el transferido por la Ley 24.049: alcances según la situación de revista, requisitos, plazos, remuneración, trámites y normas de puntualidad y asistencia. Modificado por los Decretos 200/5 y 500/5.',
    categorias: ['Licencias'],
    niveles: T,
    palabras_clave: ['licencias', 'justificaciones', 'franquicias', 'enfermedad', 'maternidad', 'inasistencias', 'asistencia'],
  },
  '785/14 (MGEyJ)': {
    resumen:
      'Régimen de acumulación de cargos e incompatibilidades del personal docente: busca un sistema equitativo que favorezca el crecimiento profesional sin incompatibilidad horaria ni exceso de cargos u horas.',
    categorias: ['Estatuto'],
    niveles: T,
    palabras_clave: ['incompatibilidad', 'acumulación de cargos', 'horas cátedra', 'compatibilidad horaria'],
  },
  '1743/5 (MEyC)': {
    resumen:
      'Aprueba las normas para organizar las Plantas Orgánico Funcionales (POF) de las escuelas y ordenar la asignación de cargos docentes, técnico-docentes y administrativos con equidad y eficiencia.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['POF', 'planta orgánico funcional', 'cargos', 'creación de cargos'],
  },
  '200/5 (MEyC)': {
    resumen:
      'Modifica el artículo 33 del Régimen de Licencias docente (Decreto 505/14) para corregir un error material de transcripción y responder a reclamos surgidos tras la transferencia de los servicios nacionales.',
    categorias: ['Licencias'],
    niveles: T,
    palabras_clave: ['licencias', '505', 'artículo 33'],
  },
  '500/5 (MEd)': {
    resumen:
      'Modifica el Régimen de Licencias docente (Decreto 505/14) para ampliar la protección de quienes padecen enfermedades críticas, irreversibles o de largo tratamiento, garantizando cobertura médica y económica mientras tramitan la jubilación por invalidez.',
    categorias: ['Licencias', 'Jubilación'],
    niveles: T,
    palabras_clave: ['largo tratamiento', 'enfermedad', 'licencia', 'invalidez', '505'],
  },
  '1543/1': {
    resumen:
      'Permite justificar hasta cinco días de inasistencias por razones de salud con certificados expedidos por establecimientos del SIPROSA.',
    categorias: ['Licencias'],
    niveles: T,
    palabras_clave: ['inasistencias', 'certificado médico', 'SIPROSA', 'justificación', 'salud'],
  },
  '85/3 (ME)': {
    resumen:
      'Establece los requisitos y la documentación para percibir las asignaciones familiares (matrimonio, nacimiento, escolaridad y demás) del personal de la Administración Pública provincial, en complemento del Decreto 646/1.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['asignaciones familiares', 'salario familiar', 'matrimonio', 'nacimiento', 'escolaridad'],
  },
  '1445/5 (SE)': {
    resumen:
      'Denuncia, a partir del 1 de enero de 2005, el Convenio de Traslados Interjurisdiccionales del personal docente (Córdoba, 1984) y fija un régimen transitorio para traslados provisorios y permutas entre jurisdicciones.',
    categorias: ['Traslados'],
    niveles: T,
    palabras_clave: ['traslados interjurisdiccionales', 'convenio', 'permutas', 'otras provincias'],
  },
  '3346/3 (ME)': {
    resumen:
      'Modifica los puntos 7, 8 y 10 y deroga el punto 9 del Anexo 1 del Decreto 85/3 sobre los requisitos para percibir las asignaciones familiares.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['asignaciones familiares', '85/3', 'requisitos'],
  },
  '137/2005': {
    resumen:
      'Decreto nacional que reglamenta la aplicación del Régimen Previsional Especial para docentes (Ley 24.016) de nivel inicial, primario, medio, técnico y superior no universitario: fija un aporte diferencial del 2% y crea el suplemento "Régimen Especial para Docentes".',
    categorias: ['Jubilación'],
    niveles: T,
    palabras_clave: ['jubilación docente', 'régimen previsional especial', '24016', 'aporte diferencial'],
  },
  '2091/5 (SE)': {
    resumen:
      'Dispone que el docente que reúna la edad y antigüedad del Régimen Previsional Especial (Ley 24.016) deberá presentar su renuncia condicionada para obtener la jubilación, y regula los plazos de cese efectivo en el cargo.',
    categorias: ['Jubilación'],
    niveles: T,
    palabras_clave: ['renuncia condicionada', 'jubilación', 'cese', '24016'],
  },
  '2525/1': {
    resumen:
      'Reglamento de Investigaciones Administrativas para el personal de la Ley 5.473: procedimiento para esclarecer irregularidades, determinar responsabilidades disciplinarias y garantizar el debido proceso.',
    categorias: ['Estatuto'],
    niveles: T,
    palabras_clave: ['sumario', 'investigación administrativa', 'disciplina', 'debido proceso'],
  },
  '888/3 (ME)': {
    resumen:
      'Otorga desde el 1 de marzo de 2007 un suplemento mensual remunerativo no bonificable para el personal docente superior (rectores, directores, vicedirectores, regentes y secretarios), según el Acta Acuerdo salarial de marzo de 2007.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['suplemento', 'directivos', 'personal superior', 'acta acuerdo'],
  },
  '2680/5 (MEd)': {
    resumen:
      'Fija excepcionalmente para 2007 el cronograma de convocatoria e inscripción a concursos docentes (titularidad, interinatos y suplencias) ante las Juntas de Clasificación, regula padrones especiales y dispone la inscripción por internet en EGB 3 y Polimodal.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['convocatoria', 'inscripción', 'padrones', 'junta de clasificación'],
  },
  '3505/1': {
    resumen:
      'Modifica el Anexo 1 del Decreto 85/3: amplía los plazos y precisa la documentación para cobrar la Asignación por Escolaridad, y las consecuencias de no presentarla.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['asignación por escolaridad', 'asignaciones familiares', 'certificado de alumno regular'],
  },
  '133/3 (ME)': {
    resumen:
      'Implementa el Acta Acuerdo salarial del 18 de octubre de 2007: cancela la deuda por Estado Docente de marzo y abril de 2006, adelanta al 1 de octubre de 2007 su aumento al 30% y otorga una ayuda social extraordinaria de $150.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['estado docente', 'acta acuerdo', 'ayuda social', 'aumento'],
  },
  '524/3 (ME)': {
    resumen:
      'Reconoce un 15% adicional por Estado Docente, complementario del Decreto 133/3, e incorpora el Acta Acuerdo del 18 de octubre de 2007 firmada con el Frente Gremial Docente (ATEP, AMET y APEM).',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['estado docente', 'acta acuerdo', 'ATEP', 'aumento'],
  },
  '540/3 (ME)': {
    resumen:
      'Amplía el Decreto 888/3 para extender el suplemento del personal docente superior a cargos directivos y jerárquicos omitidos: Educación de Adultos, Escuelas Especiales, Centros Deportivos y Recreativos y Escuelas Agrotécnicas.',
    categorias: ['Salario'],
    niveles: T,
    palabras_clave: ['suplemento', 'directivos', 'adultos', 'educación especial', 'agrotécnicas'],
  },
  '2926/5 (MEd)': {
    resumen:
      'Reglamentación integral de los ascensos a cargos de jerarquía (directivos y de supervisión) por concurso de antecedentes y oposición, para titularidades, interinatos y suplencias, con mérito, transparencia e igualdad de oportunidades.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['ascensos', 'cargos directivos', 'supervisión', 'concurso', 'jerarquía'],
  },
  '2928/5 (MEd)': {
    resumen:
      'Fija la convocatoria a concursos 2009 para titularidades, interinatos y suplencias y adecua los procedimientos a las nuevas Juntas de Clasificación (Ley 7.584), la escala de valoración, los circuitos territoriales y la inscripción digital.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['convocatoria', 'inscripción digital', 'juntas de clasificación', 'circuitos territoriales'],
  },
  '2925/5 (MEd)': {
    resumen:
      'Escala única de valoración de títulos y antecedentes de desarrollo profesional docente para todos los niveles y modalidades, que usan las Juntas de Clasificación. Se basa en títulos, desempeño profesional y antecedentes académicos.',
    categorias: ['Concursos', 'Calificaciones'],
    niveles: T,
    palabras_clave: ['escala de valoración', 'puntaje', 'títulos', 'antecedentes', 'cursos'],
  },
  '3250/5 (MEd)': {
    resumen:
      'Fija la convocatoria extraordinaria a concursos 2010, establece la inscripción digital obligatoria y unifica la cobertura de interinatos y suplencias bajo las reglas del Decreto 2926/5, dejando sin efecto el régimen de escuelas cabeceras.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['interinatos', 'suplencias', 'padrones', 'convocatoria', 'escuelas cabeceras'],
  },
  '2368/5 (MEd)': {
    resumen:
      'Delega en el Ministerio de Educación fijar cada año el cronograma de convocatorias e inscripciones a concursos, consolida la inscripción digital y separa la recepción de documentación para los legajos en las Juntas de Clasificación.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['cronograma', 'convocatoria', 'inscripción digital', 'legajo', 'junta de clasificación'],
  },
  '2588/5 (MEd)': {
    resumen:
      'Exige a quienes aspiren a cubrir cargos directivos o de supervisión como interinos o suplentes un puntaje igual o superior a la media del padrón en el que concursan.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['cargos directivos', 'puntaje mínimo', 'ascensos', 'interinatos', 'suplencias'],
  },

  // ───────────── DECRETOS ACUERDO ─────────────
  '83/1': {
    resumen:
      'Delega facultades administrativas del Poder Ejecutivo en los ministros, secretarías de Estado y el Fiscal de Estado para desconcentrar y agilizar trámites.',
    categorias: ['Otros'],
    niveles: T,
    palabras_clave: ['delegación de facultades', 'ministros', 'trámites'],
  },
  '81/14 (SE)': {
    resumen:
      'Incorpora el inciso g) al artículo 2 del Decreto Acuerdo 83/1 para ampliar las facultades delegadas en Educación sobre reorganización y reubicación del personal docente.',
    categorias: ['Otros'],
    niveles: T,
    palabras_clave: ['delegación de facultades', 'reubicación docente', '83/1'],
  },
  '31/1': {
    resumen:
      'Aprueba el Manual de Organización del Ministerio de Educación: organigrama, misión y funciones del Ministerio y de sus reparticiones.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['organigrama', 'ministerio de educación', 'misiones y funciones', 'direcciones'],
  },

  // ───────────── RESOLUCIONES ─────────────
  '4/C (Acta 58)': {
    resumen:
      'Régimen para la calificación (concepto) del personal docente y la constitución y custodia del legajo profesional.',
    categorias: ['Calificaciones'],
    niveles: T,
    palabras_clave: ['concepto docente', 'legajo', 'calificación'],
  },
  '1793/21 (SE)': {
    resumen:
      'Régimen y hojas de concepto profesional docente: normas y guías para calificar a supervisores, directores, vicedirectores, secretarios y maestros especiales. Modificada por la Resolución 1287/14.',
    categorias: ['Calificaciones'],
    niveles: T,
    palabras_clave: ['concepto profesional', 'hoja de concepto', 'calificación', 'directores'],
  },
  '490/14 (SE)': {
    resumen:
      'Procedimiento para cubrir en interinato y suplencia los cargos de secretario y auxiliar de secretaría en los niveles medio, especial, postprimario y superior.',
    categorias: ['Concursos'],
    niveles: ['Secundario', 'Superior'],
    palabras_clave: ['secretario', 'auxiliar de secretaría', 'interinato', 'suplencia'],
  },
  '1557': {
    resumen: 'Autoriza a la Junta de Clasificación a concentrar las horas del personal docente del nivel primario.',
    categorias: ['Concursos'],
    niveles: ['Primario'],
    palabras_clave: ['concentración horaria', 'primaria', 'junta de clasificación'],
  },
  '1345 (Acta 47)': {
    resumen:
      'Pautas de calificación para el ingreso y el ascenso en el Servicio de Asistencia Social Escolar (SASE): carrera técnico-docente de los asistentes sociales, escalafón y requisitos de promoción.',
    categorias: ['Calificaciones', 'Concursos'],
    niveles: T,
    palabras_clave: ['SASE', 'asistente social', 'ascenso', 'calificación'],
  },
  '1793/CE': {
    resumen:
      'Régimen de concepto profesional para el nivel medio: reglamentación, fichas y guías para calificar a supervisores, directores, docentes y administrativos.',
    categorias: ['Calificaciones'],
    niveles: ['Secundario'],
    palabras_clave: ['concepto profesional', 'nivel medio', 'calificación', 'fichas'],
  },
  '238/CE': {
    resumen:
      'Redistribuye las escuelas primarias en zonas de supervisión y fija la clasificación por zona de cada establecimiento (comunes, nocturnos, diferenciales y del proyecto EMER), con su efecto en la liquidación de haberes.',
    categorias: ['Salario', 'Organización escolar'],
    niveles: ['Primario'],
    palabras_clave: ['zona', 'bonificación por zona', 'escuelas primarias', 'zona desfavorable'],
  },
  '1235/CE': {
    resumen:
      'Amplía la Resolución 238 para incorporar la clasificación por zona de los establecimientos nocturnos y especiales, que habían quedado omitidos.',
    categorias: ['Salario', 'Organización escolar'],
    niveles: ['Primario'],
    palabras_clave: ['zona', 'escuelas nocturnas', 'educación especial', '238'],
  },
  '2323/CE': {
    resumen: 'Amplía los anexos de las Resoluciones 238 y 1235 sobre la clasificación por zona de las escuelas.',
    categorias: ['Salario', 'Organización escolar'],
    niveles: ['Primario'],
    palabras_clave: ['zona', 'anexos', '238', '1235'],
  },
  '834/14 (SE)': {
    resumen:
      'Reglamenta el concepto profesional del personal docente adscripto y los requisitos de asistencia para ratificar conceptos de períodos anteriores.',
    categorias: ['Calificaciones'],
    niveles: T,
    palabras_clave: ['concepto', 'adscripción', 'asistencia', 'calificación'],
  },
  '1016/14 (SE)': {
    resumen:
      'Flexibiliza la clasificación por zona y regula la movilidad y la bonificación por zona desfavorable de los Centros de Nivel Primario y de Capacitación Laboral de Adultos.',
    categorias: ['Salario'],
    niveles: ['Primario'],
    palabras_clave: ['zona desfavorable', 'adultos', 'capacitación laboral', 'bonificación'],
  },
  '1287/14 (SE)': {
    resumen:
      'Reglamenta el cálculo de la asistencia real, el porcentaje de asistencia y la escala de puntaje en la hoja de concepto profesional docente (modifica la Resolución 1793/21).',
    categorias: ['Calificaciones'],
    niveles: T,
    palabras_clave: ['concepto profesional', 'asistencia', 'puntaje', '1793'],
  },
  '477/14 (SE)': {
    resumen:
      'Criterio para designar profesores de Educación Física en los Centros Recreativos: autoriza a la Junta de Clasificación a respetar los pedidos de los directores según el orden de mérito.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['educación física', 'centros recreativos', 'designación'],
  },
  '855/14 (SE)': {
    resumen:
      'Oficializa el Nomenclador Docente provincial vigente (en cumplimiento del Decreto 785/96) y fija un plazo para aplicar las disposiciones vinculadas a ese decreto.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['nomenclador docente', 'cargos', 'códigos', 'incompatibilidad'],
  },
  '183/14 (SE)': {
    resumen:
      'Reglamenta la cobertura de cargos de Maestro Secretario por movimiento interno: funciones, requisitos, procedimiento de designación y normas generales en Inicial, EGB, Postprimario, Adultos y Especial.',
    categorias: ['Concursos'],
    niveles: ['Inicial', 'Primario'],
    palabras_clave: ['maestro secretario', 'movimiento interno', 'designación'],
  },
  '43/5 (MEd)': {
    resumen:
      'Unifica los criterios, plazos y medios oficiales que deben usar las Juntas de Clasificación y escuelas cabeceras para publicar padrones provisorios y definitivos y ofrecer horas cátedra y cargos vacantes.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['padrones', 'tacha', 'publicación', 'vacantes', 'junta de clasificación'],
  },
  '754/5 (MEd)': {
    resumen:
      'Reglamento para la recepción, evaluación, monitoreo y certificación de las acciones de desarrollo profesional docente (cursos con puntaje, auspicio o declaración de interés educativo).',
    categorias: ['Calificaciones'],
    niveles: T,
    palabras_clave: ['cursos', 'capacitación', 'puntaje', 'desarrollo profesional', 'interés educativo'],
  },
  '753/5 (MEd)': {
    resumen:
      'Organiza la gestión en circuitos territoriales para cubrir de manera descentralizada horas cátedra, cargos docentes y ascensos de jerarquía. Ratificada por el Decreto 2928/5.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['circuitos territoriales', 'cobertura', 'horas cátedra', 'ascensos'],
  },
  '400/5 (MEd)': {
    resumen:
      'Modifica artículos del Decreto 2926/5 de ascensos: requisitos para jefaturas, órdenes de prelación para cargos directivos y la antigüedad y título exigidos en conducción y supervisión.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['ascensos', 'jefaturas', 'prelación', 'cargos directivos', '2926'],
  },
  '584/5 (MEd)': {
    resumen:
      'Procedimiento de designación de docentes en horas cátedra y cargos interinos o suplentes mediante el Formulario 501 en los establecimientos de Educación Técnica y Formación Profesional.',
    categorias: ['Concursos'],
    niveles: ['Secundario'],
    palabras_clave: ['educación técnica', 'formulario 501', 'designación', 'interinos'],
  },
  '738/5 (MEd)': {
    resumen:
      'Reglamenta los padrones de concentración horaria y la cobertura de horas cátedra en interinatos y suplencias en las Juntas de Clasificación de Secundaria y Técnica.',
    categorias: ['Concursos'],
    niveles: ['Secundario'],
    palabras_clave: ['concentración horaria', 'horas cátedra', 'padrones', 'secundaria'],
  },
  '739/5 (MEd)': {
    resumen:
      'Reglamenta el procedimiento de propuesta para cubrir horas cátedra y cargos en interinatos y suplencias, con criterios uniformes para todas las Juntas de Clasificación.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['interinatos', 'suplencias', 'cobertura', 'junta de clasificación'],
  },
  '897/5 (MEd)': {
    resumen:
      'Modifica los Anexos I, II, III y X de la Escala de Valoración de Títulos y Antecedentes (Decreto 2925/5).',
    categorias: ['Concursos', 'Calificaciones'],
    niveles: T,
    palabras_clave: ['escala de valoración', 'puntaje', 'títulos', '2925'],
  },
  '206/5 (MEd)': {
    resumen: 'Incorpora la modalidad Técnico Profesional al procedimiento de concentración de horas cátedra de la Resolución 738/5.',
    categorias: ['Concursos'],
    niveles: ['Secundario'],
    palabras_clave: ['concentración horaria', 'educación técnica', '738'],
  },
  '510/5 (MEd)': {
    resumen:
      'Autoriza mediaciones piloto en el Ministerio de Educación con mediadores pares formados, para resolver conflictos de forma amistosa bajo la supervisión de la Junta de Disciplina.',
    categorias: ['Convivencia y evaluación'],
    niveles: T,
    palabras_clave: ['mediación', 'mediadores', 'conflictos'],
  },
  '25/5 (MEd)': {
    resumen:
      'Amplía el período para presentar antecedentes docentes ante las Juntas de Clasificación —desde el cierre de cada convocatoria anual hasta el inicio de la siguiente— y fija el procedimiento de presentación.',
    categorias: ['Concursos'],
    niveles: T,
    palabras_clave: ['antecedentes', 'legajo', 'junta de clasificación', 'presentación'],
  },
  '955/5 (MEd)': {
    resumen:
      'Incorpora a la Junta de Clasificación de Educación Superior, Especial y Artística al régimen de padrones de concentración de la Resolución 738/5.',
    categorias: ['Concursos'],
    niveles: ['Superior'],
    palabras_clave: ['concentración horaria', 'nivel superior', 'educación especial', 'artística'],
  },
  '15 (Acta 40)': {
    resumen:
      'Reglamento para elegir abanderado, escoltas y guardia de honor entre los alumnos de 7.° grado, combinando méritos académicos, conducta y sorteos públicos.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Primario'],
    palabras_clave: ['abanderados', 'escoltas', 'bandera', 'primaria'],
  },
  '720/5 (SE)': {
    resumen:
      'Crea, como experiencia piloto, veinte cargos de Director/a de Jardín de Infantes en dos etapas (2006 y 2007), en las modalidades de dirección libre y Jardín de Infantes Nucleado (JIN).',
    categorias: ['Organización escolar', 'Concursos'],
    niveles: ['Inicial'],
    palabras_clave: ['director de jardín', 'nivel inicial', 'JIN', 'creación de cargos'],
  },
  '1503/5 (SE)': {
    resumen:
      'Amplía la Resolución 720/5: perfil profesional, requisitos de antigüedad y antecedentes y mecanismo de selección para los cargos de Director/a de Nivel Inicial.',
    categorias: ['Concursos'],
    niveles: ['Inicial'],
    palabras_clave: ['director de jardín', 'nivel inicial', 'requisitos', 'selección'],
  },
  '146/5 (MEd)': {
    resumen:
      'Implementa en cinco escuelas secundarias el proyecto de nuevos formatos de organización pedagógico-curricular, con cargos docentes indivisibles y un procedimiento especial de cobertura.',
    categorias: ['Organización escolar'],
    niveles: ['Secundario'],
    palabras_clave: ['nuevos formatos', 'secundaria', 'cargos indivisibles', 'curricular'],
  },
  '1222/5 (MEd)': {
    resumen:
      'Dispone la implementación del Régimen Académico de la Educación Secundaria en todas las escuelas públicas y privadas del nivel, para garantizar la inclusión y las trayectorias escolares.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Secundario'],
    palabras_clave: ['régimen académico', 'secundaria', 'trayectorias', 'inclusión'],
  },
  '1223/5 (MEd)': {
    resumen:
      'Marco normativo de convivencia para las escuelas secundarias: elaboración de los Acuerdos Escolares de Convivencia (AEC) y creación de comisiones escolares y evaluadoras.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Secundario'],
    palabras_clave: ['convivencia', 'acuerdos escolares de convivencia', 'AEC', 'sanciones'],
  },
  '1224/5 (MEd)': {
    resumen:
      'Marco conceptual y normativo de evaluación, calificación, acreditación y promoción de los estudiantes secundarios, que concibe la evaluación como un proceso formativo y continuo.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Secundario'],
    palabras_clave: ['evaluación', 'promoción', 'acreditación', 'calificaciones', 'secundaria'],
  },
  '904/5 (MEd)': {
    resumen:
      'Reglamento unificado de viajes de estudio y excursiones educativas para escuelas públicas y privadas: trámite de autorización según el destino y control de transporte, seguros y aptitud médica.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['viajes de estudio', 'excursiones', 'autorización', 'seguro'],
  },
  '24/5 (MEd)': {
    resumen:
      'Régimen de evaluación, calificación, acreditación y promoción de la Educación Primaria: unidad pedagógica en 1.° y 2.° grado, promoción acompañada y comisión evaluadora para casos de sobreedad o rezago.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Primario'],
    palabras_clave: ['evaluación', 'promoción', 'unidad pedagógica', 'repitencia', 'primaria'],
  },
  '534/5 (MEd)': {
    resumen:
      'Rectifica el régimen de acreditación secundaria (Resolución 1224/5): para aprobar una materia se exige promedio anual de 6 y nota de 6 o más en el último período; si no, se rinde ante comisión evaluadora.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Secundario'],
    palabras_clave: ['acreditación', 'promedio', 'comisión evaluadora', 'secundaria', '1224'],
  },
  '571/5 (MEd)': {
    resumen:
      'Régimen de elección de abanderados y escoltas en las escuelas secundarias: combina rendimiento académico y valores ciudadanos, e incorpora la elección del Mejor Compañero por votación de los pares para la Bandera Provincial.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Secundario'],
    palabras_clave: ['abanderados', 'escoltas', 'mejor compañero', 'secundaria'],
  },
  '1655/5 (MEd)': {
    resumen:
      'Régimen de convivencia de las instituciones de Nivel Inicial y Primario: Acuerdos Escolares de Convivencia, consejos de participación y un enfoque formativo y reparador de las transgresiones.',
    categorias: ['Convivencia y evaluación'],
    niveles: ['Inicial', 'Primario'],
    palabras_clave: ['convivencia', 'acuerdos escolares de convivencia', 'primaria', 'inicial'],
  },
  '1909/5 (MEd)': {
    resumen:
      'Reorganiza territorialmente el Servicio de Asistencia Social Escolar (SASE) con 14 escuelas sede en los circuitos territoriales, para atender de forma más cercana el ausentismo y la vulnerabilidad escolar.',
    categorias: ['Organización escolar'],
    niveles: T,
    palabras_clave: ['SASE', 'asistencia social escolar', 'trabajadores sociales', 'circuitos'],
  },
  '1959/5 (MEd)': {
    resumen:
      'Reglamento Orgánico Marco (ROM) de los institutos de Educación Superior estatales y privados: gobierno institucional, consejo consultivo con participación de claustros y organización académica.',
    categorias: ['Organización escolar'],
    niveles: ['Superior'],
    palabras_clave: ['ROM', 'reglamento orgánico marco', 'institutos superiores', 'profesorados', 'nivel superior'],
  },
};
