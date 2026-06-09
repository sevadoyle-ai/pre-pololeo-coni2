/**
 * DASS-21 — Escala de Estrés, Ansiedad y Depresión
 *
 * Instrucciones:
 * 1. Abre https://script.google.com y crea un nuevo proyecto.
 * 2. Reemplaza el contenido con este archivo.
 * 3. Haz clic en "Ejecutar" (▶) → función: createDASS21Form
 * 4. Autoriza los permisos cuando te los pida.
 * 5. En el registro (Ver → Registros) encontrarás la URL del formulario creado.
 */

function createDASS21Form() {
  var form = FormApp.create('DASS-21 — Escala de Estrés, Ansiedad y Depresión');

  form.setDescription(
    'Por favor, lea cada una de las siguientes frases y seleccione el número (0, 1, 2 ó 3) ' +
    'que mejor indique en qué medida cada frase ha sido aplicable a usted durante los últimos 7 días.\n\n' +
    'No hay respuestas correctas ni incorrectas. No emplee mucho tiempo en cada frase.\n\n' +
    'La escala de valoración es la siguiente:\n' +
    '0 = Nada aplicable a mí\n' +
    '1 = Aplicable a mí en algún grado, o una pequeña parte del tiempo\n' +
    '2 = Aplicable a mí en un grado considerable, o una buena parte del tiempo\n' +
    '3 = Muy aplicable a mí, o aplicable la mayor parte del tiempo'
  );

  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);

  // --- Datos identificativos ---
  form.addTextItem()
    .setTitle('Iniciales del nombre y apellidos')
    .setRequired(false);

  form.addDateItem()
    .setTitle('Fecha')
    .setRequired(true);

  // --- Opciones de respuesta ---
  var opciones = [
    '0 — Nada aplicable a mí',
    '1 — Aplicable a mí en algún grado, o una pequeña parte del tiempo',
    '2 — Aplicable a mí en un grado considerable, o una buena parte del tiempo',
    '3 — Muy aplicable a mí, o aplicable la mayor parte del tiempo'
  ];

  // --- 21 ítems del DASS-21 ---
  var items = [
    '1. Me ha costado mucho descargar la tensión',
    '2. He notado la boca seca',
    '3. No he podido sentir ninguna emoción positiva',
    '4. He tenido dificultades para respirar (p.ej., respiración excesivamente rápida, falta de aliento sin haber hecho esfuerzo físico)',
    '5. Me ha resultado difícil tener iniciativa para hacer cosas',
    '6. He tendido a reaccionar exageradamente ante las situaciones',
    '7. He tenido temblores (p.ej., en las manos)',
    '8. He sentido que estaba gastando una gran cantidad de energía',
    '9. He estado preocupado/a por situaciones en las que pudiera ser presa del pánico y hacer el ridículo',
    '10. He sentido que no había nada que me ilusionara',
    '11. Me he sentido agitado/a',
    '12. Me ha resultado difícil relajarme',
    '13. Me he sentido desanimado/a y triste',
    '14. No he tolerado nada que me impidiera seguir con lo que estaba haciendo',
    '15. He sentido que estaba al borde del pánico',
    '16. He sido incapaz de entusiasmarme por nada',
    '17. Me he sentido que no valía mucho como persona',
    '18. He tendido a sentirme enfadado/a con facilidad',
    '19. He notado mi corazón sin hacer esfuerzo físico (p.ej., aumento del ritmo cardíaco, ausencia de algún latido)',
    '20. Me he sentido asustado/a sin una razón de peso',
    '21. He sentido que la vida no tenía ningún sentido'
  ];

  for (var i = 0; i < items.length; i++) {
    form.addMultipleChoiceItem()
      .setTitle(items[i])
      .setChoiceValues(opciones)
      .setRequired(true);
  }

  // --- Registrar URLs ---
  Logger.log('✅ Formulario creado exitosamente.');
  Logger.log('🔗 URL para responder: ' + form.getPublishedUrl());
  Logger.log('✏️  URL para editar:    ' + form.getEditUrl());
}
