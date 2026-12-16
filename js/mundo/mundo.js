/* ---------- js/mundo/mundo.js : motor del juego ---------- */
var mundoDlg = null, mundoEls = null, mundoSheet = null, mundoSheetReady = false;
var MUNDO_DIR_ROW = {frente:0, izquierda:1, derecha:2, espalda:3};
function mundoLoadSheet(){
  if(mundoSheet) return;
  mundoSheet = new Image();
  mundoSheet.onload = function(){ mundoSheetReady = true; };
  mundoSheet.src = "../../assets/imagen-01-b89a267935.webp";
}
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
        '<button type="button" class="mundo-chip mundo-reset" id="mundoReset">↺ Reiniciar</button>' +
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
  mundoEls.points.innerHTML = "Equipo <b>" + MUNDO.items.length + "/7</b> · Puntos <b>" + MUNDO.points + "</b>";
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
    '<p>Un centro enorme por explorar: vestuarios, obra, taller, almacén, oficina y hospital. ' +
    'Habla con la gente, cumple sus misiones, responde preguntas tipo test de riesgos y primeros ' +
    'auxilios, abre cofres y consigue los 5 sellos para tu certificado.</p>' +
    '<div class="row"><button type="button" class="tut-btn next" id="mundoStart">▶ Empezar la aventura</button></div>' +
    '<p class="keys-help">PC: <kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> o <kbd>WASD</kbd> para andar · ' +
    '<kbd>E</kbd> o <kbd>Espacio</kbd> para hablar · Móvil: cruceta y botón <b>A</b></p></div>';
  mundoEls.overlay.classList.add("show");
  document.getElementById("mundoStart").addEventListener("click", function(){
    MUNDO.started = true;
    MUNDO.startedAt = Date.now();
    mundoHideOverlay();
    playSound("success"); buzz(16);
    mundoToast("Habla con Marta, la encargada");
  });
}
function mundoShowEnding(){
  var mins = Math.max(1, Math.round((Date.now() - MUNDO.startedAt) / 60000));
  mundoEls.overlay.innerHTML =
    '<div class="mundo-card"><div class="star">★</div><h2>¡Certificado de Vigía!</h2>' +
    '<p>Has recorrido las 6 zonas, ayudado a todo el mundo y aprobado el examen de primeros ' +
    'auxilios. El centro es un lugar más seguro gracias a ti.</p>' +
    '<div class="stats"><span>Sellos <b>5/5</b></span><span>Equipo <b>' + MUNDO.items.length + '/7</b></span>' +
    '<span>Aciertos <b>' + MUNDO.correct + '</b></span><span>Puntos <b>' + MUNDO.points + '</b></span>' +
    '<span>Tiempo <b>' + mins + ' min</b></span></div>' +
    '<div class="row"><button type="button" class="tut-btn next" id="mundoKeep">Seguir explorando</button>' +
    '<button type="button" class="tut-btn" id="mundoExit">Volver a Minijuegos</button></div></div>';
  mundoEls.overlay.classList.add("show");
  document.getElementById("mundoKeep").addEventListener("click", mundoHideOverlay);
  document.getElementById("mundoExit").addEventListener("click", function(){ mundoHideOverlay(); goBack(); });
}
function mundoHideOverlay(){
  if(mundoEls) mundoEls.overlay.classList.remove("show");
}
function mundoAskReset(){
  if(mundoDlg) return;
  mundoSay([{who:"Mundo VIGÍA", text:"¿Seguro que quieres reiniciar la aventura? Perderás sellos, equipo y puntos.",
    choices:[
      {t:"Sí, empezar de cero", act:function(){
        var started = true;
        MUNDO = mundoNewState();
        MUNDO.started = started;
        mundoHUD();
        mundoToast("Aventura reiniciada: habla con Marta");
      }},
      {t:"No, seguir como estoy", act:function(){}}
    ]}]);
}
/* ---- Diálogos estilo Undertale ---- */
function mundoSay(pages, onDone){
  mundoDlg = {pages:pages, i:0, onDone:onDone || null, sel:0, answered:false};
  MUNDO.keys = {};
  playSound("tap");
  mundoPaintDialog();
}
function mundoPaintDialog(){
  if(!mundoEls) return;
  var dlg = mundoEls.dialog;
  if(!mundoDlg){ dlg.classList.remove("show"); dlg.innerHTML = ""; return; }
  var page = mundoDlg.pages[mundoDlg.i];
  var html = '<span class="who">' + esc(page.who) + '</span><p>' + esc(page.text) + '</p>';
  if(page.choices){
    html += '<div class="mundo-choices">' + page.choices.map(function(c, i){
      return '<button type="button" class="mundo-choice' + (i === mundoDlg.sel ? " sel" : "") +
        '" data-mchoice="' + i + '">' + esc(c.t) + '</button>';
    }).join("") + '</div>';
  } else {
    html += '<div class="next">▼ Pulsa A / E para seguir</div>';
  }
  dlg.innerHTML = html;
  dlg.classList.add("show");
  dlg.querySelectorAll("[data-mchoice]").forEach(function(b){
    b.addEventListener("click", function(){ mundoChoose(Number(b.getAttribute("data-mchoice"))); });
  });
}
function mundoChoose(i){
  if(!mundoDlg || mundoDlg.answered) return;
  var page = mundoDlg.pages[mundoDlg.i];
  if(!page.choices || !page.choices[i]) return;
  var choice = page.choices[i];
  var btns = mundoEls.dialog.querySelectorAll("[data-mchoice]");
  if(choice.act){
    mundoDlg.answered = true;
    btns[i].classList.add("good");
    playSound("tap"); buzz(10);
    setTimeout(function(){ mundoCloseDialog(); choice.act(); }, 280);
    return;
  }
  if(choice.ok){
    mundoDlg.answered = true;
    btns[i].classList.add("good");
    MUNDO.correct++;
    MUNDO.points += 10;
    playSound("success"); buzz(14);
    if(page.onCorrect) page.onCorrect();
    mundoHUD();
    setTimeout(function(){ mundoNextPage(); }, 650);
  } else {
    btns[i].classList.add("bad");
    btns[i].disabled = true;
    MUNDO.wrong++;
    playSound("fail"); buzz([20,40,20]);
    mundoToast("Esa no es… piénsalo y prueba otra");
  }
}
function mundoNextPage(){
  if(!mundoDlg) return;
  mundoDlg.i++;
  mundoDlg.sel = 0;
  mundoDlg.answered = false;
  if(mundoDlg.i >= mundoDlg.pages.length){ mundoCloseDialog(); return; }
  playSound("tap");
  mundoPaintDialog();
}
function mundoCloseDialog(){
  var done = mundoDlg ? mundoDlg.onDone : null;
  mundoDlg = null;
  mundoPaintDialog();
  if(done) done();
  mundoHUD();
}
function mundoAction(){
  if(view !== "mundo" || !MUNDO) return;
  if(mundoEls && mundoEls.overlay.classList.contains("show")){
    var btn = mundoEls.overlay.querySelector(".tut-btn.next");
    if(btn) btn.click();
    return;
  }
  if(mundoDlg){
    var page = mundoDlg.pages[mundoDlg.i];
    if(page.choices) mundoChoose(mundoDlg.sel);
    else mundoNextPage();
    return;
  }
  if(MUNDO.nearSpot){ MUNDO.nearSpot.act(); return; }
  if(MUNDO.nearDoor && !mundoDoorOpen(MUNDO.nearDoor)){
    mundoSay([mPage(MUNDO.nearDoor.name, MUNDO.nearDoor.locked)]);
    playSound("fail"); buzz(14);
  }
}
function mundoKeyDown(k, e){
  var dirMap = {ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",
                ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down"};
  if(mundoDlg){
    var page = mundoDlg.pages[mundoDlg.i];
    if(page.choices && (k === "ArrowDown" || k === "s" || k === "S")){
      e.preventDefault();
      mundoDlg.sel = Math.min(page.choices.length - 1, mundoDlg.sel + 1);
      mundoPaintDialog(); playSound("tap");
    } else if(page.choices && (k === "ArrowUp" || k === "w" || k === "W")){
      e.preventDefault();
      mundoDlg.sel = Math.max(0, mundoDlg.sel - 1);
      mundoPaintDialog(); playSound("tap");
    } else if(k >= "1" && k <= "3" && page.choices){
      mundoChoose(Number(k) - 1);
    } else if(k === "e" || k === "E" || k === "Enter" || k === " " || k === "z" || k === "Z"){
      e.preventDefault(); mundoAction();
    }
    return;
  }
  if(dirMap[k]){ e.preventDefault(); MUNDO.keys[dirMap[k]] = true; }
  else if(k === "e" || k === "E" || k === "Enter" || k === " " || k === "z" || k === "Z"){
    e.preventDefault(); if(!e.repeat) mundoAction();
  }
}
function mundoKeyUp(k){
  var dirMap = {ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",
                ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down"};
  if(dirMap[k] && MUNDO) MUNDO.keys[dirMap[k]] = false;
}
/* ---- Movimiento y colisiones ---- */
function mundoCollides(x, y){
  var hw = 0.30, top = y - 0.05, bottom = y + 0.38;
  var tx0 = Math.floor(x - hw), tx1 = Math.floor(x + hw);
  var ty0 = Math.floor(top), ty1 = Math.floor(bottom);
  for(var ty=ty0; ty<=ty1; ty++)
    for(var tx=tx0; tx<=tx1; tx++)
      if(mundoIsWallTile(tx, ty)) return true;
  var i, o;
  for(i=0;i<MUNDO_OBSTACLES.length;i++){
    o = MUNDO_OBSTACLES[i];
    if(x + hw > o.x && x - hw < o.x + o.w && bottom > o.y + 0.35 && top < o.y + o.h) return true;
  }
  for(i=0;i<MUNDO_SPOTS.length;i++){
    o = MUNDO_SPOTS[i];
    if(o.kind === "npc" || o.kind === "chest" || o.kind === "trophy"){
      if(Math.abs(x - o.x) < 0.62 && y + 0.38 > o.y - 0.1 && y - 0.05 < o.y + 0.45) return true;
    }
  }
  return false;
}
function mundoStep(dt, now){
  var blocked = !!mundoDlg || (mundoEls && mundoEls.overlay.classList.contains("show"));
  var dx = 0, dy = 0;
  if(!blocked){
    if(MUNDO.keys.left) dx -= 1;
    if(MUNDO.keys.right) dx += 1;
    if(MUNDO.keys.up) dy -= 1;
    if(MUNDO.keys.down) dy += 1;
  }
  MUNDO.moving = !!(dx || dy);
  if(MUNDO.moving){
    var len = Math.sqrt(dx*dx + dy*dy);
    var speed = 4.6; /* casillas por segundo */
    var nx = MUNDO.x + dx / len * speed * dt;
    var ny = MUNDO.y + dy / len * speed * dt;
    if(Math.abs(dx) >= Math.abs(dy) && dx) MUNDO.dir = dx < 0 ? "izquierda" : "derecha";
    else if(dy) MUNDO.dir = dy < 0 ? "espalda" : "frente";
    if(!mundoCollides(nx, MUNDO.y)) MUNDO.x = nx;
    if(!mundoCollides(MUNDO.x, ny)) MUNDO.y = ny;
    MUNDO.walkPhase += dt * 7.5;
    MUNDO.frame = Math.floor(MUNDO.walkPhase) % 4;
  } else {
    MUNDO.frame = 0;
  }
  /* cámara suave que sigue al personaje */
  var k = Math.min(1, dt * 6);
  MUNDO.camX += (MUNDO.x - MUNDO.camX) * k;
  MUNDO.camY += (MUNDO.y - MUNDO.camY) * k;
  /* punto interactuable más cercano */
  var best = null, bestD = 1.45;
  MUNDO_SPOTS.forEach(function(s){
    var d = Math.hypot(s.x - MUNDO.x, s.y - MUNDO.y);
    if(d < bestD){ bestD = d; best = s; }
  });
  MUNDO.nearSpot = best;
  var door = null;
  MUNDO_DOORS.forEach(function(d){
    if(mundoDoorOpen(d)) return;
    var cx = d.x + d.w/2, cy = d.y + d.h/2;
    if(Math.hypot(cx - MUNDO.x, cy - MUNDO.y) < 1.7) door = d;
  });
  MUNDO.nearDoor = door;
  if(mundoEls){
    if(best && !mundoDlg){
      mundoEls.prompt.innerHTML = "<b>A / E</b> · " + esc(best.prompt);
      mundoEls.prompt.classList.add("show");
    } else if(door && !mundoDlg){
      mundoEls.prompt.innerHTML = "<b>A / E</b> · " + esc(door.name) + " (cerrada)";
      mundoEls.prompt.classList.add("show");
    } else {
      mundoEls.prompt.classList.remove("show");
    }
    if(now > MUNDO.toastUntil) mundoEls.toast.classList.remove("show");
    var z = mundoZoneAt(MUNDO.x, MUNDO.y);
    if(z && mundoEls.zone.textContent !== z.name){
      mundoEls.zone.textContent = z.name;
      mundoToast(z.name);
    }
  }
  /* peligros en el suelo */
  if(!blocked && now > MUNDO.invulnUntil){
    for(var i=0;i<MUNDO_HAZARDS.length;i++){
      var hz = MUNDO_HAZARDS[i];
      if(hz.fixedBy && mFlag(hz.fixedBy)) continue;
      if(MUNDO.x > hz.x && MUNDO.x < hz.x + hz.w && MUNDO.y > hz.y && MUNDO.y < hz.y + hz.h){
        MUNDO.hp--;
        MUNDO.invulnUntil = now + 1600;
        playSound("alarm"); buzz([30,50,30]);
        mundoHUD();
        if(MUNDO.hp <= 0){
          MUNDO.hp = MUNDO.maxHp;
          MUNDO.points = Math.max(0, MUNDO.points - 20);
          MUNDO.x = MUNDO.respawn.x; MUNDO.y = MUNDO.respawn.y;
          MUNDO.camX = MUNDO.x; MUNDO.camY = MUNDO.y;
          mundoSay([mPage("¡Ay!", hz.msg + " Te han llevado al último punto de guardado, ya recuperado. (-20 puntos)")]);
        } else {
          mundoSay([mPage("¡Ay!", hz.msg + " Te queda " + MUNDO.hp + " de vida.")]);
        }
        mundoHUD();
        break;
      }
    }
  }
}
/* ---- Dibujo del mundo (solo lo visible en pantalla) ---- */
function mundoDraw(now){
  if(!mundoEls || !mundoEls.w) return;
  var ctx = mundoEls.ctx, W = mundoEls.w, H = mundoEls.h;
  ctx.setTransform(mundoEls.dpr, 0, 0, mundoEls.dpr, 0, 0);
  var tile = Math.max(38, Math.min(W / 15.5, H / 10.5));
  if(W < 720) tile = Math.max(42, Math.min(W / 9.5, H / 13));
  var viewW = W / tile, viewH = H / tile;
  var camX = Math.max(viewW/2, Math.min(MUNDO_W - viewW/2, MUNDO.camX));
  var camY = Math.max(viewH/2, Math.min(MUNDO_H - viewH/2, MUNDO.camY));
  if(viewW >= MUNDO_W + 2) camX = MUNDO_W / 2;
  if(viewH >= MUNDO_H + 2) camY = MUNDO_H / 2;
  function sx(wx){ return (wx - camX) * tile + W/2; }
  function sy(wy){ return (wy - camY) * tile + H/2; }
  ctx.fillStyle = "#10131f";
  ctx.fillRect(0, 0, W, H);
  var tx0 = Math.max(0, Math.floor(camX - viewW/2 - 1)), tx1 = Math.min(MUNDO_W - 1, Math.ceil(camX + viewW/2 + 1));
  var ty0 = Math.max(0, Math.floor(camY - viewH/2 - 1)), ty1 = Math.min(MUNDO_H - 1, Math.ceil(camY + viewH/2 + 1));
  /* suelo por zonas, en damero suave */
  MUNDO_ZONES.forEach(function(z){
    if(z.x + z.w < tx0 || z.x > tx1 || z.y + z.h < ty0 || z.y > ty1) return;
    for(var ty=Math.max(ty0,z.y); ty<Math.min(ty1+1,z.y+z.h); ty++){
      for(var tx=Math.max(tx0,z.x); tx<Math.min(tx1+1,z.x+z.w); tx++){
        ctx.fillStyle = (tx + ty) % 2 ? z.floor : z.alt;
        ctx.fillRect(sx(tx), sy(ty), tile + 1, tile + 1);
      }
    }
    /* nombre de la zona pintado en el suelo */
    ctx.fillStyle = z.label;
    ctx.font = "900 " + Math.round(tile * 0.92) + "px Archivo, sans-serif";
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText(z.name.toUpperCase(), sx(z.x + 1.2), sy(z.y + 0.7));
  });
  /* caminos hacia las puertas */
  ctx.fillStyle = "rgba(255,255,255,.20)";
  [[14.6,25,2.8,23],[14.6,1,2.8,23],[1,10.6,31,2.8],[33,10.6,31,2.8],[66,10.6,31,2.8],
   [80.6,1,2.8,23],[80.6,25,2.8,23],[33,35.6,31,2.8],[66,35.6,31,2.8],[1,35.6,31,2.8]
  ].forEach(function(p){ ctx.fillRect(sx(p[0]), sy(p[1]), p[2]*tile, p[3]*tile); });
  /* peligros en el suelo */
  MUNDO_HAZARDS.forEach(function(hz){
    if(hz.fixedBy && mFlag(hz.fixedBy)) return;
    var x = sx(hz.x), y = sy(hz.y), w = hz.w*tile, h = hz.h*tile;
    ctx.save();
    if(hz.type === "cable"){
      ctx.strokeStyle = "#263238"; ctx.lineWidth = Math.max(3, tile*0.09); ctx.lineCap = "round";
      ctx.beginPath();
      for(var i=0;i<=20;i++){
        var px = x + w*i/20, py = y + h/2 + Math.sin(i*1.7)*h*0.28;
        if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.stroke();
      ctx.strokeStyle = "#ff5722"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x+w*0.45,y+h*0.2); ctx.lineTo(x+w*0.55,y+h*0.55);
      ctx.lineTo(x+w*0.48,y+h*0.55); ctx.lineTo(x+w*0.6,y+h*0.9); ctx.stroke();
      if(Math.floor(now/220) % 2){
        ctx.fillStyle = "#ffd54f";
        ctx.beginPath(); ctx.arc(x+w*0.52, y+h*0.4, tile*0.12, 0, 7); ctx.fill();
      }
    } else {
      ctx.fillStyle = hz.type === "puddle" ? "rgba(66,165,245,.75)" : "rgba(38,50,56,.85)";
      ctx.beginPath(); ctx.ellipse(x+w/2, y+h/2, w/2, h/2, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.45)";
      ctx.beginPath(); ctx.ellipse(x+w*0.36, y+h*0.38, w*0.16, h*0.14, -0.4, 0, 7); ctx.fill();
    }
    ctx.restore();
  });
  /* muros y puertas */
  for(var ty2=ty0; ty2<=ty1; ty2++){
    for(var tx2=tx0; tx2<=tx1; tx2++){
      var isDiv = (tx2 === 32 || tx2 === 65 || ty2 === 24);
      var isBorder = (tx2 === 0 || ty2 === 0 || tx2 === MUNDO_W-1 || ty2 === MUNDO_H-1);
      if(!isDiv && !isBorder) continue;
      var doorHere = null;
      for(var di=0; di<MUNDO_DOORS.length; di++){
        var d = MUNDO_DOORS[di];
        if(tx2 >= d.x && tx2 < d.x+d.w && ty2 >= d.y && ty2 < d.y+d.h) doorHere = d;
      }
      var x2 = sx(tx2), y2 = sy(ty2);
      if(doorHere && mundoDoorOpen(doorHere)){
        ctx.fillStyle = "#2e7d32";
        ctx.fillRect(x2, y2, tile+1, tile+1);
        ctx.fillStyle = "rgba(255,255,255,.85)";
        ctx.font = "900 " + Math.round(tile*0.5) + "px Archivo, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("↕", x2+tile/2, y2+tile/2);
      } else if(doorHere){
        ctx.fillStyle = "#8f001b";
        ctx.fillRect(x2, y2, tile+1, tile+1);
        ctx.strokeStyle = "#ffd54f"; ctx.lineWidth = Math.max(3, tile*0.09);
        ctx.beginPath();
        ctx.moveTo(x2, y2+tile); ctx.lineTo(x2+tile, y2);
        ctx.moveTo(x2, y2); ctx.lineTo(x2+tile, y2+tile);
        ctx.stroke();
        ctx.fillStyle = "#ffd54f";
        ctx.beginPath(); ctx.arc(x2+tile/2, y2+tile/2, tile*0.17, 0, 7); ctx.fill();
        ctx.fillStyle = "#3a2a00";
        ctx.beginPath(); ctx.arc(x2+tile/2, y2+tile/2, tile*0.07, 0, 7); ctx.fill();
      } else {
        ctx.fillStyle = "#2b2f45";
        ctx.fillRect(x2, y2, tile+1, tile+1);
        ctx.fillStyle = "rgba(255,255,255,.14)";
        ctx.fillRect(x2, y2, tile+1, Math.max(3, tile*0.14));
        ctx.fillStyle = "rgba(0,0,0,.25)";
        ctx.fillRect(x2, y2+tile*0.55, tile+1, 2);
      }
    }
  }
  /* entidades ordenadas por profundidad */
  var ents = [];
  MUNDO_OBSTACLES.forEach(function(o){ ents.push({y:o.y+o.h, draw:function(){ mundoDrawObstacle(ctx,o,sx,sy,tile); }}); });
  MUNDO_SPOTS.forEach(function(s){ ents.push({y:s.y+0.4, draw:function(){ mundoDrawSpot(ctx,s,sx,sy,tile,now); }}); });
  ents.push({y:MUNDO.y+0.4, draw:function(){ mundoDrawPlayer(ctx,sx,sy,tile,now); }});
  ents.sort(function(a,b){ return a.y - b.y; });
  ents.forEach(function(e){ e.draw(); });
  /* viñeta suave */
  var grad = ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.42,W/2,H/2,Math.max(W,H)*0.78);
  grad.addColorStop(0,"rgba(0,0,0,0)"); grad.addColorStop(1,"rgba(5,6,16,.38)");
  ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);
  if(now < MUNDO.invulnUntil && Math.floor(now/120) % 2){
    ctx.fillStyle = "rgba(228,0,43,.16)"; ctx.fillRect(0,0,W,H);
  }
}
function mundoPill(ctx, text, cx, cy, tile, bg, fg){
  ctx.font = "800 " + Math.max(11, Math.round(tile*0.30)) + "px Archivo, sans-serif";
  var w = ctx.measureText(text).width + 16, h = Math.max(18, tile*0.44);
  ctx.fillStyle = bg;
  ctx.beginPath();
  if(ctx.roundRect) ctx.roundRect(cx-w/2, cy-h/2, w, h, h/2); else ctx.rect(cx-w/2, cy-h/2, w, h);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, cx, cy + 1);
}
function mundoDrawObstacle(ctx, o, sx, sy, tile){
  var x = sx(o.x), y = sy(o.y), w = o.w*tile, h = o.h*tile;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.22)";
  ctx.beginPath(); ctx.ellipse(x+w/2, y+h, w*0.52, Math.max(5,tile*0.16), 0, 0, 7); ctx.fill();
  if(o.type === "cone"){
    ctx.fillStyle = "#ff7043";
    ctx.beginPath();
    ctx.moveTo(x+w/2, y+h*0.08); ctx.lineTo(x+w*0.86, y+h*0.92); ctx.lineTo(x+w*0.14, y+h*0.92);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.fillRect(x+w*0.30, y+h*0.55, w*0.40, h*0.16);
    ctx.fillStyle = "#e64a19"; ctx.fillRect(x+w*0.06, y+h*0.88, w*0.88, h*0.12);
  } else if(o.type === "plant"){
    ctx.fillStyle = "#8d5a2b"; ctx.fillRect(x+w*0.28, y+h*0.68, w*0.44, h*0.30);
    ctx.fillStyle = "#2e7d32";
    [[0.5,0.34,0.34],[0.30,0.5,0.26],[0.7,0.5,0.26],[0.5,0.58,0.3]].forEach(function(c){
      ctx.beginPath(); ctx.arc(x+w*c[0], y+h*c[1], Math.min(w,h)*c[2], 0, 7); ctx.fill();
    });
    ctx.fillStyle = "#43a047";
    ctx.beginPath(); ctx.arc(x+w*0.42, y+h*0.3, Math.min(w,h)*0.2, 0, 7); ctx.fill();
  } else if(o.type === "scaffold"){
    ctx.strokeStyle = "#607d8b"; ctx.lineWidth = Math.max(4, tile*0.11); ctx.lineCap = "round";
    for(var i=0;i<=3;i++){
      ctx.beginPath(); ctx.moveTo(x+w*i/3, y+h); ctx.lineTo(x+w*i/3, y+h*0.12); ctx.stroke();
    }
    [0.14,0.48,0.82].forEach(function(f){
      ctx.beginPath(); ctx.moveTo(x, y+h*f); ctx.lineTo(x+w, y+h*f); ctx.stroke();
    });
    ctx.beginPath(); ctx.moveTo(x, y+h); ctx.lineTo(x+w/3, y+h*0.48);
    ctx.moveTo(x+w/3, y+h); ctx.lineTo(x+w*2/3, y+h*0.48);
    ctx.moveTo(x+w*2/3, y+h); ctx.lineTo(x+w, y+h*0.48); ctx.stroke();
    ctx.fillStyle = "#c98a4b"; ctx.fillRect(x, y+h*0.06, w, h*0.1);
    if(mFlag("riesgoAndamio")){
      ctx.strokeStyle = "#ffb300"; ctx.lineWidth = Math.max(4, tile*0.1);
      ctx.beginPath(); ctx.moveTo(x, y+h*0.02); ctx.lineTo(x+w, y+h*0.02); ctx.stroke();
    }
  } else if(o.type === "load"){
    ctx.strokeStyle = "#37474f"; ctx.lineWidth = Math.max(3, tile*0.07);
    ctx.beginPath(); ctx.moveTo(x+w/2, y-h*0.9); ctx.lineTo(x+w/2, y+h*0.18); ctx.stroke();
    ctx.fillStyle = "#ffb300"; ctx.fillRect(x, y+h*0.18, w, h*0.72);
    ctx.strokeStyle = "#e65100"; ctx.lineWidth = 3; ctx.strokeRect(x, y+h*0.18, w, h*0.72);
    ctx.beginPath(); ctx.moveTo(x, y+h*0.18); ctx.lineTo(x+w, y+h*0.9);
    ctx.moveTo(x+w, y+h*0.18); ctx.lineTo(x, y+h*0.9); ctx.stroke();
  } else if(o.type === "forklift"){
    ctx.fillStyle = "#ffb300";
    ctx.beginPath();
    if(ctx.roundRect) ctx.roundRect(x+w*0.08, y+h*0.34, w*0.6, h*0.56, 8); else ctx.rect(x+w*0.08,y+h*0.34,w*0.6,h*0.56);
    ctx.fill();
    ctx.fillStyle = "#37474f"; ctx.fillRect(x+w*0.2, y+h*0.08, w*0.34, h*0.3);
    ctx.fillStyle = "#b3e5fc"; ctx.fillRect(x+w*0.24, y+h*0.13, w*0.26, h*0.2);
    ctx.fillStyle = "#263238";
    ctx.beginPath(); ctx.arc(x+w*0.24, y+h*0.92, tile*0.2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x+w*0.58, y+h*0.92, tile*0.16, 0, 7); ctx.fill();
    ctx.strokeStyle = "#546e7a"; ctx.lineWidth = Math.max(4,tile*0.1);
    ctx.beginPath(); ctx.moveTo(x+w*0.74, y+h*0.05); ctx.lineTo(x+w*0.74, y+h*0.95);
    ctx.moveTo(x+w*0.74, y+h*0.9); ctx.lineTo(x+w*0.99, y+h*0.9); ctx.stroke();
    ctx.fillStyle = "#a1887f"; ctx.fillRect(x+w*0.76, y+h*0.55, w*0.22, h*0.34);
  } else if(o.type === "machine"){
    ctx.fillStyle = o.color; ctx.fillRect(x, y+h*0.25, w, h*0.75);
    ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(x, y+h*0.25, w, h*0.18);
    ctx.fillStyle = "#37474f"; ctx.fillRect(x+w*0.42, y, w*0.16, h*0.5);
    ctx.fillStyle = "#cfd8dc";
    ctx.beginPath(); ctx.moveTo(x+w*0.46, y+h*0.5); ctx.lineTo(x+w*0.54, y+h*0.5); ctx.lineTo(x+w*0.5, y+h*0.82);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = mFlag("riesgoTaladro") ? "#00c853" : "#e4002b";
    ctx.beginPath(); ctx.arc(x+w*0.14, y+h*0.45, tile*0.13, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(x+w*0.86, y+h*0.45, tile*0.13, 0, 7); ctx.fill();
  } else if(o.type === "bed"){
    ctx.fillStyle = "#eceff1"; ctx.fillRect(x, y+h*0.2, w, h*0.72);
    ctx.fillStyle = "#90caf9"; ctx.fillRect(x+w*0.3, y+h*0.2, w*0.7, h*0.72);
    ctx.fillStyle = "#fff"; ctx.fillRect(x+w*0.05, y+h*0.3, w*0.2, h*0.42);
    ctx.strokeStyle = "#90a4ae"; ctx.lineWidth = 3; ctx.strokeRect(x, y+h*0.2, w, h*0.72);
    ctx.fillStyle = "#e4002b";
    var cxp = x+w*0.65, cyp = y+h*0.56, s = tile*0.16;
    ctx.fillRect(cxp-s/3, cyp-s, s*0.66, s*2); ctx.fillRect(cxp-s, cyp-s/3, s*2, s*0.66);
  } else if(o.type === "locker"){
    ctx.fillStyle = o.color; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(x, y, w, h*0.16);
    ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 2;
    var n = Math.max(2, Math.round(o.w));
    for(var j=1;j<n;j++){ ctx.beginPath(); ctx.moveTo(x+w*j/n, y); ctx.lineTo(x+w*j/n, y+h); ctx.stroke(); }
    ctx.fillStyle = "#ffd54f";
    for(var k=0;k<n;k++) ctx.fillRect(x+w*(k+0.72)/n, y+h*0.42, 4, h*0.2);
  } else if(o.type === "shelf"){
    ctx.fillStyle = o.color; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(0,0,0,.28)";
    [0.36,0.68].forEach(function(f){ ctx.fillRect(x, y+h*f, w, Math.max(3,tile*0.08)); });
    var cols = ["#ffb300","#26a69a","#ec407a","#5c6bc0","#ef5350","#66bb6a"];
    for(var r2=0;r2<3;r2++) for(var c2=0;c2<Math.floor(o.w);c2++){
      ctx.fillStyle = cols[(r2*3+c2) % cols.length];
      ctx.fillRect(x+6+c2*tile*0.92, y+h*(0.08+r2*0.32), tile*0.72, h*0.22);
    }
  } else if(o.type === "crates"){
    var rows = Math.max(1, Math.round(o.h));
    for(var r3=0;r3<rows;r3++) for(var c3=0;c3<Math.floor(o.w);c3++){
      var bx = x+c3*tile, by = y+r3*(h/rows), bw = tile, bh = h/rows;
      ctx.fillStyle = (r3+c3)%2 ? "#b08968" : "#a1887f";
      ctx.fillRect(bx+2, by+2, bw-4, bh-4);
      ctx.strokeStyle = "rgba(93,64,55,.8)"; ctx.lineWidth = 2;
      ctx.strokeRect(bx+2, by+2, bw-4, bh-4);
      ctx.beginPath(); ctx.moveTo(bx+2, by+2); ctx.lineTo(bx+bw-2, by+bh-2); ctx.stroke();
    }
  } else { /* bench / desk */
    ctx.fillStyle = o.color; ctx.fillRect(x, y+h*0.18, w, h*0.62);
    ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(x, y+h*0.18, w, h*0.16);
    ctx.fillStyle = "rgba(0,0,0,.3)";
    ctx.fillRect(x+w*0.06, y+h*0.8, w*0.08, h*0.2);
    ctx.fillRect(x+w*0.86, y+h*0.8, w*0.08, h*0.2);
    if(o.type === "desk"){
      ctx.fillStyle = "#263238"; ctx.fillRect(x+w*0.38, y-h*0.12, w*0.24, h*0.34);
      ctx.fillStyle = "#b3e5fc"; ctx.fillRect(x+w*0.40, y-h*0.09, w*0.20, h*0.28);
      ctx.fillStyle = "#eceff1"; ctx.fillRect(x+w*0.36, y+h*0.3, w*0.28, h*0.1);
    }
  }
  if(o.label) mundoPill(ctx, o.label, x+w/2, y - tile*0.24, tile, "rgba(8,10,22,.78)", "#fff");
  ctx.restore();
}
function mundoDrawSpot(ctx, s, sx, sy, tile, now){
  var x = sx(s.x), y = sy(s.y);
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.25)";
  ctx.beginPath(); ctx.ellipse(x, y+tile*0.42, tile*0.34, tile*0.12, 0, 0, 7); ctx.fill();
  var marked = s.mark && s.mark();
  if(s.kind === "npc"){
    var bob = Math.sin(now/420 + s.x) * tile*0.03;
    var bw = tile*0.62, bh = tile*0.78;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(x-bw/2, y+tile*0.42+bob);
    ctx.lineTo(x-bw*0.34, y-bh*0.28+bob);
    ctx.lineTo(x+bw*0.34, y-bh*0.28+bob);
    ctx.lineTo(x+bw/2, y+tile*0.42+bob);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.fillRect(x-bw*0.4, y+bh*0.08+bob, bw*0.8, tile*0.09);
    ctx.fillStyle = "#f4c69a";
    ctx.beginPath(); ctx.arc(x, y-bh*0.52+bob, tile*0.30, 0, 7); ctx.fill();
    if(s.helmet){
      ctx.fillStyle = s.helmet;
      ctx.beginPath(); ctx.arc(x, y-bh*0.60+bob, tile*0.33, Math.PI, 0); ctx.fill();
      ctx.fillRect(x-tile*0.4, y-bh*0.62+bob, tile*0.8, tile*0.1);
    } else {
      ctx.fillStyle = "#37474f";
      ctx.beginPath(); ctx.arc(x, y-bh*0.62+bob, tile*0.31, Math.PI, 0); ctx.fill();
    }
    ctx.fillStyle = "#263238";
    ctx.beginPath(); ctx.arc(x-tile*0.11, y-bh*0.5+bob, Math.max(2,tile*0.045), 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x+tile*0.11, y-bh*0.5+bob, Math.max(2,tile*0.045), 0, 7); ctx.fill();
    mundoPill(ctx, s.name, x, y-tile*1.18+bob, tile, "rgba(8,10,22,.85)", "#fff");
  } else if(s.kind === "chest"){
    var opened = s.mark && !s.mark();
    var w = tile*0.86, h = tile*0.62;
    ctx.fillStyle = "#6d4c41"; ctx.fillRect(x-w/2, y-h*0.2, w, h*0.72);
    ctx.fillStyle = opened ? "#4e342e" : "#8d5a2b";
    if(opened){
      ctx.save(); ctx.translate(x-w/2, y-h*0.2); ctx.rotate(-0.7);
      ctx.fillRect(0, -h*0.34, w, h*0.34); ctx.restore();
      ctx.fillStyle = "#2d1a12"; ctx.fillRect(x-w/2+4, y-h*0.2, w-8, h*0.2);
    } else {
      ctx.beginPath(); ctx.arc(x, y-h*0.2, w/2, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#ffd54f"; ctx.fillRect(x-tile*0.09, y-h*0.34, tile*0.18, tile*0.3);
      if(Math.floor(now/300) % 2){
        ctx.fillStyle = "#fff59d";
        ctx.font = "900 " + Math.round(tile*0.5) + "px Archivo, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("✦", x+w*0.42, y-h*0.72);
      }
    }
    ctx.strokeStyle = "rgba(0,0,0,.4)"; ctx.lineWidth = 2;
    ctx.strokeRect(x-w/2, y-h*0.2, w, h*0.72);
  } else if(s.kind === "save"){
    var pulse = 1 + Math.sin(now/260) * 0.14;
    ctx.fillStyle = "#ffd54f";
    ctx.strokeStyle = "#e65100"; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for(var i=0;i<10;i++){
      var ang = -Math.PI/2 + i*Math.PI/5;
      var rad = (i%2 ? tile*0.2 : tile*0.44) * pulse;
      var px = x + Math.cos(ang)*rad, py = y - tile*0.28 + Math.sin(ang)*rad;
      if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    mundoPill(ctx, "Guardar", x, y+tile*0.62, tile, "rgba(8,10,22,.8)", "#ffd54f");
  } else if(s.kind === "sign"){
    ctx.fillStyle = "#5d4037"; ctx.fillRect(x-tile*0.06, y-tile*0.1, tile*0.12, tile*0.55);
    ctx.fillStyle = s.color || "#ffb300";
    ctx.beginPath();
    ctx.moveTo(x, y-tile*1.05); ctx.lineTo(x+tile*0.42, y-tile*0.28); ctx.lineTo(x-tile*0.42, y-tile*0.28);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#14141f"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#14141f";
    ctx.font = "900 " + Math.round(tile*0.52) + "px Archivo, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(s.symbol || "!", x, y-tile*0.5);
  } else if(s.kind === "trophy"){
    ctx.fillStyle = "#5d4037"; ctx.fillRect(x-tile*0.42, y+tile*0.05, tile*0.84, tile*0.4);
    ctx.fillStyle = MUNDO.finished ? "#ffd54f" : "rgba(255,213,79,.35)";
    ctx.beginPath();
    ctx.moveTo(x-tile*0.3, y-tile*0.85); ctx.lineTo(x+tile*0.3, y-tile*0.85);
    ctx.lineTo(x+tile*0.2, y-tile*0.3); ctx.lineTo(x-tile*0.2, y-tile*0.3);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = MUNDO.finished ? "#e65100" : "rgba(230,81,0,.4)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x-tile*0.36, y-tile*0.68, tile*0.16, Math.PI*0.5, Math.PI*1.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(x+tile*0.36, y-tile*0.68, tile*0.16, -Math.PI*0.6, Math.PI*0.5); ctx.stroke();
    ctx.fillStyle = MUNDO.finished ? "#ffd54f" : "rgba(255,213,79,.35)";
    ctx.fillRect(x-tile*0.07, y-tile*0.3, tile*0.14, tile*0.22);
    ctx.fillRect(x-tile*0.24, y-tile*0.1, tile*0.48, tile*0.14);
    if(MUNDO.finished) mundoPill(ctx, "★ Tu certificado", x, y-tile*1.25, tile, "#ffd54f", "#3a2a00");
  } else if(s.kind === "object"){
    var done = s.done && s.done();
    ctx.strokeStyle = done ? "#00c853" : "#ffd54f";
    ctx.lineWidth = Math.max(3, tile*0.08);
    ctx.setLineDash([tile*0.16, tile*0.12]);
    ctx.beginPath();
    ctx.ellipse(x, y+tile*0.18, tile*0.52, tile*0.3, 0, 0, 7);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = done ? "#00c853" : "#e4002b";
    ctx.beginPath(); ctx.arc(x, y-tile*0.72 + Math.sin(now/300)*tile*0.06, tile*0.3, 0, 7); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "900 " + Math.round(tile*0.44) + "px Archivo, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(done ? "✓" : (s.symbol || "!"), x, y-tile*0.7 + Math.sin(now/300)*tile*0.06);
  }
  if(marked && s.kind === "npc"){
    var by = y - tile*1.72 + Math.sin(now/280)*tile*0.07;
    ctx.fillStyle = "#ffd54f";
    ctx.beginPath(); ctx.arc(x, by, tile*0.3, 0, 7); ctx.fill();
    ctx.strokeStyle = "#e65100"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#3a2a00";
    ctx.font = "900 " + Math.round(tile*0.46) + "px Archivo, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("!", x, by+1);
  }
  if(MUNDO.nearSpot === s){
    ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(x, y+tile*0.42, tile*0.55, tile*0.2, 0, 0, 7); ctx.stroke();
  }
  ctx.restore();
}
function mundoDrawPlayer(ctx, sx, sy, tile, now){
  var x = sx(MUNDO.x), y = sy(MUNDO.y);
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.beginPath(); ctx.ellipse(x, y+tile*0.46, tile*0.34, tile*0.13, 0, 0, 7); ctx.fill();
  var h = tile * 1.62, w = h * (190/351);
  if(mundoSheetReady && mundoSheet){
    var fw = mundoSheet.naturalWidth / 4, fh = mundoSheet.naturalHeight / 4;
    var row = MUNDO_DIR_ROW[MUNDO.dir] || 0;
    var frame = MUNDO.moving ? MUNDO.frame : 0;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(mundoSheet, frame*fw, row*fh, fw, fh, x-w/2, y+tile*0.5-h, w, h);
  } else {
    ctx.fillStyle = "#21457c";
    ctx.fillRect(x-w*0.32, y-tile*0.55, w*0.64, tile*0.95);
    ctx.fillStyle = "#f4c69a";
    ctx.beginPath(); ctx.arc(x, y-tile*0.78, tile*0.3, 0, 7); ctx.fill();
    ctx.fillStyle = "#ffb300";
    ctx.beginPath(); ctx.arc(x, y-tile*0.86, tile*0.34, Math.PI, 0); ctx.fill();
  }
  ctx.restore();
}
