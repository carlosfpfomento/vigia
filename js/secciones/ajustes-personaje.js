/* js/secciones/ajustes-personaje.js
   ---- Personaje pixel art: diseño conceptual de Carlos ---- */
var CHAR_DIRS = ["frente","derecha","espalda","izquierda"];
var CHAR_LABEL = {frente:"De frente", derecha:"De lado · derecha", espalda:"De espalda", izquierda:"De lado · izquierda"};
var charDir = "frente", charWalking = true, charFrame = 0, charDoorOpen = false;
/* ---- Personaje pixel art HD: diseño conceptual de Carlos, redibujado ----
   Sprite 64x80 con contorno, sombreado y detalle: casco con visera y
   correa, gafas con brillo, máscara con válvula, bufanda coral al viento,
   chaqueta con reflectantes, bolsillos con herramientas, rodilleras,
   botas con puntera y guantes con dedos. 4 direcciones, andar suave. */
var CP = {out:"#16202e",skin:"#f4c69a",skinD:"#dd9a68",cheek:"#ff9d8a",hair:"#333d4d",hairD:"#232c3a",
  helmet:"#ffb300",helmetL:"#ffd54f",helmetD:"#dd7d00",glass:"#8fe3f5",glassD:"#1c7d99",
  mask:"#5b7183",maskD:"#37474f",scarf:"#ff5a4e",scarfD:"#c93a30",scarfL:"#ff8a7a",
  jacket:"#21457c",jacketD:"#152c52",jacketL:"#2f5b9e",refl:"#eef4f8",reflY:"#ffd54f",
  pants:"#50657c",pantsD:"#3a4c61",knee:"#24344a",boot:"#232a33",bootToe:"#ffb300",
  glove:"#9a7358",gloveD:"#6d4c41",tool:"#cfd8dc",belt:"#263238"};
function px(x,y,w,h,c){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'; }
var CHAR_IMG = {frente:"../../assets/imagen-02-5845eb22eb.png", izquierda:"../../assets/imagen-03-db4b65e340.png",
  espalda:"../../assets/imagen-04-53ed677994.png", derecha:"../../assets/imagen-05-bd55dcfded.png"};
var MINI_IMG = {frente:"../../assets/imagen-06-e5937ca3db.png", izquierda:"../../assets/imagen-07-c628d318d5.png",
  espalda:"../../assets/imagen-08-37da56f3ac.png", derecha:"../../assets/imagen-09-22a9d26f88.png"};
function miniImg(dir){
  return '<img loading="lazy" decoding="async" src="' + MINI_IMG[dir] + '" alt="" draggable="false">';
}
var WALK_ROW = {frente:0, izquierda:1, derecha:2, espalda:3};
function charSprite(dir, frame, walking){
  if(walking){
    var bx = (frame % 4) * 33.333, by = WALK_ROW[dir] * 33.333;
    return '<div class="walk-sheet" role="img" aria-label="Animación de caminar del personaje ' +
      CHAR_LABEL[dir].toLowerCase() + ': piernas alternando, brazos balanceándose y cuerpo con rebote" ' +
      'style="background-position:' + bx + '% ' + by + '%"></div>';
  }
  return '<img loading="lazy" decoding="async" src="' + CHAR_IMG[dir] + '" alt="Personaje pixel art ' + CHAR_LABEL[dir].toLowerCase() +
    ': casco blanco, gafas, pañuelo, chaqueta reflectante, bolsillos y rodilleras" draggable="false">';
}
function charPaint(){
  var el = document.getElementById("charSprite");
  if(el){
    el.innerHTML = charSprite(charDir, charFrame, charWalking);
    el.classList.toggle("idle", !charWalking && !settings.calm);
  }
  var lab = document.getElementById("charDirLabel");
  if(lab) lab.textContent = CHAR_LABEL[charDir] + (charWalking ? " · animación de caminar" : " · en reposo, respirando");
  document.querySelectorAll("[data-char-dir]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-char-dir") === charDir);
  });
  var walkBtn = document.getElementById("charWalk");
  if(walkBtn){
    walkBtn.textContent = charWalking ? "❚❚ Parar" : "▶ Caminar";
    walkBtn.classList.toggle("on", charWalking);
  }
}
function charSetDir(dir){
  charDir = dir; playSound("tap"); buzz(8); charPaint();
}
function charTurn(step){
  var i = CHAR_DIRS.indexOf(charDir);
  charSetDir(CHAR_DIRS[(i + step + 4) % 4]);
}
function charToggleWalk(){
  charWalking = !charWalking;
  playSound(charWalking ? "drill" : "clang"); buzz(10);
  charPaint(); charStartLoop();
}
function charStartLoop(){
  stopAnimTimers();
  if(settings.calm) return;
  animTimer = setInterval(function(){
    charFrame++;
    charPaint();
  }, charWalking ? 190 : 650);
}
function renderPersonaje(){
  setHead("Personaje", "Tu diseño en pixel art, con su animación de caminar en 4 direcciones.");
  optsEl.className = "opts opts-personaje";
  optsEl.innerHTML =
    '<div class="char-stage" id="charStage">' +
      '<div class="char-floor"></div>' +
      '<img loading="lazy" decoding="async" class="taquilla' + (charDoorOpen ? " open" : "") + '" id="saveDoor" ' +
        'src="assets/taquilla-' + (charDoorOpen ? "abierta" : "cerrada") + '.png" ' +
        'alt="Taquilla pixel art ' + (charDoorOpen ? "abierta" : "cerrada") + ', punto de guardado" draggable="false">' +
      '<img loading="lazy" decoding="async" class="tarjeta-img" id="examCard" src="../../assets/imagen-10-83e4638754.png" ' +
        'alt="Tarjeta de examen pixel art" draggable="false">' +
      '<div class="guantes" aria-hidden="true">' +
        '<img loading="lazy" decoding="async" src="../../assets/imagen-11-1a87c6376f.png" alt="" draggable="false">' +
        '<img loading="lazy" decoding="async" src="../../assets/imagen-12-12ad58aa97.png" alt="" draggable="false"></div>' +
      '<div class="char-shadow"></div>' +
      '<div class="char-sprite" id="charSprite"></div>' +
      '<div class="equip-panel" id="equipPanel"><h3>Equipo por piezas</h3><div class="equip-grid">' +
        [["equipo-casco","Casco"],["equipo-casco-lado","Casco de lado"],
         ["equipo-cabeza","Gafas y pañuelo"],["equipo-chaqueta","Chaqueta"],
         ["equipo-chaqueta-espalda","Chaqueta espalda"],["equipo-pantalon","Pantalón y rodilleras"],
         ["equipo-bota","Bota"],["equipo-escudo","Escudo / red"]].map(function(p){
          return '<div class="equip-item"><img src="assets/' + p[0] + '.png" alt="' + p[1] +
            ' pixel art" draggable="false"><b>' + p[1] + '</b></div>';
        }).join("") +
      '</div></div>' +
    '</div>' +
    '<div class="char-name"><b>El Vigía</b><span id="charDirLabel"></span></div>' +
    '<div class="char-controls">' +
      '<button type="button" data-char-dir="izquierda">← Izquierda</button>' +
      '<button type="button" data-char-dir="frente">↓ Frente</button>' +
      '<button type="button" data-char-dir="espalda">↑ Espalda</button>' +
      '<button type="button" data-char-dir="derecha">Derecha →</button>' +
      '<button type="button" id="charWalk">❚❚ Parar</button>' +
      '<button type="button" id="charDoor">★ Punto de guardado</button>' +
      '<button type="button" id="charExam">✓ Tarjeta de examen</button>' +
      '<button type="button" id="charEquip">Equipo por piezas</button>' +
    '</div>' +
    '<p class="char-hint">Desliza sobre el personaje para girarlo · flechas y espacio en PC</p>' + galleryTabsHTML("personaje");
  charPaint();
  charStartLoop();
  var stage = document.getElementById("charStage");
  var dragX = null;
  stage.addEventListener("pointerdown", function(e){ dragX = e.clientX; });
  stage.addEventListener("pointerup", function(e){
    if(dragX === null) return;
    var dx = e.clientX - dragX; dragX = null;
    if(Math.abs(dx) > 36) charTurn(dx < 0 ? 1 : -1);
  });
  document.querySelectorAll("[data-char-dir]").forEach(function(b){
    var d = b.getAttribute("data-char-dir");
    b.dataset.title = "Dirección · " + CHAR_LABEL[d];
    b.dataset.desc = "Gira tu pixel art: casco blanco, gafas, pañuelo, reflectantes y rodilleras.";
    b.addEventListener("click", function(){ charSetDir(d); });
    registerOpt(b);
  });
  var walkBtn = document.getElementById("charWalk");
  walkBtn.dataset.title = "Animación de caminar";
  walkBtn.dataset.desc = "Tu personaje caminando de verdad: piernas alternando, brazos y manos balanceándose y cuerpo con rebote, en las 4 direcciones.";
  walkBtn.addEventListener("click", charToggleWalk);
  registerOpt(walkBtn);
  var doorBtn = document.getElementById("charDoor");
  doorBtn.dataset.title = "Punto de guardado";
  doorBtn.dataset.desc = "La taquilla de tu pixel art se abre: punto de guardado.";
  function paintDoor(){
    var d = document.getElementById("saveDoor");
    if(d){
      d.src = "assets/taquilla-" + (charDoorOpen ? "abierta" : "cerrada") + ".png";
      d.classList.toggle("open", charDoorOpen);
      d.alt = "Taquilla pixel art " + (charDoorOpen ? "abierta" : "cerrada") + ", punto de guardado";
    }
    doorBtn.classList.toggle("on", charDoorOpen);
  }
  doorBtn.addEventListener("click", function(){
    charDoorOpen = !charDoorOpen;
    paintDoor();
    playSound(charDoorOpen ? "monitor" : "clang"); buzz(14);
  });
  registerOpt(doorBtn);
  var examBtn = document.getElementById("charExam");
  examBtn.dataset.title = "Examen / prueba";
  examBtn.dataset.desc = "La tarjeta para pasar a la siguiente zona, flotando con su aprobado.";
  examBtn.addEventListener("click", function(){
    var card = document.getElementById("examCard");
    if(card){ card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; }
    playSound("beep"); buzz([16,40,16]);
  });
  var equipBtn = document.getElementById("charEquip");
  equipBtn.dataset.title = "Equipo por piezas";
  equipBtn.dataset.desc = "Casco, chaquetas, pantalón, bota y escudo, pieza a pieza.";
  equipBtn.addEventListener("click", function(){
    var panel = document.getElementById("equipPanel");
    var open = panel.classList.toggle("open");
    equipBtn.classList.toggle("on", open);
    equipBtn.textContent = open ? "✕ Cerrar equipo" : "Equipo por piezas";
    playSound(open ? "hammer" : "clang"); buzz(12);
  });
  registerOpt(equipBtn);
  registerOpt(examBtn);
  wireGalleryTabs();
  setOpt(1, false);
  /* la puerta se abre sola al entrar, como en el boceto */
  if(!settings.calm && !charDoorOpen){
    animTimeout = setTimeout(function(){
      if(view !== "personaje") return;
      charDoorOpen = true;
      var d = document.getElementById("saveDoor");
      if(d){ d.src = "../../assets/imagen-13-9e259e2dc4.png"; d.classList.add("open"); }
      var b = document.getElementById("charDoor");
      if(b) b.classList.add("on");
    }, 700);
  }
}
