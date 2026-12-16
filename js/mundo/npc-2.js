/* js/mundo/npc.js : muebles y cosas interactuables de cada interior */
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
/* ============================================================
   js/mundo/rpg.js — capa RPG opcional del Mundo VIGÍA
   Laberintos, palancas, cofres secretos, coleccionables,
   encargos secundarios, tienda, niveles, insignias y eventos.
   Todo opcional: nada de esto bloquea la historia principal.
   ============================================================ */
var MUNDO_STARS = [
  {id:"estrella1", x:3.5, y:37.5}, {id:"estrella2", x:29.5, y:31.5},
  {id:"estrella3", x:12.5, y:11.5}, {id:"estrella4", x:26.5, y:11.5},
  {id:"estrella5", x:3.5, y:16.5}, {id:"estrella6", x:44.5, y:11.5},
  {id:"estrella7", x:61.5, y:11.5}, {id:"estrella8", x:74.5, y:11.5},
  {id:"estrella9", x:90.5, y:11.5}, {id:"estrella10", x:83.5, y:37.5},
  {id:"estrella11", x:94.5, y:38.5}, {id:"estrella12", x:52.5, y:42.5}
];
var MUNDO_RPG_GATES = [
  {id:"puertaEnergia", x:61, y:0.5, w:1, h:8.5, name:"Puerta de energía"}
];
var MUNDO_LEVELS = [
  {xp:0, title:"Aprendiz"}, {xp:50, title:"Vigía en prácticas"},
  {xp:120, title:"Vigía"}, {xp:220, title:"Vigía experto"},
  {xp:360, title:"Gran Vigía"}, {xp:540, title:"Leyenda del centro"},
  {xp:760, title:"Vigía legendario"}
];
function mundoRpgEnsure(){
  if(!MUNDO) return;
  if(typeof MUNDO.coins !== "number") MUNDO.coins = 0;
  if(typeof MUNDO.xp !== "number") MUNDO.xp = 0;
  if(typeof MUNDO.levelSeen !== "number") MUNDO.levelSeen = 1;
  if(typeof MUNDO.rpgLever !== "number") MUNDO.rpgLever = 0;
  if(typeof MUNDO.eventAt !== "number") MUNDO.eventAt = 0;
  if(typeof MUNDO.eventIdx !== "number") MUNDO.eventIdx = 0;
}
function mundoLevel(){
  mundoRpgEnsure();
  var lvl = 1;
  for(var i=0;i<MUNDO_LEVELS.length;i++) if(MUNDO.xp >= MUNDO_LEVELS[i].xp) lvl = i + 1;
  return lvl;
}
function mundoLevelTitle(){ return MUNDO_LEVELS[mundoLevel() - 1].title; }
function mundoNextLevelXp(){
  var lvl = mundoLevel();
  return lvl < MUNDO_LEVELS.length ? MUNDO_LEVELS[lvl].xp : null;
}
function mundoGainCoins(n){ mundoRpgEnsure(); MUNDO.coins = Math.max(0, MUNDO.coins + n); mundoHUD(); }
function mundoGainXp(n){
  mundoRpgEnsure();
  MUNDO.xp += n;
  var lvl = mundoLevel();
  if(lvl > MUNDO.levelSeen){
    MUNDO.levelSeen = lvl;
    if((lvl === 3 || lvl === 5) && MUNDO.maxHp < 8) MUNDO.maxHp++;
    MUNDO.hp = MUNDO.maxHp;
    playSound("success"); buzz([18,50,18,50,30]);
    mundoToast("★ ¡Nivel " + lvl + ": " + mundoLevelTitle() + "! Vida restaurada");
  }
  mundoHUD();
}
function mundoStarsGot(){
  return MUNDO_STARS.filter(function(s){ return mFlag(s.id); }).length;
}
function mundoSecretsGot(){
  return ["secreto-vest","secreto-obra","secreto-taller","secreto-almacen",
          "secreto-oficina","secreto-hospital"]
    .filter(function(f){ return mFlag(f); }).length;
}
function mundoEncargosGot(){
  return ["encargoNiaDone","encargoBrunoDone","encargoAlbaDone"]
    .filter(function(f){ return mFlag(f); }).length;
}
function mundoBadges(){
  mundoRpgEnsure();
  return [
    {name:"Primer sello", have:mundoSellos() >= 1},
    {name:"Explorador de secretos", have:mundoSecretsGot() >= 3},
    {name:"Coleccionista de estrellas", have:mundoStarsGot() >= 8},
    {name:"Manitas de palancas", have:mFlag("puertaEnergia")},
    {name:"Buen vecino", have:mundoEncargosGot() >= 2},
    {name:"Bolsillo de tuercas", have:MUNDO.coins >= 80},
    {name:"Gran Vigía", have:mundoLevel() >= 5},
    {name:"Certificado oficial", have:!!MUNDO.finished}
  ];
}
function mundoRpgStatsHTML(){
  mundoRpgEnsure();
  var next = mundoNextLevelXp();
  return '<div class="stats"><span>Nivel <b>' + mundoLevel() + ' · ' + esc(mundoLevelTitle()) + '</b></span>' +
    '<span>XP <b>' + MUNDO.xp + (next ? "/" + next : "") + '</b></span>' +
    '<span>Tuercas <b>⚙ ' + MUNDO.coins + '</b></span>' +
    '<span>Estrellas <b>' + mundoStarsGot() + '/12</b></span>' +
    '<span>Secretos <b>' + mundoSecretsGot() + '/6</b></span></div>';
}
function mundoBadgesHTML(){
  var items = mundoBadges().map(function(b){
    return '<li class="' + (b.have ? "done" : "") + '"><span class="box">' +
      (b.have ? "★" : "") + '</span><span>Insignia: ' + esc(b.name) + '</span></li>';
  }).join("");
  return '<ul class="mundo-missions">' + items + '</ul>';
}
function mundoEncargosHTML(){
  var rows = [
    {done:mFlag("encargoNiaDone"),
     text:"Nia (vestuarios): reúne 6 estrellas de prevención (" + Math.min(6, mundoStarsGot()) + "/6)"},
    {done:mFlag("encargoBrunoDone"),
     text:"Bruno (taller): recupera su llave inglesa perdida en la Obra"},
    {done:mFlag("encargoAlbaDone"),
     text:"Alba (oficina): visita las 6 zonas del centro (" +
       ["vestuarios","obra","taller","almacen","oficina","hospital"]
         .filter(function(z){ return mFlag("visita_" + z); }).length + "/6)"}
  ];
  return '<ul class="mundo-missions">' + rows.map(function(r){
    return '<li class="' + (r.done ? "done" : "") + '"><span class="box">' +
      (r.done ? "✓" : "★") + '</span><span>Encargo: ' + esc(r.text) + '</span></li>';
  }).join("") + '</ul>';
}
/* Laberintos y alcoba secreta: obstáculos opcionales, nunca en la ruta principal */
MUNDO_OBSTACLES.push(
  /* Jardín laberinto del Hospital, alrededor de la fuente */
  mObs(41,33.5,9,1,"hedge","Jardín del hospital"),
  mObs(53,33.5,1,6,"hedge"),
  mObs(45,40.5,9,1,"hedge"),
  mObs(41,37.5,1,5,"hedge"),
  /* Laberinto de cajas de la Oficina */
  mObs(75,38.5,7,1,"cratewall","Laberinto de cajas"),
  mObs(75,38.5,1,5,"cratewall"),
  mObs(79,41.5,6,1,"cratewall"),
  mObs(82,43.5,1,3,"cratewall"),
  /* Alcoba de herramientas del Taller (se abre con las palancas) */
  mObs(61,8.5,4,1,"machine","Alcoba de herramientas")
);
/* Trampas suaves extra que enseñan, fuera del camino obligatorio */
MUNDO_HAZARDS.push(
  {id:"mojado", x:77, y:31, w:3, h:1.4, type:"puddle", fixedBy:null,
   msg:"¡Suelo recién fregado y sin cartel! Resbalón tonto. Suelo mojado = cartel y paso con cuidado."},
  {id:"cable-alcoba", x:62, y:6, w:2, h:1.2, type:"cable", fixedBy:null,
   msg:"¡Un cable pelado en la alcoba! Ni en los rincones secretos se tocan cables dañados."}
);
function mSecretChest(id, x, y, icon, title, text, reward){
  return {id:id, kind:"chest", secret:true, icon:icon, x:x, y:y, name:title,
    prompt:"Abrir el cofre secreto",
    mark:function(){ return !mFlag(id); },
    act:function(){
      if(mFlag(id)){ mundoSay([mPage(title, "Ya lo abriste. El rincón guarda el recuerdo, no más tesoro.")]); return; }
      mundoSay([mPage("★ " + title, text)], function(){
        MUNDO.flags[id] = true;
        reward();
        playSound("success"); buzz([16,40,16]);
        mundoHUD();
      });
    }};
}
function mLeverSpot(id, x, y, colorName, color, order){
  return {id:id, kind:"lever", x:x, y:y, name:"Palanca " + colorName, color:color,
    prompt:"Accionar la palanca " + colorName,
    mark:function(){ return !mFlag("puertaEnergia"); },
    act:function(){
      mundoRpgEnsure();
      if(mFlag("puertaEnergia")){
        mundoSay([mPage("Palanca " + colorName, "La puerta de energía ya está abierta. La alcoba es tuya.")]);
        return;
      }
      if(MUNDO.rpgLever === order){
        MUNDO.rpgLever++;
        playSound("monitor"); buzz(14);
        if(MUNDO.rpgLever >= 3){
          MUNDO.flags.puertaEnergia = true;
          MUNDO.points += 20;
          mundoGainCoins(15); mundoGainXp(30);
          mundoSay([mPage("★ Puerta de energía",
            "¡Clac, clac, clac! Rojo, azul y verde en orden: la puerta de energía de la alcoba se abre. +15 tuercas.")]);
        } else {
          mundoSay([mPage("Palanca " + colorName,
            "¡Clac! Una luz se enciende sobre la puerta. Van " + MUNDO.rpgLever + " de 3, en el orden de las señales.")]);
        }
      } else {
        MUNDO.rpgLever = 0;
        playSound("fail"); buzz([20,40,20]);
        mundoSay([mPage("Palanca " + colorName,
          "Bzzz… orden equivocado y las luces se apagan. El cartel de la puerta lo dice: primero el color del peligro, luego el de obligación y al final el de salvamento.")]);
      }
      mundoHUD();
    }};
}
MUNDO_SPOTS.push(
  /* Cofres secretos y zonas secretas */
  mSecretChest("secreto-vest", 2.5, 31.5, "key", "Rincón del antiguo Vigía",
    "Detrás de las taquillas, el antiguo Vigía escondió una caja con tuercas y una nota: «Quien mira los rincones, encuentra». +25 tuercas.",
    function(){ mundoGainCoins(25); mundoGainXp(20); }),
  mSecretChest("secreto-obra", 30.5, 3.5, "star", "Cofre del andamio",
    "En lo alto de la Obra, un cofre con tuercas y un bocadillo intacto. La vida se restaura entera. +20 tuercas.",
    function(){ mundoGainCoins(20); mundoGainXp(20); MUNDO.hp = MUNDO.maxHp; }),
  mSecretChest("secreto-taller", 62.5, 3.5, "wrench", "Alcoba de herramientas",
    "La alcoba secreta de Lucía: herramientas brillantes, tuercas y el mapa de secretos del centro. Ahora los cofres secretos brillan en tu memoria. +30 tuercas.",
    function(){ mundoGainCoins(30); mundoGainXp(25); MUNDO.flags.mapaSecretos = true; }),
  mSecretChest("secreto-almacen", 67.5, 18.5, "shield", "Cofre entre cajas",
    "Entre caja y caja, un cofre olvidado con tuercas y un escudo de repuesto. +25 tuercas y vida restaurada.",
    function(){ mundoGainCoins(25); mundoGainXp(20); MUNDO.hp = MUNDO.maxHp; }),
  mSecretChest("secreto-oficina", 80.5, 45.5, "star", "Premio del laberinto",
    "¡Has salido del laberinto de cajas de la Oficina! Premio: un montón de tuercas del fondo de pausas activas. +35 tuercas.",
    function(){ mundoGainCoins(35); mundoGainXp(25); }),
  mSecretChest("secreto-hospital", 51.5, 39.5, "medkit", "Jardín secreto",
    "En el corazón del jardín laberinto, junto a la fuente, un botiquín de jardín y tuercas. Vida restaurada. +25 tuercas.",
    function(){ mundoGainCoins(25); mundoGainXp(25); MUNDO.hp = MUNDO.maxHp; }),
  /* Puzle de palancas del Taller: rojo, azul, verde */
  mLeverSpot("palanca-roja", 52.5, 11.5, "roja", "#e4002b", 0),
  mLeverSpot("palanca-azul", 36.5, 11.5, "azul", "#2196f3", 1),
  mLeverSpot("palanca-verde", 55.5, 21.5, "verde", "#00c853", 2),
  mSignSpot("senal-puerta-energia", 59.5, 10.5, "Puerta de energía",
    "Tres palancas guardan la alcoba: primero el color del peligro (rojo), luego el de obligación (azul) y al final el de salvamento (verde). Equivócate y empiezas de cero, sin castigo.", "!", "#ffd54f"),
  /* Tienda de Teo: intercambio de tuercas */
  mNpcSpot("teo", 24.5, 40.5, "Teo", "Tendero", "#ffb300", "#e4002b", function(){
    mundoRpgEnsure();
    mundoSay([{who:"Teo · Tendero",
      text:"¡Pasa, Vigía! Cambio tuercas ⚙ por cosas útiles. Tienes " + MUNDO.coins +
        " tuercas. Las estrellas y los cofres secretos son la mejor hucha.",
      choices:[
        {t:"Curación completa · 15 ⚙", act:function(){
          if(MUNDO.coins < 15){ mundoSay([mPage("Teo · Tendero", "Te faltan tuercas. Busca estrellas brillantes por las zonas: cada una da 5.")]); return; }
          MUNDO.coins -= 15; MUNDO.hp = MUNDO.maxHp; playSound("success"); buzz(14); mundoHUD();
          mundoSay([mPage("Teo · Tendero", "¡Como nuevo! Vida a tope. Cuídate ahí fuera.")]);
        }},
        {t:"Mapa de secretos · 30 ⚙", act:function(){
          if(mFlag("mapaSecretos")){ mundoSay([mPage("Teo · Tendero", "Ya tienes el mapa: 6 cofres secretos, uno por zona, más el jardín y el laberinto.")]); return; }
          if(MUNDO.coins < 30){ mundoSay([mPage("Teo · Tendero", "El mapa vale 30 tuercas. Los cofres secretos dan muchas, si los encuentras…")]); return; }
          MUNDO.coins -= 30; MUNDO.flags.mapaSecretos = true; playSound("success"); buzz(14); mundoHUD();
          mundoSay([mPage("Teo · Tendero",
            "Mapa comprado: hay un cofre secreto por zona. Vestuarios tras las taquillas, Obra arriba a la derecha, Taller tras la puerta de energía, Almacén entre cajas, Oficina al final del laberinto y Hospital en el jardín laberinto.")]);
        }},
        {t:"Corazón extra · 60 ⚙", act:function(){
          if(MUNDO.maxHp >= 8){ mundoSay([mPage("Teo · Tendero", "Ya tienes el corazón más grande que vendo. ¡Imparable!")]); return; }
          if(MUNDO.coins < 60){ mundoSay([mPage("Teo · Tendero", "El corazón extra vale 60 tuercas. Completa encargos y secretos y vuelve.")]); return; }
          MUNDO.coins -= 60; MUNDO.maxHp++; MUNDO.hp = MUNDO.maxHp;
          playSound("success"); buzz([16,40,16]); mundoHUD();
          mundoSay([mPage("Teo · Tendero", "¡Corazón extra instalado! Ahora aguantas " + MUNDO.maxHp + " golpes.")]);
        }},
        {t:"Solo miraba, gracias", act:function(){}}
      ]}]);
  }),
  /* Encargos secundarios */
  mNpcSpot("nia", 10.5, 42.5, "Nia", "Coleccionista", "#ffd54f", "#ab47bc", function(){
    if(mFlag("encargoNiaDone")){
      mundoSay([mPage("Nia · Coleccionista", "Tu colección de estrellas brilla más que la mía. ¡Gracias por enseñarme!")]);
    } else if(mundoStarsGot() >= 6){
      mundoSay([mPage("Nia · Coleccionista",
        "¡Seis estrellas de prevención! Sabía que tenías ojo de Vigía. Toma tu recompensa: 40 tuercas y mi respeto eterno.")],
        function(){
          MUNDO.flags.encargoNiaDone = true;
          mundoGainCoins(40); mundoGainXp(30); MUNDO.points += 15;
          playSound("success"); buzz([16,40,16]); mundoHUD();
        });
    } else {
      mundoSay([mPage("Nia · Coleccionista",
        "Colecciono estrellas de prevención: hay 12 escondidas por el centro y brillan al caminar cerca. " +
        "Si me enseñas 6, te doy 40 tuercas. Llevas " + mundoStarsGot() + "/6.")]);
    }
  }, function(){ return !mFlag("encargoNiaDone") && mundoStarsGot() >= 6; }),
  mNpcSpot("bruno", 38.5, 18.5, "Bruno", "Mecánico", "#78909c", "#ffb300", function(){
    if(mFlag("encargoBrunoDone")){
      mundoSay([mPage("Bruno · Mecánico", "Mi llave inglesa y yo, reunidos gracias a ti. El taller te debe una.")]);
    } else if(mFlag("llaveBruno")){
      mundoSay([mPage("Bruno · Mecánico", "¡Mi llave inglesa! Estaba en la Obra, claro. Toma 35 tuercas por el rescate.")],
        function(){
          MUNDO.flags.encargoBrunoDone = true;
          mundoGainCoins(35); mundoGainXp(30); MUNDO.points += 15;
          playSound("success"); buzz([16,40,16]); mundoHUD();
        });
    } else {
      MUNDO.flags.encargoBruno = true;
      mundoSay([mPage("Bruno · Mecánico",
        "He perdido mi llave inglesa en la Obra, por la zona del cable y las cajas. Si me la traes, te doy 35 tuercas. Brillará cuando te acerques.")]);
      mundoHUD();
    }
  }, function(){ return mFlag("llaveBruno") && !mFlag("encargoBrunoDone"); }),
  {id:"llave-bruno", kind:"object", x:26.5, y:16.5, name:"Llave inglesa de Bruno",
   prompt:"Recoger la llave inglesa", symbol:"★",
   mark:function(){ return mFlag("encargoBruno") && !mFlag("llaveBruno"); },
   done:function(){ return mFlag("llaveBruno"); },
   act:function(){
     if(mFlag("llaveBruno")){ mundoSay([mPage("Llave inglesa", "Ya la llevas en la mochila. Bruno te espera en el Taller.")]); return; }
     mundoSay([mPage("★ Llave inglesa", "¡Aquí está! La llave inglesa de Bruno, junto a las cajas de la Obra. Llévasela al Taller.")],
       function(){
         MUNDO.flags.llaveBruno = true;
         mundoGainXp(10); playSound("success"); buzz(14); mundoHUD();
       });
   }},
  mNpcSpot("alba", 94.5, 34.5, "Alba", "Exploradora", "#26a69a", "#ffd54f", function(){
    var visited = ["vestuarios","obra","taller","almacen","oficina","hospital"]
      .filter(function(z){ return mFlag("visita_" + z); }).length;
    if(mFlag("encargoAlbaDone")){
      mundoSay([mPage("Alba · Exploradora", "Seis zonas, cero rincones sin mirar. Así se conoce un centro.")]);
    } else if(visited >= 6){
      mundoSay([mPage("Alba · Exploradora",
        "¡Has pisado las 6 zonas! Vestuarios, Obra, Taller, Almacén, Oficina y Hospital. Recompensa de exploradora: 40 tuercas.")],
        function(){
          MUNDO.flags.encargoAlbaDone = true;
          mundoGainCoins(40); mundoGainXp(30); MUNDO.points += 15;
          playSound("success"); buzz([16,40,16]); mundoHUD();
        });
    } else {
      mundoSay([mPage("Alba · Exploradora",
        "Mi encargo es de exploradora: pisa las 6 zonas del centro y vuelve. Llevas " + visited +
        "/6. Al completarlas te doy 40 tuercas.")]);
    }
  }, function(){
    return !mFlag("encargoAlbaDone") &&
      ["vestuarios","obra","taller","almacen","oficina","hospital"]
        .every(function(z){ return mFlag("visita_" + z); });
  })
);
/* Eventos aleatorios de prevención: breves, con recompensa y sin bloquear */
var MUNDO_EVENTS = [
  {who:"¡Simulacro de alarma!", q:"Suena la alarma de incendio en todo el centro. ¿Qué haces?",
   options:["Salir con calma por la ruta de evacuación, sin ascensor",
            "Recoger tus cosas tranquilamente antes de salir",
            "Esconderte hasta que pare el ruido"],
   ok:0, explain:"¡Bien! Evacuar con calma, por las escaleras y al punto de encuentro. En un simulacro se practica como si fuera de verdad."},
  {who:"¡Caja tambaleante!", q:"Una caja en lo alto de la estantería se balancea sobre el pasillo. ¿Qué haces?",
   options:["Pasar rápido por debajo antes de que caiga",
            "Apartar a la gente, señalizar y avisar para bajarla con escalera",
            "Saltar para empujarla de vuelta"],
   ok:1, explain:"¡Bien! Nadie bajo cargas inestables: se despeja la zona y se baja con medios seguros."},
  {who:"¡Compañero sin casco!", q:"Un compañero nuevo entra en la Obra sin casco, con prisa. ¿Qué haces?",
   options:["Dejarle, total es un momento",
            "Pararle con amabilidad y darle un casco antes de que siga",
            "Hacerle una foto para el tablón"],
   ok:1, explain:"¡Bien! El EPI no espera: sin casco no se entra, ni un minuto."},
  {who:"¡Extintor tapado!", q:"Alguien ha dejado cajas delante del extintor del pasillo. ¿Qué haces?",
   options:["Dejarlas, que ocupan poco",
            "Retirar las cajas y dejar el extintor visible y accesible",
            "Mover el extintor a un rincón escondido"],
   ok:1, explain:"¡Bien! Un extintor tapado es como no tenerlo: siempre visible, señalizado y libre."},
  {who:"¡Charco nuevo!", q:"Aparece un charco junto a un enchufe en el suelo. ¿Qué haces?",
   options:["Secarlo con la mano y seguir",
            "Señalizar, no tocar nada eléctrico y avisar a mantenimiento",
            "Poner una caja encima y olvidarlo"],
   ok:1, explain:"¡Bien! Agua y electricidad no se mezclan: señaliza, aparta a la gente y avisa."}
];
function mundoMaybeEvent(){
  mundoRpgEnsure();
  if(!MUNDO.started || MUNDO.quest < 1 || mundoDlg) return;
  if(mundoEls && mundoEls.overlay.classList.contains("show")) return;
  var nowMs = Date.now();
  if(!MUNDO.eventAt){ MUNDO.eventAt = nowMs + 90000; return; }
  if(nowMs < MUNDO.eventAt) return;
  MUNDO.eventAt = nowMs + 100000 + Math.random() * 60000;
  var ev = MUNDO_EVENTS[MUNDO.eventIdx % MUNDO_EVENTS.length];
  MUNDO.eventIdx++;
  playSound("alarm"); buzz([20,40,20]);
  mundoSay([mPage(ev.who, "Evento de prevención en el centro. Responde bien y ganas tuercas y experiencia.")].concat(
    mQuiz(ev.who, ev.q, ev.options, ev.ok, ev.explain, function(){
      mundoGainCoins(12); mundoGainXp(20); MUNDO.points += 10; mundoHUD();
    })));
}

