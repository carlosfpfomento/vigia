/* js/secciones/teoria-contenido.js
   ---- Teoría: un solo recorrido, temas dentro ---- */
function teoriaChapters(){
  return [
    {title:"Señales", steps:[
      {visual:function(){ return tutScene("senales"); }, h:"Cuatro colores, cuatro mensajes",
       p:"Cada señal se reconoce por su color y su forma. Vamos una a una."},
      {visual:function(){ return tutScene("senal-prohib"); }, h:"Rojo: prohibido",
       p:"Círculo rojo con raya: eso no se hace. Como entrar sin casco."},
      {visual:function(){ return tutScene("senal-obliga"); }, h:"Azul: obligatorio",
       p:"Círculo azul: hay que hacerlo. Casco, gafas, guantes… lo que dibuje."},
      {visual:function(){ return tutScene("senal-aviso"); }, h:"Amarillo: aviso",
       p:"Triángulo amarillo: peligro cerca. Mira bien antes de seguir."},
      {visual:function(){ return tutScene("senal-salva"); }, h:"Verde: salvamento",
       p:"Cuadrado verde: salida, botiquín o punto de encuentro. Tu refugio."},
      quizStep("senales", "¿Qué señal te obliga a ponerte el casco?",
        ["La azul redonda", "La roja con raya", "El triángulo amarillo", "La verde cuadrada"], 0,
        "¡Eso es! Azul = obligatorio.", "Piensa en el color de «hay que hacerlo».")
    ]},
    {title:"EPIs", steps:[
      {visual:function(){ return tutScene("epi"); }, h:"Tu equipo de protección",
       p:"EPI = equipo de protección individual. Te protege a ti, y solo funciona si te lo pones."},
      {visual:function(){ return tutScene("epi-casco"); }, h:"Casco bien puesto",
       p:"Ajustado y con la correa: si se mueve, no protege de una caída de objetos."},
      {visual:function(){ return tutScene("epi-ojos"); }, h:"Ojos y respiración",
       p:"Gafas contra partículas y máscara contra polvo o gases, según la tarea."},
      {visual:function(){ return tutScene("epi-manos"); }, h:"Guantes según el riesgo",
       p:"Corte, calor, químicos o electricidad: cada guante sirve para una cosa."},
      {visual:function(){ return tutScene("epi-arnes"); }, h:"En altura, arnés",
       p:"Enganchado siempre a un punto seguro. Una caída de 2 metros ya es grave."},
      quizStep("epi-casco", "El casco te queda suelto. ¿Qué haces?",
        ["Me lo dejo, total protege igual", "Ajusto la correa hasta que no se mueva",
         "Me lo quito, así no molesta", "Lo llevo en la mano"], 1,
        "¡Bien! Ajustado y con correa.", "Si se mueve, no protege. ¿Qué toca ajustar?")
    ]},
    {title:"Riesgos", steps:[
      {visual:function(){ return tutScene("riesgo-taller"); }, h:"Taller",
       p:"Máquinas, ruido y partículas. Resguardos puestos y gafas siempre."},
      {visual:function(){ return tutScene("riesgo-oficina"); }, h:"Oficina",
       p:"Postura, pantalla y cables por el suelo: también hay riesgos sentado."},
      {visual:function(){ return tutScene("riesgo-obra"); }, h:"Obra",
       p:"Caídas de objetos y de personas. Casco, arnés y zonas señalizadas."},
      {visual:function(){ return tutScene("riesgo-almacen"); }, h:"Almacén",
       p:"Cajas que caen y carretillas. Apila estable y mira por dónde vas."},
      {visual:function(){ return tutScene("riesgo-lab"); }, h:"Laboratorio",
       p:"Químicos y fuego. Bata, gafas, guantes y saber dónde está la ducha."},
      quizStep("riesgo-almacen", "Ves una pila de cajas inclinada. ¿Qué haces?",
        ["Paso rápido por debajo", "La empujo para enderezarla",
         "Aviso y no paso por esa zona", "Me subo a coger la de arriba"], 2,
        "¡Eso es! Avisar y alejarse.", "Nunca pases bajo algo que puede caer.")
    ]},
    {title:"Protocolos", steps:[
      {visual:function(){ return tutScene("proto-alarma"); }, h:"Suena la alarma",
       p:"Para lo que haces y sal con calma. Nada de ascensores ni de volver a por cosas."},
      {visual:function(){ return tutScene("proto-salida"); }, h:"Sigue las salidas verdes",
       p:"La ruta de evacuación está señalizada. Si hay humo, agáchate: abajo hay aire limpio."},
      {visual:function(){ return tutScene("proto-112"); }, h:"Accidente: llama al 112",
       p:"Di dónde estás, qué ha pasado y cuántas personas hay. No cuelgues tú primero."},
      {visual:function(){ return tutScene("proto-encuentro"); }, h:"Punto de encuentro",
       p:"Todos allí, para contar que no falta nadie. No te vayas por tu cuenta."},
      quizStep("proto-alarma", "Suena la alarma y estás en un segundo piso. ¿Cómo bajas?",
        ["En ascensor, es más rápido", "Por la escalera, siguiendo las señales verdes",
         "Espero a que pare la alarma", "Salto por la ventana"], 1,
        "¡Perfecto! Escalera y señales verdes.", "El ascensor puede pararse con humo o sin luz.")
    ]}
  ];
}
function teoriaPracticeChapters(){
  return [{title:"Mini práctica", steps:[
    quizStep("senal-obliga", "Azul y redonda. ¿Qué significa?",
      ["Prohibido", "Obligatorio", "Peligro", "Salida"], 1, "¡Eso es! Azul = obligatorio.", "Recuerda: azul, hay que hacerlo."),
    quizStep("epi-ojos", "Vas a cortar metal y saltan partículas. ¿Qué te pones?",
      ["Guantes de tela", "Gafas de protección", "Arnés", "Nada, miro de lejos"], 1,
      "¡Bien! Los ojos, protegidos.", "¿Qué protege de partículas que vuelan?"),
    quizStep("proto-112", "Un compañero se cae y no se mueve. ¿Primer paso?",
      ["Moverlo a un sitio cómodo", "Darle agua", "Asegurar la zona y llamar al 112", "Seguir trabajando"], 2,
      "¡Eso es! Zona segura y 112.", "Antes de tocar: seguridad y ayuda."),
    quizStep("riesgo-obra", "En la obra, ¿cuándo te quitas el casco?",
      ["Cuando hace calor", "Al salir de la zona de obra", "Cuando no hay nadie mirando", "Nunca, ni en casa"], 1,
      "¡Bien! Dentro de la zona, siempre puesto.", "El casco se quita fuera de la zona de riesgo."),
    quizStep("senal-salva", "Verde y cuadrada. ¿Qué te indica?",
      ["Prohibido pasar", "Peligro eléctrico", "Salida o salvamento", "Obligatorio guantes"], 2,
      "¡Perfecto! Verde = salvamento.", "Verde es tu refugio."),
    {visual:function(){ return tutScene("proto-encuentro"); }, h:"¡Práctica superada!",
     p:"Ya dominas señales, EPIs, riesgos y protocolos. A por el test cuando quieras.",
     nextLabel:"Terminar ✓"}
  ]}];
}

