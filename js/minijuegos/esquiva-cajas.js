/* js/minijuegos/esquiva-cajas.js
   ---- Esquiva las cajas: reflejos con tu personaje ---- */
var dodgeTimer = null, dodge = null;
function renderDodge(){
  stopAnimTimers();
  optEls = []; optIndex = 0;
  setHead("Esquiva las cajas", "Muévete con ← → o tocando los lados.");
  dodge = {lane:2, lives:3, score:0, left:30, boxes:[], playing:false, spawn:0};
  optsEl.className = "opts opts-juego";
  optsEl.innerHTML =
    '<div class="tut" id="dodgeBox">' +
      '<div class="tut-visual">' +
        '<div style="position:absolute;inset:0;background:linear-gradient(180deg,#2e4059 0 68%,#1a2739 68.2% 100%)">' +
        '<div style="position:absolute;left:0;right:0;top:68%;height:8px;background:#ffd54f"></div>' +
        '<div style="position:absolute;left:4%;top:8%;width:15%">' + svgIcon("box","") + '</div>' +
        '<div style="position:absolute;right:4%;top:8%;width:15%">' + svgIcon("box","") + '</div>' +
        '</div></div>' +
      '<div class="dodge-hud"><span>Puntos <b id="dodgeScore">0</b></span>' +
        '<span>Vidas <b id="dodgeLives">♥♥♥</b></span>' +
        '<span>Tiempo <b id="dodgeTime">30</b>s</span></div>' +
      '<div class="dodge-hero" id="dodgeHero" style="left:50%">' + miniImg("frente") + '</div>' +
      '<button type="button" class="dodge-touch left" id="dodgeLeft" aria-label="Moverse a la izquierda"></button>' +
      '<button type="button" class="dodge-touch right" id="dodgeRight" aria-label="Moverse a la derecha"></button>' +
      '<div class="tut-caption" id="dodgeCaption">' +
        '<div class="tut-kicker">Reflejos · Almacén</div>' +
        '<h2>¡Que no te caiga nada!</h2>' +
        '<p>Esquiva las cajas 30 segundos. Toca los lados o usa ← →. Tienes 3 vidas.</p>' +
        '<div class="tut-actions"><button type="button" class="tut-btn next" id="dodgeStart">▶ Empezar</button></div>' +
      '</div>' +
    '</div>';
  function move(dir){
    if(!dodge) return;
    dodge.lane = Math.max(0, Math.min(4, dodge.lane + dir));
    var hero = document.getElementById("dodgeHero");
    if(hero){
      hero.style.left = (12 + dodge.lane * 19) + "%";
      hero.innerHTML = charSprite(dir < 0 ? "izquierda" : "derecha", dodge.score % 4, true);
    }
    playSound("tap");
  }
  dodge.move = move;
  document.getElementById("dodgeLeft").addEventListener("pointerdown", function(e){ e.preventDefault(); move(-1); });
  document.getElementById("dodgeRight").addEventListener("pointerdown", function(e){ e.preventDefault(); move(1); });
  var startBtn = document.getElementById("dodgeStart");
  startBtn.dataset.title = "Empezar"; startBtn.dataset.desc = "Empieza a esquivar cajas.";
  startBtn.addEventListener("click", dodgeStart);
  registerOpt(startBtn);
  setOpt(0, false);
}
function dodgeStart(){
  var cap = document.getElementById("dodgeCaption");
  if(cap) cap.style.display = "none";
  dodge.playing = true;
  dodge.lives = 3; dodge.score = 0; dodge.left = 30; dodge.boxes = []; dodge.spawn = 0;
  playSound("drill"); buzz(14);
  var box = document.getElementById("dodgeBox");
  var last = performance.now();
  dodgeTimer = setInterval(function(){
    if(!dodge || !dodge.playing) return;
    var now = performance.now(), dt = (now - last) / 1000;
    last = now;
    dodge.left -= dt;
    dodge.spawn -= dt;
    var speed = 34 + (30 - dodge.left) * 1.1;
    if(dodge.spawn <= 0){
      dodge.spawn = Math.max(0.42, 0.85 - (30 - dodge.left) * 0.014);
      var lane = Math.floor(Math.random() * 5);
      var el = document.createElement("div");
      el.className = "dodge-box";
      el.style.left = (12 + lane * 19) + "%";
      el.style.top = "-14%";
      el.innerHTML = svgIcon("box", "");
      box.appendChild(el);
      dodge.boxes.push({lane:lane, y:-14, el:el, hit:false});
    }
    dodge.boxes = dodge.boxes.filter(function(b){
      b.y += speed * dt;
      b.el.style.top = b.y + "%";
      b.el.style.transform = "translateX(-50%) rotate(" + (b.y * 1.6) + "deg)";
      if(!b.hit && b.y > 52 && b.y < 74 && b.lane === dodge.lane){
        b.hit = true;
        dodge.lives--;
        playSound("fail"); buzz(60);
        var hero = document.getElementById("dodgeHero");
        if(hero) hero.innerHTML = charSprite("frente", 0, false);
        if(b.el.parentNode) b.el.parentNode.removeChild(b.el);
        return false;
      }
      if(b.y >= 92){
        dodge.score++;
        playSound("tap");
        if(b.el.parentNode) b.el.parentNode.removeChild(b.el);
        return false;
      }
      return true;
    });
    var set = function(id, v){ var e = document.getElementById(id); if(e) e.textContent = v; };
    set("dodgeScore", dodge.score);
    set("dodgeLives", "♥".repeat(Math.max(0, dodge.lives)) || "—");
    set("dodgeTime", Math.ceil(Math.max(0, dodge.left)));
    if(dodge.lives <= 0 || dodge.left <= 0) dodgeEnd();
  }, 40);
}
function dodgeEnd(){
  dodge.playing = false;
  if(dodgeTimer){ clearInterval(dodgeTimer); dodgeTimer = null; }
  dodge.boxes.forEach(function(b){ if(b.el.parentNode) b.el.parentNode.removeChild(b.el); });
  dodge.boxes = [];
  var cap = document.getElementById("dodgeCaption");
  if(!cap) return;
  cap.style.display = "";
  cap.innerHTML =
    '<div class="tut-kicker">Reflejos · Almacén</div>' +
    '<h2>' + (dodge.lives > 0 ? "¡Almacén superado!" : "¡Te ha caído una caja!") + '</h2>' +
    '<p>Has esquivado ' + dodge.score + ' cajas. ' +
      (dodge.lives > 0 ? "Reflejos de vigía." : "El casco te ha salvado: a intentarlo otra vez.") + '</p>' +
    '<div class="tut-actions">' +
      '<button type="button" class="tut-btn ghost" id="dodgeExit">Salir</button>' +
      '<button type="button" class="tut-btn next" id="dodgeRetry">↻ Otra vez</button></div>';
  playSound(dodge.lives > 0 ? "success" : "alarm");
  buzz([20,40,20]);
  var retry = document.getElementById("dodgeRetry");
  retry.dataset.title = "Otra vez"; retry.dataset.desc = "Repite el juego de esquivar.";
  retry.addEventListener("click", function(){ renderDodge(); dodgeStart(); });
  registerOpt(retry);
  var exit = document.getElementById("dodgeExit");
  exit.dataset.title = "Salir"; exit.dataset.desc = "Vuelve a Minijuegos.";
  exit.addEventListener("click", goBack);
  registerOpt(exit);
  retry.focus({preventScroll:true});
}


/* ============================================================
   MINIJUEGOS NUEVOS (mismo sistema Smash: HUD, nota y controles)
   js/minijuegos/dea-contrarreloj.js
   js/minijuegos/memoria-senales-epi.js
   js/minijuegos/heimlich-ritmo.js
   ============================================================ */
var miniKind = null, MINI = null, miniTimer = null;
function miniStop(){
  if(miniTimer){ clearInterval(miniTimer); miniTimer = null; }
}
function miniGrade(pct){
  if(pct >= 92) return "S";
  if(pct >= 80) return "A";
  if(pct >= 65) return "B";
  if(pct >= 45) return "C";
  return "D";
}
function miniJudge(text, cls){
  var stage = document.getElementById("miniStage");
  if(!stage) return;
  var j = document.createElement("div");
  j.className = "mini-judge show " + (cls || "");
  j.textContent = text;
  stage.appendChild(j);
  setTimeout(function(){ if(j.parentNode) j.parentNode.removeChild(j); }, 580);
}
function miniResult(title, grade, text, retryFn){
  miniStop();
  var stage = document.getElementById("miniStage");
  if(!stage) return;
  var old = stage.querySelector(".game-result,.mini-start");
  if(old) old.parentNode.removeChild(old);
  var res = document.createElement("div");
  res.className = "game-result";
  res.innerHTML = '<div class="card"><div class="grade">' + esc(grade) + '</div>' +
    '<h2>' + esc(title) + '</h2><p>' + text + '</p>' +
    '<div class="row"><button type="button" class="game-btn big" id="miniRetry">↻ Otra vez</button>' +
    '<button type="button" class="game-btn" id="miniExit">Volver</button></div></div>';
  stage.appendChild(res);
  var retry = document.getElementById("miniRetry"), exit = document.getElementById("miniExit");
  retry.dataset.title = "Otra vez"; retry.dataset.desc = "Repite el minijuego.";
  exit.dataset.title = "Volver"; exit.dataset.desc = "Vuelve a la lista de minijuegos.";
  retry.addEventListener("click", retryFn);
  exit.addEventListener("click", goBack);
  optEls = []; registerOpt(retry); registerOpt(exit);
  setOpt(0, false);
  retry.focus({preventScroll:true});
}
function miniStartCard(title, text, btnLabel, onStart){
  var stage = document.getElementById("miniStage");
  if(!stage) return;
  var card = document.createElement("div");
  card.className = "mini-start";
  card.innerHTML = '<div class="card"><h2>' + esc(title) + '</h2><p>' + text + '</p>' +
    '<button type="button" class="game-btn big" id="miniStartBtn">' + esc(btnLabel) + '</button></div>';
  stage.appendChild(card);
  var b = document.getElementById("miniStartBtn");
  b.dataset.title = btnLabel; b.dataset.desc = text.replace(/<[^>]+>/g, "");
  b.addEventListener("click", function(){
    if(card.parentNode) card.parentNode.removeChild(card);
    onStart();
  });
  optEls = []; registerOpt(b); setOpt(0, false);
  b.focus({preventScroll:true});
}
function renderMini(){
  miniStop();
  if(miniKind === "dea") renderDeaGame();
  else if(miniKind === "memoria") renderMemoriaGame();
  else if(miniKind === "heimlich") renderHeimlichGame();
}
function miniKey(k, e){
  if(!MINI) return;
  if(k === " " || k === "Enter"){
    var start = document.getElementById("miniStartBtn") || document.getElementById("miniRetry");
    if(start){ e.preventDefault(); if(!e.repeat) start.click(); return; }
  }
  if(miniKind === "dea"){
    if(k >= "1" && k <= "4"){ e.preventDefault(); deaZonePick(Number(k) - 1); }
    else if(k === " "){ e.preventDefault(); if(!e.repeat) deaMainAction(); }
  } else if(miniKind === "heimlich"){
    if(k === " "){ e.preventDefault(); if(!e.repeat) heimPress(); }
  } else if(miniKind === "memoria"){
    var cols = 4, n = optEls.length;
    if(!n) return;
    var next = null;
    if(k === "ArrowRight" || k === "d" || k === "D") next = Math.min(n - 1, optIndex + 1);
    else if(k === "ArrowLeft" || k === "a" || k === "A") next = Math.max(0, optIndex - 1);
    else if(k === "ArrowDown" || k === "s" || k === "S") next = Math.min(n - 1, optIndex + cols);
    else if(k === "ArrowUp" || k === "w" || k === "W") next = Math.max(0, optIndex - cols);
    else if(k === " " || k === "Enter"){
      e.preventDefault();
      if(!e.repeat && optEls[optIndex]) optEls[optIndex].click();
      return;
    }
    if(next !== null){
      e.preventDefault();
      setOpt(next, true);
      if(optEls[optIndex]) optEls[optIndex].focus({preventScroll:true});
    }
  }
}

