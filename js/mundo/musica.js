/* js/mundo/musica.js : musiquita RPG chiptune con WebAudio, sin archivos.
   Bucle agradable que cambia de tempo, tono y timbre por zona; suena
   bajita bajo los efectos y respeta sonido y volumen de Ajustes. */
var mundoMusic = {timer:null, step:0, nextAt:0, zone:"vestuarios", gain:null};
var MUNDO_MUSIC_ZONES = {
  vestuarios:{tempo:112, transpose:0,  wave:"square",   arp:[0,4,7,12]},
  obra:      {tempo:124, transpose:2,  wave:"square",   arp:[0,7,12,7]},
  taller:    {tempo:118, transpose:-2, wave:"triangle", arp:[0,3,7,12]},
  almacen:   {tempo:104, transpose:-4, wave:"triangle", arp:[0,7,3,7]},
  oficina:   {tempo:96,  transpose:5,  wave:"sine",     arp:[0,4,7,11]},
  hospital:  {tempo:92,  transpose:7,  wave:"sine",     arp:[0,7,12,16]}
};
var MUNDO_CHORDS = [110, 87.31, 130.81, 98]; /* La menor, Fa, Do, Sol */
var MUNDO_MELODY = [12,-1,16,-1,19,-1,16,-1, 17,-1,16,-1,12,-1,-1,-1,
                    14,-1,17,-1,21,-1,19,-1, 16,-1,14,-1,12,-1,-1,-1];
function mundoMusicZone(id){
  if(MUNDO_MUSIC_ZONES[id]) mundoMusic.zone = id;
}
function mundoPaintMusicBtn(){
  var b = document.getElementById("mundoMusicBtn");
  if(b){
    b.textContent = MUNDO && MUNDO.musicOn ? "♪" : "✕";
    b.classList.toggle("off", !(MUNDO && MUNDO.musicOn));
  }
}
function mundoToggleMusic(){
  if(!MUNDO) return;
  MUNDO.musicOn = !MUNDO.musicOn;
  mundoPaintMusicBtn();
  if(MUNDO.musicOn){ mundoStartMusic(); mundoToast("Música del mundo: sí"); }
  else { mundoStopMusic(); mundoToast("Música del mundo: no"); }
}
function mundoNote(freq, at, dur, type, vol){
  var ctx = audioCtx;
  var o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g); g.connect(mundoMusic.gain);
  o.start(at); o.stop(at + dur + 0.03);
}
function mundoMusicSchedule(){
  if(view !== "mundo" || !MUNDO || !MUNDO.musicOn || !settings.sound || document.hidden){
    mundoStopMusic();
    return;
  }
  var ctx = ensureAudio();
  if(!ctx){ mundoStopMusic(); return; }
  if(!mundoMusic.gain){
    mundoMusic.gain = ctx.createGain();
    mundoMusic.gain.gain.value = 0.5;
    mundoMusic.gain.connect(audioOut(ctx));
  }
  var cfg = MUNDO_MUSIC_ZONES[mundoMusic.zone] || MUNDO_MUSIC_ZONES.vestuarios;
  var stepDur = 60 / cfg.tempo / 2;
  if(mundoMusic.nextAt < ctx.currentTime + 0.05) mundoMusic.nextAt = ctx.currentTime + 0.06;
  while(mundoMusic.nextAt < ctx.currentTime + 0.22){
    var step = mundoMusic.step % 32;
    var bar = Math.floor(step / 8) % 4;
    var root = MUNDO_CHORDS[bar] * Math.pow(2, cfg.transpose / 12);
    var at = mundoMusic.nextAt;
    if(step % 8 === 0) mundoNote(root / 2, at, stepDur * 3.4, "triangle", 0.055);
    if(step % 8 === 4) mundoNote(root * 0.75, at, stepDur * 2.6, "triangle", 0.04);
    var arpSemi = cfg.arp[step % 4];
    mundoNote(root * 2 * Math.pow(2, arpSemi / 12), at, stepDur * 0.92, cfg.wave, 0.016);
    var mel = MUNDO_MELODY[step];
    if(mel >= 0){
      mundoNote(220 * Math.pow(2, (mel + cfg.transpose) / 12), at, stepDur * 1.8, cfg.wave, 0.034);
    }
    mundoMusic.step++;
    mundoMusic.nextAt += stepDur;
  }
}
function mundoStartMusic(){
  if(!MUNDO || !MUNDO.musicOn || !settings.sound || view !== "mundo") return;
  var ctx = ensureAudio();
  if(!ctx) return;
  var z = mundoZoneAt(MUNDO.x, MUNDO.y);
  if(z) mundoMusicZone(z.id);
  if(mundoMusic.timer) return;
  mundoMusic.nextAt = 0;
  mundoMusicSchedule();
  mundoMusic.timer = setInterval(mundoMusicSchedule, 90);
}
function mundoStopMusic(){
  if(mundoMusic.timer){ clearInterval(mundoMusic.timer); mundoMusic.timer = null; }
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
  var portrait = "assets/imagen-fee1036b3d.png", portraitAlt = "Personaje pixel art";
  if(page.who.indexOf("Cofre") >= 0){ portrait = "assets/imagen-a98150acdb.png"; portraitAlt = "Casco pixel art del cofre"; }
  else if(page.who.indexOf("guardado") >= 0){ portrait = "assets/imagen-5066124c84.png"; portraitAlt = "Taquilla abierta pixel art"; }
  else if(page.who.indexOf("Riesgo") >= 0 || page.who.indexOf("Examen") >= 0 || page.who.indexOf("Puesto") >= 0){
    portrait = "assets/imagen-62d71b694d.png"; portraitAlt = "Tarjeta de examen pixel art";
  }
  else if(page.who.indexOf("Mundo") >= 0 || page.who.indexOf("Vitrina") >= 0){
    portrait = "assets/imagen-708fd52337.png"; portraitAlt = "Tu personaje pixel art, el Vigía";
  }
  var html = '<div class="mundo-dlg-flex"><img class="mundo-portrait" src="' + portrait +
    '" alt="' + portraitAlt + '"><div class="mundo-dlg-body">' +
    '<span class="who">' + esc(page.who) + '</span><p>' + esc(page.text) + '</p></div></div>';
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
    mundoGainCoins(2); mundoGainXp(8);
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
  if(!mundoDlg && (k === "Escape" || k === "p" || k === "P")){
    e.preventDefault();
    if(mundoEls.overlay.classList.contains("show") && MUNDO.started) mundoHideOverlay();
    else mundoShowPause();
    return;
  }
  if(!mundoDlg && (k === "m" || k === "M")){ e.preventDefault(); mundoShowMissions(); return; }
  if(!mundoDlg && (k === "f" || k === "F")){ e.preventDefault(); mundoToggleFullscreen(); return; }
  mundoStartMusic();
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
  for(var ti=0;ti<MUNDO_TERRAIN.length;ti++){
    var tr = MUNDO_TERRAIN[ti];
    if(mundoInRect(x, y + 0.18, tr, 0.08) && !(tr.bridge && mundoInRect(x, y + 0.18, tr.bridge, 0.05))) return true;
  }
  var i, o;
  for(i=0;i<MUNDO_OBSTACLES.length;i++){
    o = MUNDO_OBSTACLES[i];
    if(x + hw > o.x && x - hw < o.x + o.w && bottom > o.y + 0.35 && top < o.y + o.h) return true;
  }
  for(i=0;i<MUNDO_RPG_GATES.length;i++){
    o = MUNDO_RPG_GATES[i];
    if(!mFlag(o.id) && x + hw > o.x && x - hw < o.x + o.w && bottom > o.y + 0.35 && top < o.y + o.h) return true;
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
    if(now - (MUNDO.lastTrail || 0) > 170){
      MUNDO.lastTrail = now;
      if(!MUNDO.trail) MUNDO.trail = [];
      MUNDO.trail.push({x:MUNDO.x, y:MUNDO.y + 0.42, dir:MUNDO.dir, at:now,
        side:(MUNDO.trail.length % 2 ? 1 : -1)});
      if(MUNDO.trail.length > 26) MUNDO.trail.shift();
    }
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
      mundoMusicZone(z.id);
    }
  }
  /* RPG: estrellas coleccionables al pasar por encima */
  if(!blocked && MUNDO.started){
    mundoRpgEnsure();
    for(var si=0;si<MUNDO_STARS.length;si++){
      var star = MUNDO_STARS[si];
      if(!mFlag(star.id) && Math.hypot(star.x - MUNDO.x, star.y - MUNDO.y) < 0.6){
        MUNDO.flags[star.id] = true;
        playSound("success"); buzz(12);
        mundoGainCoins(5); mundoGainXp(10);
        mundoToast("★ Estrella de prevención " + mundoStarsGot() + "/12 · +5 tuercas");
        mundoHUD();
      }
    }
    var zoneNow = mundoZoneAt(MUNDO.x, MUNDO.y);
    if(zoneNow) MUNDO.flags["visita_" + zoneNow.id] = true;
    mundoMaybeEvent();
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
/* ---- Dibujo del mundo: pixel art auténtico estilo Undertale ----
   Tiles de 16 píxeles lógicos, coordenadas ajustadas a la rejilla,
   sprites de Carlos y atlas propio (assets/imagen-90661904b3.png).
   Nada de formas vectoriales suaves ni difuminados. */
var MUNDO_ATLAS_ORDER = ["sword","wrench","hammer","drill","chest-closed","chest-open","tree","bush",
  "flowers","rock","house","fence","lamp","sign-work","cone","barrel","crate","table","chair","bed",
  "shelf","plant-pot","bridge","water","lava","grass","dirt","door-locked","door-open","key","shield",
  "medkit","dea","mannequin","scaffold","machine","desk","forklift","heart","star","toolbox",
  "extinguisher","ladder","window","sofa","wardrobe"];
function mundoHash(x,y){ var n = (x*374761393 + y*668265263) ^ ((x+y)*1274126177); return ((n >> 13) & 1023) / 1023; }
function mundoAtlasDraw(ctx, name, x, y, w, h){
  var i = MUNDO_ATLAS_ORDER.indexOf(name);
  if(i < 0 || !mundoSpriteReady("atlas")) return false;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(mundoSprites.atlas, (i%8)*96, Math.floor(i/8)*96, 96, 96, x, y, w, h);
  return true;
}
function mundoSpriteDraw(ctx, key, cx, bottom, h, tint){
  /* sprite de Carlos preparado a tamaño de mundo, anclado por los pies */
  var img = mundoSprites[key];
  if(!img || !mundoSpriteReady(key)) return false;
  var aspect = img.naturalWidth / img.naturalHeight;
  var w = h * aspect;
  var prepW = Math.max(24, Math.round(w * 1.6)), prepH = Math.max(24, Math.round(h * 1.6));
  var prep = mundoPrep(key, prepW, prepH, tint);
  ctx.imageSmoothingEnabled = false;
  if(prep) ctx.drawImage(prep, Math.round(cx - w/2), Math.round(bottom - h), Math.round(w), Math.round(h));
  else ctx.drawImage(img, Math.round(cx - w/2), Math.round(bottom - h), Math.round(w), Math.round(h));
  return true;
}
function mundoPixelShadow(ctx, cx, cy, w, unit){
  ctx.fillStyle = "rgba(0,0,0,.38)";
  var rows = [[0.62,0],[0.92,1],[1,2],[0.92,3],[0.62,4]];
  for(var i=0;i<rows.length;i++){
    var rw = w * rows[i][0];
    ctx.fillRect(Math.round(cx - rw/2), Math.round(cy + rows[i][1]*unit), Math.round(rw), Math.max(2,unit));
  }
}
function mundoDraw(now){
  if(!mundoEls || !mundoEls.w) return;
  var ctx = mundoEls.ctx, W = mundoEls.w, H = mundoEls.h;
  ctx.setTransform(mundoEls.dpr, 0, 0, mundoEls.dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
  var tile = Math.max(40, Math.min(W / 19, H / 12.2));
  if(W < 720) tile = Math.max(42, Math.min(W / 10.2, H / 14.5));
  var unit = Math.max(2, Math.round(tile / 16));
  tile = unit * 16;
  var viewW = W / tile, viewH = H / tile;
  var camX = Math.max(viewW/2, Math.min(MUNDO_W - viewW/2, MUNDO.camX));
  var camY = Math.max(viewH/2, Math.min(MUNDO_H - viewH/2, MUNDO.camY));
  if(viewW >= MUNDO_W + 2) camX = MUNDO_W / 2;
  if(viewH >= MUNDO_H + 2) camY = MUNDO_H / 2;
  /* cámara ajustada a la rejilla de píxeles: movimiento a pasos, como Undertale */
  var camPxX = Math.round((camX * tile - W/2) / unit) * unit;
  var camPxY = Math.round((camY * tile - H/2) / unit) * unit;
  function sx(wx){ return Math.round(wx * tile - camPxX); }
  function sy(wy){ return Math.round(wy * tile - camPxY); }
  function px(x,y,w,h,color){
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x/unit)*unit, Math.round(y/unit)*unit,
      Math.max(unit, Math.round(w/unit)*unit), Math.max(unit, Math.round(h/unit)*unit));
  }
  ctx.fillStyle = "#05060d";
  ctx.fillRect(0, 0, W, H);
  var tx0 = Math.max(0, Math.floor(camX - viewW/2 - 1)), tx1 = Math.min(MUNDO_W - 1, Math.ceil(camX + viewW/2 + 1));
  var ty0 = Math.max(0, Math.floor(camY - viewH/2 - 1)), ty1 = Math.min(MUNDO_H - 1, Math.ceil(camY + viewH/2 + 1));

  /* ---- suelo por zonas: tiles pixel art con textura propia ---- */
  MUNDO_ZONES.forEach(function(z){
    if(z.x + z.w < tx0 || z.x > tx1 || z.y + z.h < ty0 || z.y > ty1) return;
    for(var ty=Math.max(ty0,z.y); ty<Math.min(ty1+1,z.y+z.h); ty++){
      for(var tx=Math.max(tx0,z.x); tx<Math.min(tx1+1,z.x+z.w); tx++){
        var x = sx(tx), y = sy(ty), h1 = mundoHash(tx,ty);
        ctx.fillStyle = (tx + ty) % 2 ? z.floor : z.alt;
        ctx.fillRect(x, y, tile, tile);
        for(var sp=0;sp<3;sp++){
          var sh = mundoHash(tx*7+sp, ty*11+sp*3);
          px(x + unit*2 + sh*(tile-unit*5), y + unit*2 + mundoHash(tx+sp*13,ty+sp)*(tile-unit*5),
             unit, unit, sp%2 ? "rgba(255,255,255,.13)" : "rgba(0,0,0,.16)");
        }
        if(z.kind === "tile" || z.kind === "hospital"){
          px(x, y, tile, unit, z.lo); px(x, y, unit, tile, z.lo);
          if(h1 > 0.86) px(x+tile*0.62, y+tile*0.62, unit*2, unit*2, z.hi);
          if(z.kind === "hospital" && (tx % 8 === 4) && (ty % 8 === 4)){
            px(x+tile*0.42, y+tile*0.25, unit*2, unit*8, "rgba(228,0,43,.35)");
            px(x+tile*0.25, y+tile*0.42, unit*8, unit*2, "rgba(228,0,43,.35)");
          }
        } else if(z.kind === "wood"){
          px(x, y+tile-unit, tile, unit, z.lo);
          px(x + (ty%2 ? tile*0.5 : 0), y, unit, tile, z.lo);
          if(h1 > 0.7) px(x+tile*0.2, y+tile*0.45, tile*0.45, unit, z.hi);
        } else if(z.kind === "metal"){
          px(x, y, tile, unit, z.lo); px(x, y, unit, tile, z.lo);
          px(x+unit, y+unit, unit, unit, z.hi); px(x+tile-unit*2, y+unit, unit, unit, z.hi);
          px(x+unit, y+tile-unit*2, unit, unit, z.hi); px(x+tile-unit*2, y+tile-unit*2, unit, unit, z.hi);
          if(h1 > 0.8) px(x+tile*0.3, y+tile*0.55, tile*0.4, unit, z.lo);
        } else if(z.kind === "concrete"){
          px(x, y+tile-unit, tile, unit, z.lo);
          if(h1 > 0.62) px(x+tile*h1*0.7, y+tile*0.3, unit*2, unit, z.hi);
          if(h1 < 0.16) px(x+tile*0.25, y+tile*0.68, tile*0.4, unit, z.lo);
        } else { /* dirt: tierra de obra con piedras y hierba en los bordes */
          if(h1 > 0.55) px(x+tile*(h1-0.4), y+tile*0.35, unit*2, unit, z.hi);
          if(h1 < 0.22) px(x+tile*0.55, y+tile*0.7, unit*3, unit*2, z.lo);
          if(ty === z.y + 1 || ty === z.y + z.h - 2){
            if(h1 > 0.45){
              px(x+tile*0.3, y+tile*0.55, unit, unit*4, "#3e7d3a");
              px(x+tile*0.45, y+tile*0.4, unit, unit*5, "#57a04e");
              px(x+tile*0.6, y+tile*0.6, unit, unit*3, "#3e7d3a");
            }
          }
        }
      }
    }
    ctx.fillStyle = z.label;
    ctx.font = "900 " + Math.round(tile * 0.8) + "px Archivo, sans-serif";
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText(z.name.toUpperCase(), sx(z.x + 1.1), sy(z.y + 0.55));
  });

  /* ---- caminos: alfombra / carril pixel art hacia las puertas ---- */
  [[14.7,25,2.6,23],[14.7,1,2.6,23],[1,10.7,31,2.6],[33,10.7,31,2.6],[66,10.7,31,2.6],
   [80.7,1,2.6,23],[80.7,25,2.6,23],[33,35.7,31,2.6],[66,35.7,31,2.6],[1,35.7,31,2.6]
  ].forEach(function(p){
    var x = sx(p[0]), y = sy(p[1]), w = p[2]*tile, h = p[3]*tile;
    ctx.fillStyle = "rgba(255,244,214,.16)";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(255,213,79,.5)";
    if(w > h){ ctx.fillRect(x, y, w, unit); ctx.fillRect(x, y+h-unit, w, unit); }
    else { ctx.fillRect(x, y, unit, h); ctx.fillRect(x+w-unit, y, unit, h); }
  });

  /* ---- agua, lava y puentes ---- */
  MUNDO_TERRAIN.forEach(function(tr){
    var x = sx(tr.x), y = sy(tr.y), w = tr.w*tile, h = tr.h*tile;
    if(x + w < 0 || x > W || y + h < 0 || y > H) return;
    px(x-unit, y-unit*2, w+unit*2, unit*2, "#23283d");
    px(x-unit, y+h, w+unit*2, unit*2, "#23283d");
    var frame = Math.floor(now / 420) % 2;
    for(var tx=Math.floor(tr.x); tx<tr.x+tr.w; tx++){
      var name = tr.type === "lava" ? "lava" : "water";
      mundoAtlasDraw(ctx, name, sx(tx), y + (frame && tx%2 ? unit : 0), tile, h);
    }
    /* brillos / burbujas animados por pasos */
    for(var i=0;i<tr.w;i++){
      var bx = x + (i + ((Math.floor(now/300)+i)%3)*0.3) * tile;
      if(tr.type === "lava"){
        px(bx, y+h*0.3, unit*2, unit, "#ffd54f");
        if((i + Math.floor(now/500)) % 4 === 0) px(bx+unit*3, y+h*0.62, unit*3, unit, "#ffecb3");
      } else {
        px(bx, y+h*0.35, unit*4, unit, "rgba(255,255,255,.75)");
      }
    }
    if(tr.bridge){
      var b = tr.bridge, bx2 = sx(b.x), by2 = sy(b.y), bw = b.w*tile, bh = b.h*tile;
      for(var pI=0;pI<Math.ceil(b.h*2);pI++){
        px(bx2, by2 + pI*bh/(b.h*2), bw, bh/(b.h*2)-unit, pI%2 ? "#a06834" : "#b47a42");
      }
      px(bx2, by2, unit*2, bh, "#5d3a1e"); px(bx2+bw-unit*2, by2, unit*2, bh, "#5d3a1e");
      px(bx2, by2, bw, unit*2, "#7a4a21"); px(bx2, by2+bh-unit*2, bw, unit*2, "#7a4a21");
      for(var post=0;post<4;post++){
        px(bx2-unit, by2+post*bh/3.4, unit*2, unit*3, "#4e2f16");
        px(bx2+bw-unit, by2+post*bh/3.4, unit*2, unit*3, "#4e2f16");
      }
    }
  });

  /* ---- peligros en el suelo, pixel art ---- */
  MUNDO_HAZARDS.forEach(function(hz){
    if(hz.fixedBy && mFlag(hz.fixedBy)) return;
    var x = sx(hz.x), y = sy(hz.y), w = hz.w*tile, h = hz.h*tile;
    if(hz.type === "cable"){
      for(var i=0;i<24;i++){
        var cxp = x + w*i/24, cyp = y + h/2 + Math.round(Math.sin(i*1.4)*2)*unit;
        px(cxp, cyp, tile/5, unit*2, "#14161f");
        if(i%6===3) px(cxp, cyp-unit, unit, unit, "#e65100");
      }
      if(Math.floor(now/240) % 2){
        px(x+w*0.5, y+h*0.18, unit*2, unit*5, "#ffd54f");
        px(x+w*0.5-unit*2, y+h*0.42, unit*5, unit*2, "#ffd54f");
      }
    } else {
      var base = hz.type === "puddle" ? "#2f7fc4" : "#23232c";
      var hi = hz.type === "puddle" ? "#9fd8f5" : "#4a4a58";
      px(x+tile*0.4, y+h*0.22, w-tile*0.8, h*0.56, base);
      px(x, y+h*0.38, w, h*0.3, base);
      px(x+w*0.22, y+h*0.34, tile*0.7, unit*2, hi);
      px(x+w*0.62, y+h*0.58, tile*0.45, unit, hi);
    }
  });

  /* ---- muros de ladrillo pixel art y puertas ---- */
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
      if(doorHere){
        var open = mundoDoorOpen(doorHere);
        if(doorHere.h >= 2){
          if(ty2 === doorHere.y){
            if(!mundoAtlasDraw(ctx, open ? "door-open" : "door-locked", x2, y2, tile, tile*2)){
              px(x2, y2, tile, tile*2, open ? "#0c2e1e" : "#7a1020");
            }
          }
        } else {
          px(x2, y2, tile, tile, open ? "#0c2e1e" : "#7a1020");
          px(x2, y2, tile, unit*2, "#3a2a1a");
          if(open){
            px(x2+tile*0.42, y2+tile*0.3, unit*3, unit*6, "#00e696");
            px(x2+tile*0.28, y2+tile*0.3, unit*7, unit*3, "#00e696");
          } else {
            for(var bar=0;bar<3;bar++) px(x2+unit*2+bar*unit*5, y2+unit*2, unit*2, tile-unit*4, "#c9cede");
            if(tx2 === doorHere.x) mundoAtlasDraw(ctx, "key", x2+tile*0.55, y2+tile*0.32, tile*0.85, tile*0.85);
          }
        }
      } else {
        ctx.fillStyle = "#2b3049";
        ctx.fillRect(x2, y2, tile, tile);
        px(x2, y2, tile, unit*3, "#454e73");
        px(x2, y2+unit*3, tile, unit, "#171b2c");
        px(x2, y2+tile*0.55, tile, unit, "#1d2238");
        px(x2 + (ty2%2 ? tile*0.5 : tile*0.18), y2+unit*4, unit, tile*0.42, "#1d2238");
        px(x2 + (ty2%2 ? tile*0.18 : tile*0.68), y2+tile*0.58, unit, tile*0.42, "#1d2238");
        if(mundoHash(tx2,ty2) > 0.9) px(x2+tile*0.62, y2+tile*0.72, unit*3, unit*2, "#3e6b4a");
        px(x2, y2+tile-unit*2, tile, unit*2, "rgba(0,0,0,.35)");
      }
    }
  }

  /* ---- estela guía: estrellitas pixel hacia el objetivo ---- */
  var target = mundoTargetSpot();
  if(target && !mundoDlg){
    var dxT = target.x - MUNDO.x, dyT = target.y - MUNDO.y;
    var distT = Math.hypot(dxT, dyT);
    if(distT > 1.6){
      var steps = Math.min(9, Math.floor(distT / 1.15));
      for(var gi=1;gi<=steps;gi++){
        var gx = MUNDO.x + dxT/distT * gi * 1.15;
        var gy = MUNDO.y + dyT/distT * gi * 1.15 + 0.42;
        var pulse = (Math.floor(now/260) + gi) % 3 === 0;
        var gs = pulse ? unit*3 : unit*2;
        px(sx(gx)-gs/2, sy(gy)-gs/2, gs, gs, pulse ? "#ffd54f" : "rgba(255,213,79,.55)");
      }
    }
  }
  /* ---- huellas al caminar ---- */
  if(MUNDO.trail){
    MUNDO.trail = MUNDO.trail.filter(function(t){ return now - t.at < 2600; });
    MUNDO.trail.forEach(function(t){
      var age = (now - t.at) / 2600;
      ctx.globalAlpha = Math.max(0, 0.5 * (1 - age));
      var fx = sx(t.x), fy = sy(t.y);
      var off = t.side * unit * 2;
      if(t.dir === "izquierda" || t.dir === "derecha"){
        px(fx-unit*2, fy+off, unit*4, unit*2, "#14161f");
      } else {
        px(fx+off-unit, fy-unit*2, unit*2, unit*4, "#14161f");
      }
      ctx.globalAlpha = 1;
    });
  }

  /* ---- RPG: estrellas coleccionables y puerta de energía ---- */
  MUNDO_STARS.forEach(function(star){
    if(mFlag(star.id)) return;
    var bobS = Math.floor(now/320 + star.x) % 2 ? unit*2 : 0;
    mundoAtlasDraw(ctx, "star", sx(star.x)-tile*0.34, sy(star.y)-tile*0.72-bobS, tile*0.68, tile*0.68);
    if(Math.floor(now/300) % 2){
      px(sx(star.x)+tile*0.34, sy(star.y)-tile*0.8-bobS, unit*2, unit*2, "#fff59d");
      px(sx(star.x)-tile*0.46, sy(star.y)-tile*0.5-bobS, unit*2, unit*2, "#fff59d");
    }
  });
  MUNDO_RPG_GATES.forEach(function(gate){
    if(mFlag(gate.id)) return;
    var gx = sx(gate.x), gy = sy(gate.y), gw = gate.w*tile, gh = gate.h*tile;
    px(gx, gy, gw, gh, "rgba(33,150,243,.28)");
    for(var barY=0;barY<gh;barY+=unit*5){
      px(gx, gy+barY, gw, unit*2, Math.floor(now/220)%2 ? "#64b5f6" : "#2196f3");
    }
    px(gx, gy, unit*2, gh, "#0d47a1"); px(gx+gw-unit*2, gy, unit*2, gh, "#0d47a1");
    mundoAtlasDraw(ctx, "key", gx-tile*0.28, gy+gh/2-tile*0.42, tile*0.85, tile*0.85);
  });

  /* ---- entidades ordenadas por profundidad ---- */
  var ents = [];
  MUNDO_DECOR.forEach(function(o){
    ents.push({y:o.y+o.h, draw:function(){
      mundoPixelShadow(ctx, sx(o.x+o.w/2), sy(o.y+o.h)-unit*2, o.w*tile*0.7, unit);
      mundoSpriteDraw(ctx, o.sprite, sx(o.x+o.w/2), sy(o.y+o.h), o.h*tile);
    }});
  });
  MUNDO_OBSTACLES.forEach(function(o){ ents.push({y:o.y+o.h, draw:function(){ mundoDrawObstacle(ctx,o,sx,sy,tile,unit); }}); });
  MUNDO_SPOTS.forEach(function(s){ ents.push({y:s.y+0.45, draw:function(){ mundoDrawSpot(ctx,s,sx,sy,tile,unit,now); }}); });
  ents.push({y:MUNDO.y+0.45, draw:function(){ mundoDrawPlayer(ctx,sx,sy,tile,unit,now); }});
  ents.sort(function(a,b){ return a.y - b.y; });
  ents.forEach(function(e){ e.draw(); });

  /* marco pixel y destello de daño (sin viñeta difuminada) */
  ctx.fillStyle = "#05060d";
  ctx.fillRect(0,0,W,unit); ctx.fillRect(0,H-unit,W,unit);
  ctx.fillRect(0,0,unit,H); ctx.fillRect(W-unit,0,unit,H);
  if(now < MUNDO.invulnUntil && Math.floor(now/140) % 2){
    ctx.fillStyle = "rgba(228,0,43,.15)"; ctx.fillRect(0,0,W,H);
  }
}
function mundoPill(ctx, text, cx, cy, tile, bg, fg){
  ctx.font = "700 " + Math.max(11, Math.round(tile*0.28)) + "px 'JetBrains Mono', monospace";
  var w = ctx.measureText(text).width + 18, h = Math.max(19, tile*0.42);
  ctx.fillStyle = bg;
  ctx.fillRect(Math.round(cx-w/2), Math.round(cy-h/2), Math.round(w), Math.round(h));
  ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2;
  ctx.strokeRect(Math.round(cx-w/2)+1, Math.round(cy-h/2)+1, Math.round(w)-2, Math.round(h)-2);
  ctx.fillStyle = fg;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, cx, cy + 1);
}
function mundoDrawObstacle(ctx, o, sx, sy, tile, unit){
  var x = sx(o.x), y = sy(o.y), w = o.w*tile, h = o.h*tile;
  var bottom = y + h;
  function px(pxx,pyy,pw,ph,color){
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(pxx/unit)*unit, Math.round(pyy/unit)*unit,
      Math.max(unit,Math.round(pw/unit)*unit), Math.max(unit,Math.round(ph/unit)*unit));
  }
  mundoPixelShadow(ctx, x+w/2, bottom-unit*3, w*0.9, unit);
  var atlasMap = {cone:"cone", plant:"plant-pot", hedge:"bush", cratewall:"crate", scaffold:"scaffold", machine:"machine",
    shelf:"shelf", forklift:"forklift", desk:"desk", bed:"bed", tree:"tree", bush:"bush",
    flowers:"flowers", rock:"rock", house:"house", fence:"fence", lamp:"lamp", barrel:"barrel",
    extinguisher:"extinguisher", ladder:"ladder", toolbox:"toolbox", sofa:"sofa", wardrobe:"wardrobe"};
  if(o.type === "locker"){
    /* taquillas de Carlos, una junto a otra */
    var n = Math.max(2, Math.round(o.w / 1.35));
    for(var i=0;i<n;i++){
      mundoSpriteDraw(ctx, "taquillaCerrada", x + w*(i+0.5)/n, bottom, tile*2.15);
    }
  } else if(o.type === "crates" || o.type === "load"){
    var cols = Math.max(1, Math.round(o.w)), rowsN = Math.max(1, Math.round(o.h));
    for(var r=0;r<rowsN;r++) for(var c=0;c<cols;c++){
      mundoAtlasDraw(ctx, "crate", x+c*w/cols, y+r*h/rowsN, w/cols, h/rowsN);
    }
    if(o.type === "load"){
      px(x+w/2-unit, y-tile*1.1, unit*2, tile*1.1, "#23283d");
      px(x+w/2-unit*3, y-unit*2, unit*6, unit*3, "#ffb300");
      px(x+unit*2, y+unit*2, w-unit*4, unit*2, "#ffb300");
    }
  } else if(o.type === "bench"){
    px(x, y, w, h*0.3, "#8d5a2b");
    px(x, y, w, unit*2, "#c98a4b");
    px(x, y+h*0.42, w, h*0.3, "#a06834");
    px(x, y+h*0.42, w, unit*2, "#d8a05e");
    for(var slat=1;slat<Math.round(o.w);slat++) px(x+slat*tile, y, unit, h*0.72, "#6d4520");
    px(x+unit*3, y+h*0.72, unit*3, h*0.28, "#4e2f16");
    px(x+w-unit*6, y+h*0.72, unit*3, h*0.28, "#4e2f16");
  } else if(atlasMap[o.type]){
    var name = atlasMap[o.type];
    if(o.type === "shelf" || o.type === "fence" || o.type === "hedge" || o.type === "cratewall"){
      var n2 = Math.max(1, Math.round(o.w / 1.6));
      for(var j=0;j<n2;j++) mundoAtlasDraw(ctx, name, x+j*w/n2, bottom-h*1.35, w/n2, h*1.35);
    } else if(o.type === "desk" || o.type === "bed" || o.type === "sofa" || o.type === "house"){
      mundoAtlasDraw(ctx, name, x, bottom-Math.max(h, w*0.72), w, Math.max(h, w*0.72));
    } else {
      var hh = Math.max(h, tile*1.5);
      mundoAtlasDraw(ctx, name, x+w/2-hh/2, bottom-hh, hh, hh);
    }
  } else {
    px(x, y, w, h, o.color || "#8d6e63");
    px(x, y, w, unit*2, "rgba(255,255,255,.35)");
  }
  if(o.label && Math.hypot(o.x+o.w/2-MUNDO.x, o.y+o.h/2-MUNDO.y) < 4.2){
    mundoPill(ctx, o.label, x+w/2, y-tile*0.34, tile, "rgba(5,6,13,.88)", "#fff");
  }
}
var MUNDO_NPC_LOOK = {
  marta:{dir:"miniFrente", acc:"bun", accColor:"#3a2a4d"},
  juan:{dir:"miniDerecha", acc:"cap", accColor:"#2196f3"},
  paco:{dir:"miniFrente", acc:"beard", accColor:"#5d4037"},
  ana:{dir:"miniIzquierda", acc:"bun", accColor:"#ab47bc"},
  lucia:{dir:"miniFrente", acc:"glasses", accColor:"#14141f"},
  diego:{dir:"miniDerecha", acc:"cap", accColor:"#ffd54f"},
  omar:{dir:"miniFrente", acc:"beard", accColor:"#263238"},
  bea:{dir:"miniIzquierda", acc:"bun", accColor:"#ec407a"},
  sara:{dir:"miniFrente", acc:"glasses", accColor:"#fb8c00"},
  luis:{dir:"miniDerecha", acc:"none", accColor:"#00897b"},
  nora:{dir:"miniFrente", acc:"cross", accColor:"#e4002b"},
  ivan:{dir:"miniIzquierda", acc:"cross", accColor:"#00acc1"},
  teo:{dir:"miniFrente", acc:"cap", accColor:"#e4002b"},
  nia:{dir:"miniIzquierda", acc:"bun", accColor:"#ab47bc"},
  bruno:{dir:"miniDerecha", acc:"beard", accColor:"#37474f"},
  alba:{dir:"miniFrente", acc:"glasses", accColor:"#26a69a"}
};
var MUNDO_CHEST_SPRITE = {
  "cofre-casco":"casco", "cofre-guantes":"guanteDelante", "cofre-gafas":"cabeza",
  "cofre-chaleco":"chaqueta", "cofre-botas":"bota", "cofre-mascarilla":"cabeza",
  "cofre-botiquin":"escudo"
};
var MUNDO_OBJECT_ICON = {
  "riesgo-andamio":"hammer", "riesgo-cable":"wrench", "riesgo-carga":"shield",
  "riesgo-taladro":"drill", "riesgo-estanteria":"ladder", "riesgo-carretilla":"forklift",
  "puesto-silla":"chair", "puesto-pantalla":"desk", "puesto-cables":"toolbox",
  "exam-dea":"dea", "exam-rcp":"mannequin", "exam-atrag":"medkit",
  "llave-bruno":"wrench"
};
function mundoDrawSpot(ctx, s, sx, sy, tile, unit, now){
  var x = sx(s.x), y = sy(s.y);
  function px(pxx,pyy,pw,ph,color){
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(pxx/unit)*unit, Math.round(pyy/unit)*unit,
      Math.max(unit,Math.round(pw/unit)*unit), Math.max(unit,Math.round(ph/unit)*unit));
  }
  mundoPixelShadow(ctx, x, y+tile*0.4, tile*0.72, unit);
  var marked = s.mark && s.mark();
  var near = MUNDO.nearSpot === s;
  if(s.kind === "npc"){
    var look = MUNDO_NPC_LOOK[s.id] || {dir:"miniFrente", acc:"none", accColor:s.color};
    var bob = Math.floor(now/480 + s.x) % 2 ? unit : 0;
    var hgt = tile*1.5, bottom = y + tile*0.48 + bob;
    if(!mundoSpriteDraw(ctx, look.dir, x, bottom, hgt, s.color)){
      px(x-tile*0.3, bottom-hgt, tile*0.6, hgt, s.color);
    }
    /* accesorio pixel para que cada NPC se distinga */
    var top = bottom - hgt;
    if(look.acc === "bun"){
      px(x+tile*0.2, top+unit*2, unit*3, unit*3, look.accColor);
    } else if(look.acc === "cap"){
      px(x-tile*0.26, top+tile*0.2, tile*0.52, unit*2, look.accColor);
    } else if(look.acc === "beard"){
      px(x-tile*0.2, top+hgt*0.42, tile*0.4, unit*5, look.accColor);
    } else if(look.acc === "glasses"){
      px(x-tile*0.28, top+hgt*0.3, tile*0.56, unit*2, look.accColor);
    } else if(look.acc === "cross"){
      px(x-unit, top+hgt*0.58, unit*2, unit*6, look.accColor);
      px(x-unit*3, top+hgt*0.58+unit*2, unit*6, unit*2, look.accColor);
    }
    if(near || marked) mundoPill(ctx, s.name, x, top-tile*0.34, tile, "rgba(5,6,13,.88)", "#fff");
  } else if(s.kind === "chest"){
    var opened = s.mark && !s.mark();
    mundoAtlasDraw(ctx, opened ? "chest-open" : "chest-closed", x-tile*0.55, y-tile*0.5, tile*1.1, tile*1.1);
    if(!opened){
      var bobY = Math.floor(now/320) % 2 ? unit*2 : 0;
      if(s.secret) mundoAtlasDraw(ctx, s.icon || "star", x-tile*0.31, y-tile*1.24-bobY, tile*0.62, tile*0.62);
      else mundoSpriteDraw(ctx, MUNDO_CHEST_SPRITE[s.id] || "casco", x, y-tile*0.62-bobY, tile*0.62);
      if(Math.floor(now/300) % 2){
        px(x+tile*0.5, y-tile*1.05, unit*2, unit*2, "#fff59d");
        px(x-tile*0.62, y-tile*0.8, unit*2, unit*2, "#fff59d");
      }
    }
  } else if(s.kind === "lever"){
    var leverDone = mFlag("puertaEnergia");
    px(x-tile*0.3, y+tile*0.18, tile*0.6, tile*0.3, "#37474f");
    px(x-tile*0.3, y+tile*0.18, tile*0.6, unit*2, "#78909c");
    var tilt = leverDone ? tile*0.22 : -tile*0.22;
    for(var li=0;li<6;li++){
      px(x + tilt*li/6 - unit, y+tile*0.2 - li*tile*0.13, unit*2, tile*0.14, "#cfd8dc");
    }
    px(x+tilt-tile*0.16, y-tile*0.78, tile*0.32, tile*0.32, s.color);
    px(x+tilt-tile*0.16, y-tile*0.78, tile*0.32, unit*2, "rgba(255,255,255,.55)");
    if(near) mundoPill(ctx, s.name, x, y-tile*1.08, tile, "rgba(5,6,13,.88)", "#fff");
  } else if(s.kind === "save"){
    mundoSpriteDraw(ctx, "taquillaCerrada", x, y+tile*0.5, tile*1.7);
    var starBob = Math.floor(now/300) % 2 ? unit*2 : 0;
    mundoAtlasDraw(ctx, "star", x-tile*0.32, y-tile*1.55-starBob, tile*0.64, tile*0.64);
    if(near) mundoPill(ctx, "Guardar", x, y+tile*0.78, tile, "rgba(5,6,13,.88)", "#ffd54f");
  } else if(s.kind === "sign"){
    mundoAtlasDraw(ctx, "sign-work", x-tile*0.55, y-tile*0.95, tile*1.1, tile*1.1);
    if(near) mundoPill(ctx, s.name, x, y-tile*1.25, tile, "rgba(5,6,13,.88)", "#ffd54f");
  } else if(s.kind === "trophy"){
    px(x-tile*0.45, y+tile*0.08, tile*0.9, tile*0.42, "#5d4037");
    px(x-tile*0.45, y+tile*0.08, tile*0.9, unit*2, "#8d5a2b");
    ctx.globalAlpha = MUNDO.finished ? 1 : 0.45;
    mundoSpriteDraw(ctx, "tarjeta", x, y+tile*0.02, tile*0.72);
    ctx.globalAlpha = 1;
    if(MUNDO.finished){
      mundoAtlasDraw(ctx, "star", x-tile*0.3, y-tile*1.35, tile*0.6, tile*0.6);
      mundoPill(ctx, "★ Tu certificado", x, y-tile*1.62, tile, "#ffd54f", "#3a2a00");
    }
  } else if(s.kind === "furniture"){
    mundoAtlasDraw(ctx, s.icon, x-tile*0.55, y-tile*0.6, tile*1.1, tile*1.1);
    if(near) mundoPill(ctx, s.name, x, y-tile*0.92, tile, "rgba(5,6,13,.88)", "#fff");
  } else if(s.kind === "object"){
    var done = s.done && s.done();
    /* anillo de píxeles en el suelo */
    for(var i=0;i<12;i++){
      var ang = i/12*Math.PI*2;
      px(x+Math.cos(ang)*tile*0.55-unit, y+tile*0.2+Math.sin(ang)*tile*0.24-unit,
         unit*2, unit*2, done ? "#00c853" : "#ffd54f");
    }
    var iconBob = Math.floor(now/320) % 2 ? unit*2 : 0;
    mundoAtlasDraw(ctx, MUNDO_OBJECT_ICON[s.id] || "sign-work",
      x-tile*0.42, y-tile*1.15-iconBob, tile*0.84, tile*0.84);
    px(x-tile*0.2, y-tile*1.62-iconBob, tile*0.4, tile*0.4, done ? "#00c853" : "#e4002b");
    ctx.fillStyle = "#fff";
    ctx.font = "900 " + Math.round(tile*0.34) + "px Archivo, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(done ? "✓" : (s.symbol || "!"), x, y-tile*1.4-iconBob);
  }
  if(marked && s.kind === "npc"){
    var by = y - tile*1.95 + (Math.floor(now/300)%2 ? unit*2 : 0);
    px(x-tile*0.2, by, tile*0.4, tile*0.4, "#ffd54f");
    ctx.fillStyle = "#3a2a00";
    ctx.font = "900 " + Math.round(tile*0.36) + "px Archivo, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("!", x, by+tile*0.21);
  }
  if(near){
    for(var j=0;j<14;j++){
      var a2 = j/14*Math.PI*2;
      px(x+Math.cos(a2)*tile*0.62-unit, y+tile*0.44+Math.sin(a2)*tile*0.2-unit,
         unit*2, unit, "#ffffff");
    }
  }
}
function mundoDrawPlayer(ctx, sx, sy, tile, unit, now){
  var x = sx(MUNDO.x), y = sy(MUNDO.y);
  mundoPixelShadow(ctx, x, y+tile*0.42, tile*0.66, unit);
  var h = tile * 1.52, w = h * 54/100;
  var frame = MUNDO.moving ? MUNDO.frame : 0;
  var prep = mundoPlayerFrame(MUNDO.dir, frame);
  ctx.imageSmoothingEnabled = false;
  if(prep){
    if(now < MUNDO.invulnUntil && Math.floor(now/120) % 2) ctx.globalAlpha = 0.45;
    ctx.drawImage(prep, Math.round(x-w/2), Math.round(y+tile*0.5-h), Math.round(w), Math.round(h));
    ctx.globalAlpha = 1;
  } else if(mundoSpriteReady("miniFrente")){
    mundoSpriteDraw(ctx, "miniFrente", x, y+tile*0.5, h);
  } else {
    ctx.fillStyle = "#21457c";
    ctx.fillRect(Math.round(x-w*0.32), Math.round(y-tile*0.55), Math.round(w*0.64), Math.round(tile*0.95));
  }
}

