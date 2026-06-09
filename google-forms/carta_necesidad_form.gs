/**
 * Carta a mi necesidad — Plan Personal de Autocuidado
 *
 * Instrucciones:
 * 1. Abre https://script.google.com y crea un nuevo proyecto.
 * 2. Reemplaza el contenido con este archivo.
 * 3. Haz clic en "Ejecutar" (▶) → función: createCartaNecesidadForm
 * 4. Autoriza los permisos cuando te los pida.
 * 5. En el registro (Ver → Registros) encontrarás la URL del formulario creado.
 */

function createCartaNecesidadForm() {
  var form = FormApp.create('Carta a mi necesidad — Plan Personal de Autocuidado');

  form.setDescription(
    'Busca un lugar tranquilo y cómodo. Antes de escribir, toma unos minutos para respirar ' +
    'lentamente y dirigir tu atención hacia ti mismo/a.\n\n' +
    'Esta actividad no busca evaluar tu desempeño ni calificar tus respuestas; su propósito es ' +
    'ayudarte a reconocer qué necesitas para cuidar tu bienestar durante la vida universitaria.\n\n' +
    'Piensa en tus necesidades actuales en las siguientes áreas:\n' +
    '• Físicas: descanso, alimentación, hidratación, movimiento, sueño, pausas.\n' +
    '• Emocionales: expresión de emociones, manejo de ansiedad, validación, calma.\n' +
    '• Cognitivas: organización del estudio, pausas mentales, concentración, límites con la sobreexigencia.\n' +
    '• Sociales: apoyo, vínculos, conversación, pedir ayuda, espacios de confianza.\n' +
    '• Espirituales o de sentido: propósito, valores, gratitud, conexión con aquello que te sostiene.'
  );

  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);

  // --- Carta libre ---
  form.addParagraphTextItem()
    .setTitle('Querida necesidad, hoy reconozco que:')
    .setHelpText('Escribe libremente desde esta frase inicial...')
    .setRequired(true);

  // --- Necesidades por área ---
  form.addParagraphTextItem()
    .setTitle('En este momento de mi vida universitaria, me he dado cuenta de que mi cuerpo necesita:')
    .setHelpText('Descanso, alimentación, hidratación, movimiento, sueño, pausas...')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Mis emociones necesitan:')
    .setHelpText('Expresión, manejo de ansiedad, validación, calma...')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Mi mente necesita:')
    .setHelpText('Organización del estudio, pausas mentales, concentración, límites con la sobreexigencia...')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Mis vínculos y relaciones necesitan:')
    .setHelpText('Apoyo, conversación, pedir ayuda, espacios de confianza...')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Mi sentido personal, mis valores o mi dimensión espiritual necesitan:')
    .setHelpText('Propósito, valores, gratitud, conexión con aquello que te sostiene...')
    .setRequired(true);

  // --- Barreras ---
  form.addParagraphTextItem()
    .setTitle('También reconozco que una de las barreras que más me dificulta cuidarme es:')
    .setRequired(true);

  // --- Acciones mínimas ---
  form.addSectionHeaderItem()
    .setTitle('Mis tres acciones mínimas diarias de autocuidado')
    .setHelpText(
      'Aun así, hoy puedo comprometerme con pequeñas acciones posibles y realistas para cuidar de mí.\n' +
      '(Ejemplo: hidratarme con al menos 2 litros de agua, tomar 5 minutos de silencio al despertar, salir a caminar 10 minutos)'
    );

  form.addTextItem()
    .setTitle('Acción 1')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Acción 2')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Acción 3')
    .setRequired(true);

  // --- Cierre y fecha ---
  form.addSectionHeaderItem()
    .setTitle('Cierre personal')
    .setHelpText(
      'Me comprometo a recordar que el autocuidado no es un acto egoísta ni una pérdida de tiempo, ' +
      'sino una forma de sostener mi salud, mi aprendizaje y mi capacidad de cuidar a otros en el futuro.'
    );

  form.addDateItem()
    .setTitle('Fecha')
    .setRequired(true);

  // --- Registrar URLs ---
  Logger.log('✅ Formulario creado exitosamente.');
  Logger.log('🔗 URL para responder: ' + form.getPublishedUrl());
  Logger.log('✏️  URL para editar:    ' + form.getEditUrl());
}
