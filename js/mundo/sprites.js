/* js/mundo/sprites.js : sprites de Carlos + atlas pixel art propio.
   OJO al separar en archivos: estas rutas se resuelven desde index.html
   (raíz), por eso empiezan por la carpeta assets aunque el código viva en js/mundo/. */
var MUNDO_SPRITE_SRC = {
  sheet:"assets/imagen-6305c9a0a3.webp",
  atlas:"assets/imagen-90661904b3.png",
  miniFrente:"assets/imagen-fee1036b3d.png",
  miniIzquierda:"assets/imagen-0d4383a42a.png",
  miniDerecha:"assets/imagen-60dbfe5710.png",
  miniEspalda:"assets/imagen-0c17eee434.png",
  charFrente:"assets/imagen-708fd52337.png",
  charIzquierda:"assets/imagen-33b611cd41.png",
  charDerecha:"assets/imagen-a691fe2245.png",
  charEspalda:"assets/imagen-54b0ac28ff.png",
  taquillaCerrada:"assets/imagen-d5bd7d1ac6.png",
  taquillaAbierta:"assets/imagen-5066124c84.png",
  tarjeta:"assets/imagen-62d71b694d.png",
  guanteDelante:"assets/imagen-45083e5280.png",
  guanteDetras:"assets/imagen-b3065f3ba3.png",
  casco:"assets/imagen-a98150acdb.png",
  cascoLado:"assets/imagen-4a94e92d91.png",
  cabeza:"assets/imagen-c7b24e1569.png",
  chaqueta:"assets/imagen-a52dc96ba0.png",
  chaquetaEspalda:"assets/imagen-3137e8d6f2.png",
  pantalon:"assets/imagen-a7bf7799ca.png",
  bota:"assets/imagen-7d34a6945b.png",
  escudo:"assets/imagen-d5050887bf.png"
};
var mundoSprites = {}, mundoPrepCache = {};
function mundoLoadSheet(){
  Object.keys(MUNDO_SPRITE_SRC).forEach(function(key){
    if(mundoSprites[key]) return;
    var img = new Image();
    img.onload = function(){
      img.dataset.ready = "1";
      if(key === "sheet"){ mundoSheet = img; mundoSheetReady = true; }
    };
    img.onerror = function(){ img.dataset.ready = ""; };
    img.src = MUNDO_SPRITE_SRC[key];
    mundoSprites[key] = img;
  });
}
function mundoSpriteReady(key){
  var img = mundoSprites[key];
  return !!(img && img.complete && img.naturalWidth > 0);
}
/* Prepara una copia pequeña y nítida del sprite (sin halo, alfa binario)
   para que al dibujarla en el mundo no parezca un papel recortado. */
function mundoPrep(key, w, h, tint){
  var cacheKey = key + "|" + w + "x" + h + "|" + (tint || "");
  if(mundoPrepCache[cacheKey]) return mundoPrepCache[cacheKey];
  if(!mundoSpriteReady(key)) return null;
  var img = mundoSprites[key];
  var c = document.createElement("canvas");
  c.width = w; c.height = h;
  var g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, 0, 0, w, h);
  try{
    var data = g.getImageData(0, 0, w, h), px = data.data;
    var tr = 255, tg = 255, tb = 255;
    if(tint){
      var n = parseInt(tint.slice(1), 16);
      tr = 150 + ((n >> 16) & 255) * 0.42;
      tg = 150 + ((n >> 8) & 255) * 0.42;
      tb = 150 + (n & 255) * 0.42;
    }
    for(var i=0;i<px.length;i+=4){
      if(px[i+3] < 140){ px[i+3] = 0; continue; }
      px[i+3] = 255;
      px[i]   = Math.round(px[i]   / 255 * tr / 21) * 21;
      px[i+1] = Math.round(px[i+1] / 255 * tg / 21) * 21;
      px[i+2] = Math.round(px[i+2] / 255 * tb / 21) * 21;
    }
    g.putImageData(data, 0, 0);
  }catch(e){ /* si el navegador no deja leer píxeles, se usa tal cual */ }
  mundoPrepCache[cacheKey] = c;
  return c;
}
function mundoPlayerFrame(dir, frame){
  var cacheKey = "player|" + dir + "|" + frame;
  if(mundoPrepCache[cacheKey]) return mundoPrepCache[cacheKey];
  if(!mundoSpriteReady("sheet")) return null;
  var img = mundoSprites.sheet;
  var fw = img.naturalWidth / 4, fh = img.naturalHeight / 4;
  var row = MUNDO_DIR_ROW[dir] || 0;
  var c = document.createElement("canvas");
  c.width = 54; c.height = 100;
  var g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.drawImage(img, frame*fw, row*fh, fw, fh, 0, 0, 54, 100);
  try{
    var data = g.getImageData(0, 0, 54, 100), px = data.data;
    for(var i=0;i<px.length;i+=4){
      if(px[i+3] < 140){ px[i+3] = 0; continue; }
      px[i+3] = 255;
      px[i] = Math.round(px[i]/21)*21;
      px[i+1] = Math.round(px[i+1]/21)*21;
      px[i+2] = Math.round(px[i+2]/21)*21;
    }
    g.putImageData(data, 0, 0);
  }catch(e){}
  mundoPrepCache[cacheKey] = c;
  return c;
}
var MUNDO_DIR_ROW = {frente:0, izquierda:1, derecha:2, espalda:3};
function renderMundo(){
  setHead("Mundo VIGÍA", "Aventura 2D: explora, habla, cumple misiones y consigue los 5 sellos.");
  if(!MUNDO) MUNDO = mundoNewState();
  mundoLoadSheet();
  optsEl.className = "opts opts-mundo";
  optsEl.innerHTML =
    '<div class="mundo" id="mundoStage">' +
      '<canvas id="mundoCanvas" aria-label="Mundo VIGÍA: mapa 2D con vestuarios, obra, taller, almacén, oficina y hospital"></canvas>' +
      '<div class="mundo-hud">' +
        '<span class="mundo-chip" id="mundoZone">Vestuarios</span>' +
        '<span class="mundo-chip hearts" id="mundoHearts" aria-label="Vida"></span>' +
        '<span class="mundo-chip" id="mundoSeals"></span>' +
        '<span class="mundo-chip" id="mundoPoints"></span>' +
        '<button type="button" class="mundo-chip mundo-btn" id="mundoMenuBtn" aria-label="Menú del juego" title="Menú (Esc)">☰</button>' +
        '<button type="button" class="mundo-chip mundo-btn" id="mundoMissionsBtn" aria-label="Misiones" title="Misiones (M)">★</button>' +
        '<button type="button" class="mundo-chip mundo-btn" id="mundoItemsBtn" aria-label="Equipo y objetos" title="Equipo">▣</button>' +
        '<button type="button" class="mundo-chip mundo-btn" id="mundoMusicBtn" aria-label="Música sí o no" title="Música">♪</button>' +
        '<button type="button" class="mundo-chip mundo-btn" id="mundoFullBtn" aria-label="Pantalla completa" title="Pantalla completa (F)">⛶</button>' +
        '<button type="button" class="mundo-chip mundo-btn mundo-reset" id="mundoReset" aria-label="Reiniciar aventura" title="Reiniciar">↺</button>' +
        '<span class="mundo-chip mundo-objective"><small>Misión</small><span id="mundoObjective"></span></span>' +
      '</div>' +
      '<div class="mundo-toast" id="mundoToast" role="status"></div>' +
      '<div class="mundo-prompt" id="mundoPrompt"></div>' +
      '<div class="mundo-dialog" id="mundoDialog" role="dialog" aria-live="polite"></div>' +
      '<div class="mundo-controls" aria-hidden="false">' +
        '<div class="mundo-dpad">' +
          '<button type="button" class="du" data-mdir="up" aria-label="Arriba">▲</button>' +
          '<button type="button" class="dl" data-mdir="left" aria-label="Izquierda">◀</button>' +
          '<button type="button" class="dr" data-mdir="right" aria-label="Derecha">▶</button>' +
          '<button type="button" class="dd" data-mdir="down" aria-label="Abajo">▼</button>' +
        '</div>' +
        '<button type="button" class="mundo-abtn" id="mundoABtn" aria-label="Acción: hablar e interactuar">A</button>' +
      '</div>' +
      '<div class="mundo-overlay" id="mundoOverlay"></div>' +
    '</div>';
  mundoEls = {
    stage: document.getElementById("mundoStage"),
    canvas: document.getElementById("mundoCanvas"),
    zone: document.getElementById("mundoZone"),
    hearts: document.getElementById("mundoHearts"),
    seals: document.getElementById("mundoSeals"),
    points: document.getElementById("mundoPoints"),
    objective: document.getElementById("mundoObjective"),
    toast: document.getElementById("mundoToast"),
    prompt: document.getElementById("mundoPrompt"),
    dialog: document.getElementById("mundoDialog"),
    overlay: document.getElementById("mundoOverlay")
  };
  mundoEls.ctx = mundoEls.canvas.getContext("2d");
  document.getElementById("mundoReset").addEventListener("click", mundoAskReset);
  document.getElementById("mundoMenuBtn").addEventListener("click", function(){ mundoShowPause(); });
  document.getElementById("mundoMissionsBtn").addEventListener("click", function(){ mundoShowMissions(); });
  document.getElementById("mundoItemsBtn").addEventListener("click", function(){ mundoShowItems(); });
  document.getElementById("mundoMusicBtn").addEventListener("click", function(){ mundoToggleMusic(); });
  document.getElementById("mundoFullBtn").addEventListener("click", function(){ mundoToggleFullscreen(); });
  mundoPaintMusicBtn();
  if(MUNDO.started) mundoStartMusic();
  document.getElementById("mundoABtn").addEventListener("pointerdown", function(e){
    e.preventDefault(); mundoAction();
  });
  document.querySelectorAll("[data-mdir]").forEach(function(b){
    var dir = b.getAttribute("data-mdir");
    function on(e){ e.preventDefault(); MUNDO.keys[dir] = true; b.classList.add("on"); }
    function off(e){ if(e) e.preventDefault(); MUNDO.keys[dir] = false; b.classList.remove("on"); }
    b.addEventListener("pointerdown", on);
    b.addEventListener("pointerup", off);
    b.addEventListener("pointerleave", off);
    b.addEventListener("pointercancel", off);
    b.addEventListener("contextmenu", function(e){ e.preventDefault(); });
  });
  mundoResize = function(){ mundoSizeCanvas(); };
  window.addEventListener("resize", mundoResize);
  mundoSizeCanvas();
  mundoHUD();
  if(!MUNDO.started) mundoShowIntro();
  else mundoHideOverlay();
  if(mundoDlg) mundoPaintDialog();
  var last = performance.now();
  function loop(now){
    if(view !== "mundo") return;
    mundoRAF = requestAnimationFrame(loop);
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    mundoStep(dt, now);
    mundoDraw(now);
  }
  mundoRAF = requestAnimationFrame(loop);
}
function mundoSizeCanvas(){
  if(!mundoEls) return;
  var r = mundoEls.stage.getBoundingClientRect();
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  mundoEls.canvas.width = Math.max(320, Math.round(r.width * dpr));
  mundoEls.canvas.height = Math.max(320, Math.round(r.height * dpr));
  mundoEls.w = r.width; mundoEls.h = r.height; mundoEls.dpr = dpr;
}
function mundoHUD(){
  if(!mundoEls || !MUNDO) return;
  var hearts = "";
  for(var i=0;i<MUNDO.maxHp;i++) hearts += i < MUNDO.hp ? "♥" : '<span class="off">♥</span>';
  mundoEls.hearts.innerHTML = hearts;
  mundoEls.seals.innerHTML = "★ Sellos <b>" + mundoSellos() + "/5</b>";
  mundoRpgEnsure();
  mundoEls.points.innerHTML = "Nv <b>" + mundoLevel() + "</b> · ⚙ <b>" + MUNDO.coins +
    "</b> · ★ <b>" + mundoStarsGot() + "/12</b> · Equipo <b>" + MUNDO.items.length + "/7</b>";
  mundoEls.objective.textContent = mundoObjective();
  var z = mundoZoneAt(MUNDO.x, MUNDO.y);
  if(z) mundoEls.zone.textContent = z.name;
}
function mundoToast(text){
  if(!mundoEls) return;
  mundoEls.toast.textContent = text;
  mundoEls.toast.classList.remove("show");
  void mundoEls.toast.offsetWidth;
  mundoEls.toast.classList.add("show");
  MUNDO.toastUntil = performance.now() + 2600;
}
function mundoShowIntro(){
  mundoEls.overlay.innerHTML =
    '<div class="mundo-card"><div class="star">★</div><h2>Mundo VIGÍA</h2>' +
    '<div class="mundo-sprites">' +
      '<img src="assets/imagen-708fd52337.png" alt="Tu personaje pixel art, el Vigía">' +
      '<img class="small" src="assets/imagen-d5bd7d1ac6.png" alt="Taquilla pixel art, punto de guardado">' +
      '<img class="small" src="assets/imagen-62d71b694d.png" alt="Tarjeta de examen pixel art">' +
      '<img class="small" src="assets/imagen-45083e5280.png" alt="Guante de trabajo pixel art">' +
    '</div>' +
    '<p>Hace años, un apagón dejó el centro a oscuras y un cable pelado casi provoca un incendio. ' +
    'El antiguo Vigía lo evitó recorriendo cada zona y sellando cada riesgo. Hoy te toca a ti repetir su ruta: ' +
    'vestuarios, obra, taller, almacén, oficina y hospital. Habla con la gente, cumple misiones, aprueba los tests, ' +
    'cruza puentes sobre el agua y el metal fundido, y consigue los 5 sellos para tu certificado.</p>' +
    '<p>Extra opcional: <b>laberintos, palancas, cofres secretos, 12 estrellas, encargos, ' +
    'tienda de Teo (⚙), niveles e insignias</b> y eventos sorpresa.</p>' +
    '<div class="row"><button type="button" class="tut-btn next" id="mundoStart">▶ Empezar la aventura</button></div>' +
    '<p class="keys-help">PC: <kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> o <kbd>WASD</kbd> andar · ' +
    '<kbd>E</kbd> hablar · <kbd>Esc</kbd> menú · <kbd>M</kbd> misiones · <kbd>F</kbd> pantalla completa<br>' +
    'Móvil: cruceta y botón <b>A</b> · botones ☰ ★ ▣ ♪ ⛶ arriba</p></div>';
  mundoEls.overlay.classList.add("show");
  document.getElementById("mundoStart").addEventListener("click", function(){
    MUNDO.started = true;
    MUNDO.startedAt = Date.now();
    mundoRpgEnsure();
    MUNDO.eventAt = Date.now() + 90000;
    MUNDO.flags.visita_vestuarios = true;
    mundoHideOverlay();
    playSound("success"); buzz(16);
    mundoStartMusic();
    mundoToast("Habla con Marta, la encargada");
  });
}
function mundoShowEnding(){
  var mins = Math.max(1, Math.round((Date.now() - MUNDO.startedAt) / 60000));
  mundoEls.overlay.innerHTML =
    '<div class="mundo-card"><div class="star">★</div><h2>¡Certificado de Vigía!</h2>' +
    '<div class="mundo-sprites">' +
      '<img src="assets/imagen-708fd52337.png" alt="Tu personaje pixel art, el Vigía">' +
      '<img class="small" src="assets/imagen-62d71b694d.png" alt="Tu tarjeta y certificado pixel art">' +
      '<img class="small" src="assets/imagen-5066124c84.png" alt="Taquilla abierta pixel art">' +
    '</div>' +
    '<p>Has recorrido las 6 zonas, ayudado a todo el mundo y aprobado el examen de primeros ' +
    'auxilios. Como el antiguo Vigía la noche del apagón, has dejado cada zona segura: ' +
    'la estrella del escudo ya lleva tu nombre.</p>' +
    '<div class="stats"><span>Sellos <b>5/5</b></span><span>Equipo <b>' + MUNDO.items.length + '/7</b></span>' +
    '<span>Aciertos <b>' + MUNDO.correct + '</b></span><span>Puntos <b>' + MUNDO.points + '</b></span>' +
    '<span>Tiempo <b>' + mins + ' min</b></span></div>' + mundoRpgStatsHTML() +
    '<div class="row"><button type="button" class="tut-btn next" id="mundoKeep">Seguir explorando</button>' +
    '<button type="button" class="tut-btn" id="mundoExit">Volver a Minijuegos</button></div></div>';
  mundoEls.overlay.classList.add("show");
  document.getElementById("mundoKeep").addEventListener("click", mundoHideOverlay);
  document.getElementById("mundoExit").addEventListener("click", function(){ mundoHideOverlay(); goBack(); });
}
function mundoHideOverlay(){
  if(mundoEls) mundoEls.overlay.classList.remove("show");
}

