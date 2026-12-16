
function mPage(who, text){ return {who:who, text:text}; }
/* Pregunta tipo test: si fallas, explica y puedes reintentar */
function mQuiz(who, question, options, okIndex, explain, onCorrect){
  return [
    {who:who, text:question, quiz:true, onCorrect:onCorrect,
     choices:options.map(function(t, i){ return {t:t, ok:i === okIndex}; })},
    mPage(who, explain)
  ];
}
function mChestSpot(id, x, y, itemId, itemName, foundText, questNeeded){
  return {id:id, kind:"chest", x:x, y:y, name:"Cofre", prompt:"Abrir el cofre",
    mark:function(){ return !mFlag(itemId); },
    act:function(){
      if(mFlag(itemId)){ mundoSay([mPage("Cofre", "Vacío. Ya te llevaste " + itemName.toLowerCase() + ".")]); return; }
      mundoSay([mPage("¡Cofre!", foundText)], function(){
        mundoGiveItem(itemId, itemName);
        mundoCheckTaller(); mundoCheckAlmacen(); mundoCheckHospital();
        if(questNeeded !== undefined && MUNDO.quest === questNeeded){
          MUNDO.quest = questNeeded + 1; mundoHUD();
        }
      });
    }};
}
function mSaveSpot(id, x, y, zoneName){
  return {id:id, kind:"save", x:x, y:y, name:"Punto de guardado", prompt:"Guardar y curarte",
    act:function(){
      MUNDO.hp = MUNDO.maxHp;
      MUNDO.respawn = {x:x, y:y + 1.2};
      playSound("monitor"); buzz(16);
      mundoSay([mPage("★ Punto de guardado",
        zoneName + ". Vida restaurada del todo. Si te haces daño, reaparecerás aquí. " +
        "Sellos: " + mundoSellos() + "/5 · Equipo: " + MUNDO.items.length + "/7 · Puntos: " + MUNDO.points + ".")]);
      mundoHUD();
    }};
}
function mSignSpot(id, x, y, title, text, symbol, color){
  return {id:id, kind:"sign", x:x, y:y, name:title, prompt:"Leer: " + title,
    symbol:symbol || "!", color:color || "#ffb300",
    act:function(){ mundoSay([mPage(title, text)]); }};
}
function mNpcSpot(id, x, y, name, role, color, helmet, act, mark){
  return {id:id, kind:"npc", x:x, y:y, name:name, role:role, color:color, helmet:helmet,
    prompt:"Hablar con " + name, act:act, mark:mark};
}
/* Pregunta opcional de un NPC secundario: da puntos una sola vez */
function mOptionalQuiz(flag, who, intro, question, options, okIndex, explain, doneText){
  if(mFlag(flag)){ mundoSay([mPage(who, doneText)]); return; }
  mundoSay([mPage(who, intro)].concat(
    mQuiz(who, question, options, okIndex, explain, function(){
      MUNDO.flags[flag] = true; MUNDO.points += 10; mundoHUD();
    })));
}
/* Todos los puntos con los que se puede hablar / interactuar */
var MUNDO_SPOTS = [
  /* ---------- Vestuarios ---------- */
  mNpcSpot("marta", 12.5, 39.5, "Marta", "Encargada", "#00b39b", "#ffd54f", function(){
    if(MUNDO.quest === 0){
      mundoSay([
        mPage("Marta · Encargada", "¡Hola, Vigía! Soy Marta. Hoy recorres todo el centro: Obra, Taller, Almacén, Oficina y Hospital."),
        mPage("Marta · Encargada", "En cada zona hay una tarea y un sello. Con los 5 sellos y el examen final, la doctora Nora te dará tu certificado."),
        mPage("Marta · Encargada", "Primero lo primero: nadie entra en la Obra sin casco. Hay uno en el cofre brillante de allí arriba. ¡A por él!")
      ], function(){ MUNDO.quest = 1; mundoHUD(); mundoToast("Nueva misión: recoge tu casco"); });
    } else if(MUNDO.quest === 1){
      mundoSay([mPage("Marta · Encargada", "El cofre con tu casco está junto a las taquillas, arriba a la izquierda. Acércate y pulsa el botón de acción.")]);
    } else if(MUNDO.quest < 17){
      mundoSay([mPage("Marta · Encargada", "Vas bien: " + mundoSellos() + " de 5 sellos. Tu misión ahora: " + mundoObjective().toLowerCase() + ".")]);
    } else {
      mundoSay([mPage("Marta · Encargada", "¡Certificado en mano! Sabía que lo conseguirías, Vigía.")]);
    }
  }, function(){ return MUNDO.quest === 0; }),
  mNpcSpot("juan", 20.5, 42.5, "Juan", "Compañero", "#2196f3", "#ffffff", function(){
    mOptionalQuiz("optJuan", "Juan · Compañero",
      "¡Eh! Soy Juan. Antes de salir, una rápida de señales, que caen en el examen.",
      "Una señal triangular amarilla con borde negro significa…",
      ["Prohibición: no se puede hacer", "Advertencia: hay un peligro cerca", "Obligación: hay que hacerlo así"],
      1, "Eso es: triángulo amarillo = advertencia de peligro. El círculo rojo prohíbe y el círculo azul obliga.",
      "Triángulo amarillo, advertencia. ¡Eso ya lo tienes dominado!");
  }),
  mChestSpot("cofre-casco", 8.5, 30.5, "casco", "Casco de seguridad",
    "Dentro hay un casco blanco reluciente, justo de tu talla. Te lo pones y te queda perfecto.", 1),
  mSignSpot("senal-vest", 5.5, 45.5, "Señales de seguridad",
    "Rojo: prohibición y peligro. Amarillo: advertencia. Azul: obligación. Verde: salvamento y salida segura. Apréndetelas, salen en todas las zonas.", "!", "#ffb300"),
  mSaveSpot("save-vest", 26.5, 45.5, "Vestuarios"),

  /* ---------- Obra ---------- */
  mNpcSpot("paco", 15.5, 8.5, "Paco", "Capataz", "#ff7043", "#ffb300", function(){
    if(MUNDO.quest === 2){
      mundoSay([
        mPage("Paco · Capataz", "¡Ese casco te queda de lujo! Soy Paco. Mi obra tiene 3 riesgos escondidos y necesito tus ojos de Vigía."),
        mPage("Paco · Capataz", "Inspecciona el andamio, el cable del suelo y la carga suspendida. Cada uno te hará una pregunta: acierta y quedará arreglado."),
        mPage("Paco · Capataz", "Cuidado con pisar el cable pelado: da calambre y quita vida. Cuando termines, vuelve y te doy el sello.")
      ], function(){ MUNDO.quest = 3; mundoHUD(); mundoToast("Nueva misión: inspecciona los 3 riesgos"); });
    } else if(MUNDO.quest === 3){
      mundoSay([mPage("Paco · Capataz", "Te quedan " + (3 - mundoCountFlags(["riesgoAndamio","riesgoCable","riesgoCarga"])) +
        " riesgos por inspeccionar: andamio a la izquierda, cable abajo a la derecha y carga arriba a la derecha.")]);
    } else if(MUNDO.quest === 4){
      mundoSay([
        mPage("Paco · Capataz", "¡Obra segura! Andamio con barandilla, cable retirado y carga bien eslingada. Toma tu sello."),
        mPage("Paco · Capataz", "La puerta del Taller, a la derecha, ya está abierta. Lucía te espera allí.")
      ], function(){ mundoGiveSello("selloObra", "la Obra", 5, "Puerta al Taller"); });
    } else {
      mundoSay([mPage("Paco · Capataz", "Mi obra nunca estuvo tan segura. ¡Gracias, Vigía!")]);
    }
  }, function(){ return MUNDO.quest === 2 || MUNDO.quest === 4; }),
  mNpcSpot("ana", 7.5, 16.5, "Ana", "Albañila", "#ab47bc", "#ffd54f", function(){
    mOptionalQuiz("optAna", "Ana · Albañila",
      "Soy Ana. Trabajo en altura casi cada día, así que esta me la sé.",
      "¿A partir de qué altura hay que protegerse contra caídas con barandilla o arnés?",
      ["Solo a partir de 5 metros", "A partir de 2 metros", "Nunca, si tienes equilibrio"],
      1, "Correcto: desde 2 metros ya hay riesgo grave de caída. Barandilla, red o arnés anclado, siempre.",
      "Desde 2 metros, protección siempre. ¡Bien aprendido!");
  }),
  {id:"riesgo-andamio", kind:"object", x:11.5, y:5.5, name:"Andamio", prompt:"Inspeccionar el andamio", symbol:"!",
   mark:function(){ return MUNDO.quest === 3 && !mFlag("riesgoAndamio"); },
   done:function(){ return mFlag("riesgoAndamio"); },
   act:function(){
     if(mFlag("riesgoAndamio")){ mundoSay([mPage("Andamio", "Ya tiene barandilla, rodapié y acceso seguro. Perfecto.")]); return; }
     if(MUNDO.quest !== 3){ mundoSay([mPage("Andamio", "Un andamio alto… Le falta la barandilla. Paco te dirá qué hacer.")]); return; }
     mundoSay([mPage("Riesgo · Andamio", "El andamio no tiene barandilla en el nivel superior. Una caída desde ahí sería gravísima.")].concat(
       mQuiz("Riesgo · Andamio", "¿Qué hay que poner antes de subir a trabajar?",
         ["Nada, si subes con cuidado", "Barandilla, barra intermedia y rodapié", "Solo un cartel de aviso"],
         1, "¡Arreglado! Barandilla a 1 metro, barra intermedia y rodapié para que no caigan herramientas.",
         function(){ MUNDO.flags.riesgoAndamio = true; mundoCheckObra(); })));
   }},
  {id:"riesgo-cable", kind:"object", x:19.5, y:15.5, name:"Cable pelado", prompt:"Inspeccionar el cable", symbol:"!",
   mark:function(){ return MUNDO.quest === 3 && !mFlag("riesgoCable"); },
   done:function(){ return mFlag("riesgoCable"); },
   act:function(){
     if(mFlag("riesgoCable")){ mundoSay([mPage("Cable", "Cable retirado y zona limpia. Sin calambrazos.")]); return; }
     if(MUNDO.quest !== 3){ mundoSay([mPage("Cable pelado", "¡Chisporrotea! No lo pises. Paco te dirá qué hacer.")]); return; }
     mundoSay([mPage("Riesgo · Cable", "Un cable pelado cruza el paso, con los hilos de cobre al aire. Peligro eléctrico total.")].concat(
       mQuiz("Riesgo · Cable", "¿Cuál es la actuación correcta?",
         ["Pisarlo con botas de goma y seguir", "Apartarlo con la mano, total es un cable", "No tocarlo, señalizar la zona y avisar a un electricista"],
         2, "¡Arreglado! Nunca toques un cable dañado: señaliza, aparta a la gente y que lo repare un electricista.",
         function(){ MUNDO.flags.riesgoCable = true; mundoCheckObra(); })));
   }},
  {id:"riesgo-carga", kind:"object", x:22.5, y:9.5, name:"Carga suspendida", prompt:"Inspeccionar la carga", symbol:"!",
   mark:function(){ return MUNDO.quest === 3 && !mFlag("riesgoCarga"); },
   done:function(){ return mFlag("riesgoCarga"); },
   act:function(){
     if(mFlag("riesgoCarga")){ mundoSay([mPage("Carga", "La carga ya baja despacio, con la zona despejada.")]); return; }
     if(MUNDO.quest !== 3){ mundoSay([mPage("Carga suspendida", "Una carga enorme cuelga de la grúa. Mejor no pasar por debajo.")]); return; }
     mundoSay([mPage("Riesgo · Carga", "La grúa sostiene una carga pesada y la gente pasa justo por debajo. Si se suelta…")].concat(
       mQuiz("Riesgo · Carga", "¿Qué regla hay que cumplir con las cargas suspendidas?",
         ["Pasar rápido por debajo", "Nunca pasar ni trabajar bajo una carga suspendida", "Sujetarla con las manos para guiarla"],
         1, "¡Arreglado! Zona despejada y señalizada: jamás bajo la carga, y guiarla con cuerdas desde lejos.",
         function(){ MUNDO.flags.riesgoCarga = true; mundoCheckObra(); })));
   }},
  mChestSpot("cofre-guantes", 28.5, 21.5, "guantes", "Guantes de trabajo",
    "Unos guantes de trabajo resistentes, perfectos para no cortarte ni quemarte las manos."),
  mSignSpot("senal-obra", 27.5, 14.5, "EPIs obligatorios",
    "En la obra: casco siempre, calzado de seguridad, guantes según la tarea y arnés en altura. El EPI no es un adorno, es tu escudo.", "!", "#e4002b"),
  mSaveSpot("save-obra", 3.5, 21.5, "La Obra"),

  /* ---------- Taller ---------- */
  mNpcSpot("lucia", 48.5, 8.5, "Lucía", "Mecánica jefa", "#26a69a", "#ffffff", function(){
    if(MUNDO.quest === 5){
      mundoSay([
        mPage("Lucía · Mecánica jefa", "¡El Vigía en persona! Soy Lucía. Mi taladro lleva días sin resguardo y alguien ha escondido mis gafas de seguridad."),
        mPage("Lucía · Mecánica jefa", "Revisa el taladro de la izquierda y busca las gafas en el cofre del fondo. Con las dos cosas, te doy el sello del Taller."),
        mPage("Lucía · Mecánica jefa", "Y ojo con el charco junto a las máquinas: resbala que da gusto.")
      ], function(){ MUNDO.quest = 6; mundoHUD(); mundoToast("Nueva misión: taladro y gafas"); });
    } else if(MUNDO.quest === 6){
      mundoSay([mPage("Lucía · Mecánica jefa", "Te falta: " +
        [!mFlag("riesgoTaladro") ? "revisar el taladro" : null, !mFlag("gafas") ? "encontrar las gafas" : null]
          .filter(Boolean).join(" y ") + ".")]);
    } else if(MUNDO.quest === 7){
      mundoSay([
        mPage("Lucía · Mecánica jefa", "Taladro con resguardo y gafas puestas. Así sí se trabaja. Toma el sello del Taller."),
        mPage("Lucía · Mecánica jefa", "La puerta del Almacén, a la derecha, está abierta. Omar te espera entre cajas.")
      ], function(){ mundoGiveSello("selloTaller", "el Taller", 8, "Puerta al Almacén"); });
    } else {
      mundoSay([mPage("Lucía · Mecánica jefa", "El taller ronronea como un gato. Gracias por tu ayuda.")]);
    }
  }, function(){ return MUNDO.quest === 5 || MUNDO.quest === 7; }),
  mNpcSpot("diego", 40.5, 21.5, "Diego", "Aprendiz", "#5c6bc0", "#ffd54f", function(){
    mOptionalQuiz("optDiego", "Diego · Aprendiz",
      "Soy Diego, el aprendiz. Aquí el ruido es tremendo algunos días.",
      "Si en el taller hay mucho ruido, ¿qué debes usar?",
      ["Tapones o cascos de protección auditiva", "Música más alta en los auriculares", "Nada, el oído se acostumbra"],
      0, "Eso es: protección auditiva. El ruido daña el oído poco a poco y no se recupera.",
      "Protección auditiva siempre que haya ruido. ¡Aprendido!");
  }),
  {id:"riesgo-taladro", kind:"object", x:42.5, y:7.5, name:"Taladro", prompt:"Revisar el taladro", symbol:"!",
   mark:function(){ return MUNDO.quest === 6 && !mFlag("riesgoTaladro"); },
   done:function(){ return mFlag("riesgoTaladro"); },
   act:function(){
     if(mFlag("riesgoTaladro")){ mundoSay([mPage("Taladro", "Resguardo puesto y broca firme. A taladrar seguro.")]); return; }
     if(MUNDO.quest !== 6){ mundoSay([mPage("Taladro", "Al taladro le falta el resguardo de la broca. Lucía lo sabe…")]); return; }
     mundoSay([mPage("Riesgo · Taladro", "El taladro no tiene resguardo y la broca gira al aire. Un guante o una manga suelta y… desastre.")].concat(
       mQuiz("Riesgo · Taladro", "¿Qué hay que hacer antes de usarlo?",
         ["Usarlo sin guantes y ya está", "Poner el resguardo, gafas y nada de ropa suelta", "Taladrar muy despacio"],
         1, "¡Arreglado! Resguardo en su sitio, gafas de seguridad y fuera mangas sueltas, pulseras y pelo suelto.",
         function(){ MUNDO.flags.riesgoTaladro = true; mundoCheckTaller(); })));
   }},
  mChestSpot("cofre-gafas", 60.5, 21.5, "gafas", "Gafas de seguridad",
    "¡Las gafas de Lucía! Estaban en el cofre del fondo, entre trapos. Se las llevas puestas, que también te quedan bien."),
  mSignSpot("senal-taller", 58.5, 7.5, "Ruido y orden",
    "Herramienta que usas, herramienta que guardas. Un taller ordenado evita tropiezos, cortes y búsquedas eternas.", "!", "#2196f3"),
  mSaveSpot("save-taller", 35.5, 21.5, "El Taller"),

  /* ---------- Almacén ---------- */
  mNpcSpot("omar", 81.5, 8.5, "Omar", "Jefe de almacén", "#7e57c2", "#ffb300", function(){
    if(MUNDO.quest === 8){
      mundoSay([
        mPage("Omar · Jefe de almacén", "Bienvenido a mi reino de cajas. Soy Omar. Aquí hay tres cosas que me quitan el sueño."),
        mPage("Omar · Jefe de almacén", "La estantería alta, la carretilla que corre demasiado y mi chaleco reflectante perdido en un cofre. Revísalo todo y el sello es tuyo."),
        mPage("Omar · Jefe de almacén", "Cuidado con la mancha de aceite del suelo: más de uno ha patinado.")
      ], function(){ MUNDO.quest = 9; mundoHUD(); mundoToast("Nueva misión: estantería, carretilla y chaleco"); });
    } else if(MUNDO.quest === 9){
      mundoSay([mPage("Omar · Jefe de almacén", "Te queda: " +
        [!mFlag("riesgoEstanteria") ? "la estantería" : null,
         !mFlag("riesgoCarretilla") ? "la carretilla" : null,
         !mFlag("chaleco") ? "el chaleco" : null].filter(Boolean).join(", ") + ".")]);
    } else if(MUNDO.quest === 10){
      mundoSay([
        mPage("Omar · Jefe de almacén", "Estantería segura, carretilla a paso lento y chaleco puesto. Toma el sello del Almacén."),
        mPage("Omar · Jefe de almacén", "Baja a la Oficina por la puerta del sur. Sara te espera con su silla famosa.")
      ], function(){ mundoGiveSello("selloAlmacen", "el Almacén", 11, "Puerta a la Oficina"); });
    } else {
      mundoSay([mPage("Omar · Jefe de almacén", "Ni una caja fuera de sitio. Así da gusto.")]);
    }
  }, function(){ return MUNDO.quest === 8 || MUNDO.quest === 10; }),
  mNpcSpot("bea", 73.5, 21.5, "Bea", "Moza de almacén", "#ec407a", "#ffffff", function(){
    mOptionalQuiz("optBea", "Bea · Moza de almacén",
      "Soy Bea. Muevo cajas todo el día, así que de espaldas sé un rato.",
      "Para levantar una caja pesada del suelo, lo correcto es…",
      ["Doblar la espalda y tirar fuerte", "Flexionar las piernas, espalda recta y carga pegada al cuerpo", "Pedir que la levante otro siempre"],
      1, "Exacto: piernas flexionadas, espalda recta y la carga cerca. Y si pesa demasiado, ayuda o carretilla.",
      "Piernas, espalda recta y carga pegada. ¡Espalda a salvo!");
  }),
  {id:"riesgo-estanteria", kind:"object", x:72.5, y:7.5, name:"Estantería", prompt:"Revisar la estantería", symbol:"!",
   mark:function(){ return MUNDO.quest === 9 && !mFlag("riesgoEstanteria"); },
   done:function(){ return mFlag("riesgoEstanteria"); },
   act:function(){
     if(mFlag("riesgoEstanteria")){ mundoSay([mPage("Estantería", "Anclada a la pared y con lo pesado abajo. Ni se mueve.")]); return; }
     if(MUNDO.quest !== 9){ mundoSay([mPage("Estantería", "La estantería se balancea un poco… Omar debería mirarla.")]); return; }
     mundoSay([mPage("Riesgo · Estantería", "La estantería está cargada hasta arriba, con lo más pesado en lo alto, y no está anclada. Como se caiga…")].concat(
       mQuiz("Riesgo · Estantería", "¿Cómo se deja segura una estantería?",
         ["Lo pesado arriba, para verlo mejor", "Anclada a la pared y lo pesado en los estantes bajos", "Apoyando cajas delante para que no caiga"],
         1, "¡Arreglado! Anclaje a la pared, cargas pesadas abajo y nada de trepar por ella: escalera siempre.",
         function(){ MUNDO.flags.riesgoEstanteria = true; mundoCheckAlmacen(); })));
   }},
  {id:"riesgo-carretilla", kind:"object", x:89.5, y:18.5, name:"Carretilla", prompt:"Revisar la carretilla", symbol:"!",
   mark:function(){ return MUNDO.quest === 9 && !mFlag("riesgoCarretilla"); },
   done:function(){ return mFlag("riesgoCarretilla"); },
   act:function(){
     if(mFlag("riesgoCarretilla")){ mundoSay([mPage("Carretilla", "Ahora circula despacio, con el claxon en las esquinas.")]); return; }
     if(MUNDO.quest !== 9){ mundoSay([mPage("Carretilla", "La carretilla pasa zumbando. ¡Qué peligro en las esquinas!")]); return; }
     mundoSay([mPage("Riesgo · Carretilla", "La carretilla circula rápido, con la carga alta tapando la vista del conductor. Atropello cantado.")].concat(
       mQuiz("Riesgo · Carretilla", "¿Cómo debe circular una carretilla elevadora?",
         ["Rápido, que hay prisa", "Despacio, carga baja y claxon en cruces y esquinas", "Con la carga alta para ver por debajo"],
         1, "¡Arreglado! Velocidad de paso de persona, carga baja e inclinada atrás, y peatones por sus pasillos.",
         function(){ MUNDO.flags.riesgoCarretilla = true; mundoCheckAlmacen(); })));
   }},
  mChestSpot("cofre-chaleco", 69.5, 21.5, "chaleco", "Chaleco reflectante",
    "¡El chaleco reflectante de Omar! Amarillo y brillante: ahora la carretilla te ve de lejos."),
  mChestSpot("cofre-botas", 93.5, 7.5, "botas", "Botas de seguridad",
    "Botas con puntera reforzada. Si te cae una caja en el pie, ni te enteras."),
  mSaveSpot("save-almacen", 93.5, 21.5, "El Almacén"),

  /* ---------- Oficina ---------- */
  mNpcSpot("sara", 81.5, 31.5, "Sara", "Responsable de oficina", "#fb8c00", null, function(){
    if(MUNDO.quest === 11){
      mundoSay([
        mPage("Sara · Oficina", "Hola, Vigía. Soy Sara. Aquí no hay grúas, pero la espalda y los ojos también se lesionan… en silencio."),
        mPage("Sara · Oficina", "Revisa los tres puestos: la silla, la pantalla y los cables. Cada uno esconde una pregunta."),
        mPage("Sara · Oficina", "Si los dejas bien, te doy el sello y se abre la puerta del Hospital.")
      ], function(){ MUNDO.quest = 12; mundoHUD(); mundoToast("Nueva misión: revisa los 3 puestos"); });
    } else if(MUNDO.quest === 12){
      mundoSay([mPage("Sara · Oficina", "Te quedan " + (3 - mundoCountFlags(["puestoSilla","puestoPantalla","puestoCables"])) +
        " puestos por revisar: silla a la izquierda, pantalla a la derecha y cables abajo a la derecha.")]);
    } else if(MUNDO.quest === 13){
      mundoSay([
        mPage("Sara · Oficina", "Silla regulada, pantalla a la altura de los ojos y cables recogidos. Toma el sello de la Oficina."),
        mPage("Sara · Oficina", "La doctora Nora te espera en el Hospital, a la izquierda. ¡Ya casi tienes tu certificado!")
      ], function(){ mundoGiveSello("selloOficina", "la Oficina", 14, "Puerta al Hospital"); });
    } else {
      mundoSay([mPage("Sara · Oficina", "Todos trabajando con la espalda recta. Qué orgullo.")]);
    }
  }, function(){ return MUNDO.quest === 11 || MUNDO.quest === 13; }),
  mNpcSpot("luis", 73.5, 45.5, "Luis", "Administrativo", "#00897b", null, function(){
    mOptionalQuiz("optLuis", "Luis · Administrativo",
      "Soy Luis. Llevo 6 horas sin levantarme de la silla y ya me duele todo.",
      "¿Cada cuánto conviene hacer una pausa activa si trabajas sentado?",
      ["Una vez al día, al salir", "Cada hora, levantarse y moverse unos minutos", "Nunca, la silla es cómoda"],
      1, "Eso es: cada hora, unos minutos de pie, estirar y mirar a lo lejos. Tu espalda y tus ojos lo notan.",
      "Pausa activa cada hora. ¡A estirar se ha dicho!");
  }),
  {id:"puesto-silla", kind:"object", x:72.5, y:31.5, name:"Puesto 1 · Silla", prompt:"Revisar la silla", symbol:"!",
   mark:function(){ return MUNDO.quest === 12 && !mFlag("puestoSilla"); },
   done:function(){ return mFlag("puestoSilla"); },
   act:function(){
     if(mFlag("puestoSilla")){ mundoSay([mPage("Silla", "Altura perfecta: pies apoyados y rodillas a 90 grados.")]); return; }
     if(MUNDO.quest !== 12){ mundoSay([mPage("Silla", "La silla está bajísima y sin respaldo regulado. Sara lo sabe…")]); return; }
     mundoSay([mPage("Puesto 1 · Silla", "La silla está tan baja que quien se sienta parece un niño en mesa de mayores. Espalda encorvada todo el día.")].concat(
       mQuiz("Puesto 1 · Silla", "¿Cómo se regula bien la silla?",
         ["Lo más baja posible", "Pies apoyados en el suelo, rodillas a 90° y respaldo en la zona lumbar", "Sin respaldo, para estar atento"],
         1, "¡Puesto arreglado! Pies planos, rodillas y codos a 90°, y el respaldo sujetando la parte baja de la espalda.",
         function(){ MUNDO.flags.puestoSilla = true; mundoCheckOficina(); })));
   }},
  {id:"puesto-pantalla", kind:"object", x:89.5, y:31.5, name:"Puesto 2 · Pantalla", prompt:"Revisar la pantalla", symbol:"!",
   mark:function(){ return MUNDO.quest === 12 && !mFlag("puestoPantalla"); },
   done:function(){ return mFlag("puestoPantalla"); },
   act:function(){
     if(mFlag("puestoPantalla")){ mundoSay([mPage("Pantalla", "A la altura de los ojos y sin reflejos. Vista descansada.")]); return; }
     if(MUNDO.quest !== 12){ mundoSay([mPage("Pantalla", "La pantalla está de lado y con un reflejo tremendo de la ventana.")]); return; }
     mundoSay([mPage("Puesto 2 · Pantalla", "La pantalla está baja, de lado y con el reflejo de la ventana justo en la cara. Cuello y ojos sufriendo.")].concat(
       mQuiz("Puesto 2 · Pantalla", "¿Dónde va bien colocada la pantalla?",
         ["De frente, borde superior a la altura de los ojos y sin reflejos", "A un lado, para girar el cuello", "Muy cerca, a 20 cm de la cara"],
         0, "¡Puesto arreglado! De frente, a unos 50-70 cm, borde superior a la altura de los ojos y perpendicular a la ventana.",
         function(){ MUNDO.flags.puestoPantalla = true; mundoCheckOficina(); })));
   }},
  {id:"puesto-cables", kind:"object", x:89.5, y:43.5, name:"Puesto 3 · Cables", prompt:"Revisar los cables", symbol:"!",
   mark:function(){ return MUNDO.quest === 12 && !mFlag("puestoCables"); },
   done:function(){ return mFlag("puestoCables"); },
   act:function(){
     if(mFlag("puestoCables")){ mundoSay([mPage("Cables", "Cables recogidos en su canaleta. Paso libre y seguro.")]); return; }
     if(MUNDO.quest !== 12){ mundoSay([mPage("Cables", "Hay cables cruzando el paso como serpientes. Tropiezo seguro.")]); return; }
     mundoSay([mPage("Puesto 3 · Cables", "Los cables cruzan el pasillo a ras de suelo y hay un enchufe múltiple cargado hasta arriba.")].concat(
       mQuiz("Puesto 3 · Cables", "¿Qué hay que hacer con esos cables?",
         ["Dejarlos, total se ven", "Recogerlos en canaletas y no sobrecargar los enchufes", "Taparlos con una alfombra"],
         1, "¡Puesto arreglado! Cables por canaleta, paso libre y enchufes sin sobrecargar: menos tropiezos y menos riesgo de incendio.",
         function(){ MUNDO.flags.puestoCables = true; mundoCheckOficina(); })));
   }},
  mChestSpot("cofre-mascarilla", 69.5, 45.5, "mascarilla", "Mascarilla",
    "Una mascarilla de las buenas, para polvo y productos químicos. Directa a tu equipo."),
  mSaveSpot("save-oficina", 93.5, 45.5, "La Oficina"),

  /* ---------- Hospital ---------- */
  mNpcSpot("nora", 48.5, 31.5, "Dra. Nora", "Doctora", "#e4002b", null, function(){
    if(MUNDO.quest === 14){
      mundoSay([
        mPage("Dra. Nora", "Así que tú eres el Vigía del que hablan todos. Soy la doctora Nora. Tienes 4 sellos… te falta el mío, el del Hospital."),
        mPage("Dra. Nora", "Examen final de primeros auxilios: el DEA de la derecha, el maniquí de RCP de abajo, el cartel de atragantamiento de la izquierda y un botiquín en el cofre."),
        mPage("Dra. Nora", "Aprueba las tres preguntas, trae el botiquín y el certificado de Vigía es tuyo.")
      ], function(){ MUNDO.quest = 15; mundoHUD(); mundoToast("Examen final: DEA, RCP, atragantamiento y botiquín"); });
    } else if(MUNDO.quest === 15){
      mundoSay([mPage("Dra. Nora", "Te falta: " +
        [!mFlag("examDEA") ? "la pregunta del DEA" : null,
         !mFlag("examRCP") ? "la de RCP" : null,
         !mFlag("examAtrag") ? "la de atragantamiento" : null,
         !mFlag("botiquin") ? "el botiquín del cofre" : null].filter(Boolean).join(", ") + ".")]);
    } else if(MUNDO.quest === 16){
      mundoSay([
        mPage("Dra. Nora", "DEA, RCP y atragantamiento aprobados, y el botiquín completo. ¡Examen superado, Vigía!"),
        mPage("Dra. Nora", "Con los 5 sellos de las zonas, te entrego tu certificado oficial de Vigía de la prevención.")
      ], function(){
        MUNDO.flags.selloHospital = true;
        MUNDO.points += 25;
        MUNDO.quest = 17;
        MUNDO.finished = true;
        playSound("success"); buzz([20,60,20,60,40]);
        mundoHUD();
        mundoShowEnding();
      });
    } else if(MUNDO.quest < 14){
      mundoSay([mPage("Dra. Nora", "Hola. Cuando tengas los sellos de la Obra, el Taller, el Almacén y la Oficina, ven a verme: tu examen final será aquí.")]);
    } else {
      mundoSay([mPage("Dra. Nora", "Certificado en mano y equipo completo. El centro está en buenas manos, Vigía.")]);
    }
  }, function(){ return MUNDO.quest === 14 || MUNDO.quest === 16; }),
  mNpcSpot("ivan", 40.5, 45.5, "Iván", "Enfermero", "#00acc1", null, function(){
    mOptionalQuiz("optIvan", "Iván · Enfermero",
      "Soy Iván. Aquí vemos de todo, así que el número importante lo llevo tatuado en la memoria.",
      "Ante una emergencia grave, ¿qué número llamas en España y Europa?",
      ["El 112", "El 091 solamente", "El de la empresa, cuando abran"],
      0, "El 112: gratuito, funciona sin cobertura de tu compañía y coordina ambulancia, bomberos y policía.",
      "112, siempre. ¡Ese no se olvida!");
  }),
  {id:"exam-dea", kind:"object", x:58.5, y:31.5, name:"DEA", prompt:"Examen: el DEA", symbol:"+",
   mark:function(){ return MUNDO.quest === 15 && !mFlag("examDEA"); },
   done:function(){ return mFlag("examDEA"); },
   act:function(){
     if(mFlag("examDEA")){ mundoSay([mPage("DEA", "Encender, parches, apartarse y descarga. Lo tienes.")]); return; }
     if(MUNDO.quest !== 15){ mundoSay([mPage("DEA", "Un desfibrilador externo automático. En el examen final, la doctora te preguntará por él.")]); return; }
     mundoSay([mPage("Examen · DEA", "Una persona se desploma y no respira. Traen el DEA y lo enciendes. El aparato analiza el ritmo…")].concat(
       mQuiz("Examen · DEA", "¿Qué haces mientras el DEA analiza y cuando avisa de descarga?",
         ["Seguir tocando a la persona para sujetarla", "Apartarte y que nadie la toque hasta que descargue", "Quitar los parches, que dan calambre"],
         1, "¡Correcto! Nadie toca a la persona durante el análisis y la descarga. Después, reanuda las compresiones enseguida.",
         function(){ MUNDO.flags.examDEA = true; mundoCheckHospital(); })));
   }},
  {id:"exam-rcp", kind:"object", x:58.5, y:43.5, name:"Maniquí de RCP", prompt:"Examen: la RCP", symbol:"+",
   mark:function(){ return MUNDO.quest === 15 && !mFlag("examRCP"); },
   done:function(){ return mFlag("examRCP"); },
   act:function(){
     if(mFlag("examRCP")){ mundoSay([mPage("Maniquí de RCP", "30 compresiones y 2 ventilaciones, a 100-120 por minuto.")]); return; }
     if(MUNDO.quest !== 15){ mundoSay([mPage("Maniquí de RCP", "El maniquí de prácticas. En el examen final tocará comprimir de verdad… bueno, casi.")]); return; }
     mundoSay([mPage("Examen · RCP", "El maniquí no respira. Has llamado al 112 y empiezas la reanimación.")].concat(
       mQuiz("Examen · RCP", "¿Cuál es el ritmo correcto de compresiones en un adulto?",
         ["30 compresiones y 2 ventilaciones, a 100-120 por minuto", "10 compresiones y 10 ventilaciones, despacio", "Solo ventilaciones, sin comprimir"],
         0, "¡Correcto! Centro del pecho, 5-6 cm de profundidad, 100-120 por minuto y 30:2. Sin parar hasta que llegue ayuda.",
         function(){ MUNDO.flags.examRCP = true; mundoCheckHospital(); })));
   }},
  {id:"exam-atrag", kind:"object", x:38.5, y:31.5, name:"Cartel de atragantamiento", prompt:"Examen: atragantamiento", symbol:"+",
   mark:function(){ return MUNDO.quest === 15 && !mFlag("examAtrag"); },
   done:function(){ return mFlag("examAtrag"); },
   act:function(){
     if(mFlag("examAtrag")){ mundoSay([mPage("Atragantamiento", "5 golpes en la espalda y 5 compresiones abdominales. Dominado.")]); return; }
     if(MUNDO.quest !== 15){ mundoSay([mPage("Atragantamiento", "El cartel explica la maniobra de Heimlich. En el examen final caerá seguro.")]); return; }
     mundoSay([mPage("Examen · Atragantamiento", "Una persona se atraganta, no puede hablar ni toser y se lleva las manos al cuello.")].concat(
       mQuiz("Examen · Atragantamiento", "¿Qué haces?",
         ["Darle agua para que trague", "5 golpes en la espalda y, si no sale, 5 compresiones abdominales (Heimlich)", "Meterle los dedos en la boca a ciegas"],
         1, "¡Correcto! Inclínala hacia delante, 5 golpes entre los omóplatos y alterna con 5 compresiones sobre el ombligo. Si pierde el conocimiento, RCP y 112.",
         function(){ MUNDO.flags.examAtrag = true; mundoCheckHospital(); })));
   }},
  mChestSpot("cofre-botiquin", 61.5, 45.5, "botiquin", "Botiquín completo",
    "Un botiquín completo: guantes, gasas, vendas, tijeras y manta térmica. Justo lo que pidió la doctora."),
  {id:"trofeo", kind:"trophy", x:48.5, y:27.5, name:"Certificado", prompt:"Ver tu certificado",
   mark:function(){ return MUNDO.finished; },
   act:function(){
     if(MUNDO.finished){ mundoShowEnding(); }
     else mundoSay([mPage("Vitrina", "Aquí se guardará el certificado de Vigía. Cinco sellos y un examen te separan de él.")]);
   }},
  mSaveSpot("save-hospital", 35.5, 45.5, "El Hospital")
];


function mFurnitureSpot(id,x,y,icon,name,text){
  return {id:id, kind:"furniture", x:x, y:y, icon:icon, name:name, prompt:"Mirar: " + name,
    act:function(){ mundoSay([mPage(name, text)]); }};
}
MUNDO_SPOTS.push(
  mFurnitureSpot("mueble-mesa-vest",16.5,36.5,"table","Mesa de vestuarios",
    "Sobre la mesa, el parte del día firmado por Marta: «Sin incidentes». Alguien ha dibujado una estrella junto a tu nombre."),
  mFurnitureSpot("mueble-silla-oficina",76.5,31.5,"chair","Silla regulable",
    "Silla con respaldo lumbar y ruedas que no chirrían. Sara la regula cada mañana: pies planos y rodillas a 90 grados."),
  mFurnitureSpot("mueble-sofa-oficina",77.8,36.8,"sofa","Sofá de la oficina",
    "El sofá de las pausas activas. Cinco minutos aquí, mirando lejos, y la espalda lo nota. Historia del centro: este sofá llegó el día que se inauguró la Oficina."),
  mFurnitureSpot("mueble-ventana-oficina",72.5,27.2,"window","Ventana de la oficina",
    "Desde aquí se ve la Obra entera. El antiguo Vigía marcaba en el cristal, con un rotulador, dónde estaba cada riesgo."),
  mFurnitureSpot("mueble-espada-oficina",91.5,36.5,"sword","Vitrina de la espada",
    "Una espada de entrenamiento en su vitrina, con un cartel: «La herramienta más afilada es la que se guarda bien». Nadie la toca sin guantes."),
  mFurnitureSpot("mueble-escalera-taller",36.8,5.6,"ladder","Escalera del taller",
    "Escalera firme, con peldaños antideslizantes. Lucía insiste: nada de trepar por estanterías ni sillas con ruedas."),
  mFurnitureSpot("mueble-herramientas-taller",55.5,6.2,"toolbox","Caja de herramientas",
    "Llaves, martillo y taladro, cada uno en su hueco dibujado. Si falta una silueta, falta una herramienta: así lo controla Lucía."),
  mFurnitureSpot("mueble-extintor-almacen",68.8,11.2,"extinguisher","Extintor del almacén",
    "Extintor revisado y señalizado, sin cajas delante. Omar lo comprueba cada lunes: un extintor tapado es como no tenerlo."),
  mFurnitureSpot("mueble-escudo-hospital",52.5,27.4,"shield","Escudo del hospital",
    "El escudo del centro, con la estrella de los cinco sellos. Falta grabar el último nombre: podría ser el tuyo."),
  mFurnitureSpot("mueble-sofa-hospital",38.3,36.6,"sofa","Sofá de espera",
    "Aquí esperan las familias. La doctora Nora dice que un hospital tranquilo también cura: orden, calma y salidas libres."),
  mFurnitureSpot("mueble-cama-hospital",39.5,31.6,"bed","Cama de observación",
    "Cama preparada, con la manta térmica a mano. En el centro nadie espera tirado en el suelo: hay camas, botiquín y gente que sabe."),
  mFurnitureSpot("mueble-casa-obra",3.8,10.6,"house","Caseta de obra",
    "La caseta donde Paco guarda los planos. En la puerta, una foto antigua: el primer equipo del centro, con el antiguo Vigía en el centro."),
  mFurnitureSpot("mueble-arbol-obra",29.9,9.4,"tree","Árbol de la obra",
    "El único árbol de la Obra, protegido con una valla. Paco lo riega cada viernes: «Lo que se cuida, dura. Como las personas».")
);
