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
   VÍCTIMA QUE REACCIONA A TU RITMO
   ECG, color de la cara y barra de vida en vivo según comprimes:
   al ritmo correcto se salva; rápido, lento o parado, se muere.
   Todo el texto va delante del juego (.vital, z-index alto).
   ============================================================ */
var VITAL = null, vitalTimer = null;
function vitalHTML(){
  return '<svg class="vital-face" viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle id="vitalFaceBg" cx="50" cy="50" r="46" fill="#c9d6de"/>' +
    '<path d="M22 34a34 34 0 0 1 56 0l-6-16H28z" fill="#3a2a4d"/>' +
    '<path d="M28 52q7 6 14 0M58 52q7 6 14 0" stroke="#4a2c20" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
    '<circle id="vitalCheekL" cx="28" cy="66" r="8" fill="#ff9d8a" opacity="0"/>' +
    '<circle id="vitalCheekR" cx="72" cy="66" r="8" fill="#ff9d8a" opacity="0"/>' +
    '<path id="vitalMouth" d="M38 78h24" stroke="#a34a3e" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '</svg>' +
    '<div class="vital-main">' +
      '<div class="vital-state warn" id="vitalState">Prepárate…</div>' +
      '<svg class="vital-ecg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">' +
        '<polyline id="vitalEcg" points="" fill="none" stroke="#7dffbe" stroke-width="3.5" stroke-linejoin="round"/></svg>' +
      '<div class="vital-life" id="vitalLifeBar"><i id="vitalLife"></i></div>' +
    '</div>';
}
function vitalMount(el, bpm, started){
  if(!el) return;
  el.innerHTML = vitalHTML();
  VITAL = {bpm:bpm, beat:60000 / bpm, health:55, started:!!started,
    last:performance.now(), lastPress:0, msg:"", msgClass:"warn", msgAt:0,
    data:[], phase:0, alarmAt:0, presses:0};
  if(vitalTimer) clearInterval(vitalTimer);
  vitalTimer = setInterval(vitalTick, 50);
  vitalPaint();
}
function vitalStartGame(bpm){
  var el = document.getElementById("vitalBox");
  vitalMount(el, bpm, false);
  if(VITAL){ VITAL.msg = "Agáchate para empezar"; VITAL.msgClass = "warn"; vitalPaint(); }
}
function vitalBegin(){
  if(!VITAL) return;
  VITAL.started = true;
  VITAL.lastPress = performance.now();
  VITAL.msg = "¡Comprime al ritmo! " + VITAL.bpm + "/min";
  VITAL.msgClass = "warn";
  VITAL.msgAt = performance.now();
  vitalPaint();
}
function vitalPress(){
  if(!VITAL || !VITAL.started) return;
  var now = performance.now();
  if(VITAL.lastPress){
    var interval = now - VITAL.lastPress;
    var ratio = interval / VITAL.beat;
    if(ratio < 0.72){
      VITAL.health -= 5;
      VITAL.msg = "¡Demasiado rápido! Baja a " + VITAL.bpm + "/min";
      VITAL.msgClass = "bad";
    } else if(ratio > 1.45){
      VITAL.health -= 5;
      VITAL.msg = "¡Demasiado lento! Sube a " + VITAL.bpm + "/min";
      VITAL.msgClass = "bad";
    } else if(ratio >= 0.88 && ratio <= 1.14){
      VITAL.health += 7;
      VITAL.msg = "¡Lo estás salvando!";
      VITAL.msgClass = "good";
    } else {
      VITAL.health += 3;
      VITAL.msg = "Casi… sigue el ritmo " + VITAL.bpm + "/min";
      VITAL.msgClass = "warn";
    }
    VITAL.msgAt = now;
  }
  VITAL.lastPress = now;
  VITAL.presses++;
  VITAL.health = Math.max(0, Math.min(100, VITAL.health));
  vitalPaint();
}
function vitalMiss(){
  if(!VITAL || !VITAL.started) return;
  VITAL.health = Math.max(0, VITAL.health - 6);
  VITAL.msg = "¡Se está muriendo: sigue el ritmo!";
  VITAL.msgClass = "bad";
  VITAL.msgAt = performance.now();
  vitalPaint();
}
function vitalWave(p){
  if(p < 0.08) return p / 0.08 * 0.18;
  if(p < 0.14) return 0.18 - (p - 0.08) / 0.06 * 0.38;
  if(p < 0.2) return -0.2 + (p - 0.14) / 0.06 * 1.2;
  if(p < 0.27) return 1 - (p - 0.2) / 0.07 * 1.35;
  if(p < 0.34) return -0.35 + (p - 0.27) / 0.07 * 0.35;
  if(p < 0.55) return Math.sin((p - 0.34) / 0.21 * Math.PI) * 0.22;
  return 0;
}
function vitalTick(){
  if(!VITAL) return;
  var now = performance.now();
  var dt = Math.min(120, now - VITAL.last);
  VITAL.last = now;
  if(VITAL.started && VITAL.lastPress && now - VITAL.lastPress > VITAL.beat * 1.6){
    VITAL.health = Math.max(0, VITAL.health - dt * 0.0075);
    if(now - VITAL.msgAt > 900){
      VITAL.msg = "¡Se está muriendo: sigue el ritmo!";
      VITAL.msgClass = "bad";
    }
    if(VITAL.health < 36 && now - VITAL.alarmAt > 2800){
      VITAL.alarmAt = now;
      playSound("alarm");
    }
  }
  /* ECG: fuerte y regular si va bien; débil e irregular si va mal */
  var strength = 0.12 + (VITAL.health / 100) * 0.88;
  var rate = VITAL.started ? (0.55 + (VITAL.health / 100) * 0.55) : 0.35;
  var jitter = VITAL.health < 40 ? (Math.random() - 0.5) * 0.35 : 0;
  VITAL.phase += (dt / VITAL.beat) * rate * (1 + jitter);
  if(VITAL.phase >= 1) VITAL.phase -= 1;
  var v = VITAL.health <= 2 ? (Math.random() - 0.5) * 0.03
    : vitalWave(VITAL.phase) * strength;
  VITAL.data.push(v);
  if(VITAL.data.length > 90) VITAL.data.shift();
  vitalPaint();
  /* sincroniza con el minijuego */
  if(view === "rcpgame" && G && G.mode === "ritmo" && G.playing){
    G.health = VITAL.health;
    gamePaintHUD();
    if(VITAL.health <= 0) gameFinish();
  }
}
function lerpColor(a, b, t){
  return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * t); }).join(",") + ")";
}
function vitalPaint(){
  if(!VITAL) return;
  var state = document.getElementById("vitalState");
  if(!state) return;
  var h = VITAL.health;
  var msg = VITAL.msg, cls = VITAL.msgClass;
  if(VITAL.started && performance.now() - VITAL.msgAt > 1600){
    if(h >= 68){ msg = "¡Lo estás salvando!"; cls = "good"; }
    else if(h >= 40){ msg = "Sigue el ritmo: " + VITAL.bpm + "/min"; cls = "warn"; }
    else { msg = "¡Se está muriendo: sigue el ritmo!"; cls = "bad"; }
  }
  state.textContent = msg || "Prepárate…";
  state.className = "vital-state " + cls;
  var ecg = document.getElementById("vitalEcg");
  if(ecg){
    var pts = VITAL.data.map(function(v, i){
      return (i / 89 * 300).toFixed(1) + "," + (22 - v * 17).toFixed(1);
    }).join(" ");
    ecg.setAttribute("points", pts);
    ecg.setAttribute("stroke", h >= 55 ? "#7dffbe" : h >= 32 ? "#ffd54f" : "#ff8a7a");
  }
  var life = document.getElementById("vitalLife");
  if(life) life.style.width = h + "%";
  var bar = document.getElementById("vitalLifeBar");
  if(bar) bar.classList.toggle("low", h < 36);
  var face = document.getElementById("vitalFaceBg");
  if(face) face.setAttribute("fill", lerpColor([158,182,201], [246,199,155], h / 100));
  var cheek = Math.max(0, (h - 35) / 65) * 0.85;
  ["vitalCheekL","vitalCheekR"].forEach(function(id){
    var c = document.getElementById(id);
    if(c) c.setAttribute("opacity", cheek.toFixed(2));
  });
  var mouth = document.getElementById("vitalMouth");
  if(mouth){
    mouth.setAttribute("d", h >= 62 ? "M36 74q14 12 28 0" : h >= 36 ? "M38 79h24" : "M38 84q12-9 24 0");
  }
  var stage = document.getElementById("gameStage") || document.querySelector(".tut");
  if(stage && VITAL.started){
    stage.classList.toggle("danger", h < 36);
    stage.classList.toggle("saved", h >= 72);
  }
}
