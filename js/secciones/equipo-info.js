/* js/secciones/equipo-info.js
   ================= Información de la app (texto completo) ================= */
function appInfoText(){
  var lines = [];
  lines.push("VIGÍA — prevención y primeros auxilios");
  lines.push("App de Prevención de Riesgos Laborales (PRL) con menú tipo Smash Bros, para móvil y PC.");
  lines.push("Todo es más tutorial que texto: dibujo o animación grande a pantalla casi completa,");
  lines.push("una frase corta delante del juego y botón Siguiente, con mini prácticas tocando.");
  lines.push("");
  lines.push("CÓMO SE USA");
  lines.push("- En móvil se toca cada panel; en PC también valen flechas/WASD, Enter y Esc.");
  lines.push("- En los tutoriales: Siguiente/Atrás o flechas ← →; las respuestas, con 1-4.");
  lines.push("- Sonidos de obra y prevención cómodos, con volumen en Ajustes.");
  lines.push("- Submenús juntados: pocas opciones grandes, todo lo relacionado dentro.");
  lines.push("");
  lines.push("QUÉ HAY EN CADA CATEGORÍA");
  lines.push("");
  lines.push("1) TEORÍA — Recorrido guiado (señales, EPIs, riesgos por puesto y protocolos,");
  lines.push("   con temas dentro y preguntas al final de cada tema) y Mini práctica.");
  lines.push("2) RCP — Aprende RCP practicando con muñecos de entrenamiento (bebé, niño,");
  lines.push("   adolescente, adulto y persona mayor: elige muñeco, mira las manos y haz");
  lines.push("   tú las 30 compresiones y 2 ventilaciones, con ECG y vida reaccionando");
  lines.push("   según tu ritmo), Emergencias (DEA y atragantamiento, breve) y Minijuego");
  lines.push("   (Ritmo RCP tipo osu!: Shift para");
  lines.push("   agacharse y Espacio al cerrar el anillo, patrones variados (rachas, cruces,");
  lines.push("   círculos, notas de mantener y sliders en Reflejos), combo con multiplicador,");
  lines.push("   efectos al acertar y la víctima salvándose o muriendo según tu ritmo).");
  lines.push("3) MINIJUEGOS — Entrena en la obra (detecta los 6 riesgos tocándolos y evacua");
  lines.push("   por la ruta segura), Esquiva las cajas (reflejos con tu personaje),");
  lines.push("   DEA contrarreloj (3 víctimas: encender, parches en clavícula derecha y");
  lines.push("   costado izquierdo, apartarse, descarga y compresiones), Memoria de");
  lines.push("   señales (6 parejas de señales y EPI) y Heimlich por ritmo (5 golpes y");
  lines.push("   5 compresiones abdominales al compás hasta que sale el objeto),");
  lines.push("   Jefe final (combate por turnos contra EL JEFE que examina, con su foto:");
  lines.push("   preguntas para bajarle la vida y corazón que esquiva sus ataques) y");
  lines.push("   Mundo VIGÍA (aventura 2D de explorar: 6 zonas enormes conectadas —");
  lines.push("   vestuarios, obra, taller, almacén, oficina y hospital — con tu personaje");
  lines.push("   andando, NPC con diálogos, misiones en cadena, preguntas tipo test de");
  lines.push("   riesgos y primeros auxilios, cofres con equipo, puntos de guardado,");
  lines.push("   puertas que se abren con cada sello y certificado final. Todo en");
  lines.push("   pixel art estilo Undertale con los sprites de Carlos y assets");
  lines.push("   propios: casas, árboles, cofres, herramientas, agua y lava con");
  lines.push("   puentes, muebles interactuables, historia por capítulos, menú de");
  lines.push("   pausa, pantalla de misiones y equipo, estela guía, pantalla");
  lines.push("   completa y musiquita RPG chiptune por zona. Flechas/WASD y E en");
  lines.push("   PC; cruceta y botón A en móvil).");
  lines.push("4) TIPO TEST — Un solo test con los modos dentro: Rápida (5), Completa (10,");
  lines.push("   nota sobre 10), Contrarreloj (2 minutos) y Repasar falladas.");
  lines.push("5) EQUIPO — Personal y Para clase. Personal: pantalla dividida en paneles");
  lines.push("   diagonales, uno por persona, que se agrandan al tocarlos:");
  people.forEach(function(p, i){
    lines.push("     · Persona " + (i+1) + ": " + (p.name.trim() || "(sin nombre)") + " — " + (p.job.trim() || "(sin trabajo)"));
  });
  lines.push("   Para clase: esta información y el código explicado, juntos y copiables.");
  lines.push("6) AJUSTES — Galería (tu pixel art exacto en grande: 4 direcciones andando,");
  lines.push("   equipo por piezas, taquilla que se abre, guantes y tarjeta de examen;");
  lines.push("   y muebles que giran en 3D)");
  lines.push("   y Ajustes básicos (sonido, vibración, movimiento reducido, volumen, pantalla");
  lines.push("   completa y menú de inicio: Clásico Smash, Diagonal o Mosaico, con vista previa).");
  return lines.join("\n");
}

