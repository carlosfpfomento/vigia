/* js/minijuegos/heimlich-ritmo.js
   ---- Heimlich por ritmo: 5 golpes + 5 compresiones, al compás ---- */
function renderHeimlichGame(){
  setHead("Heimlich por ritmo", "5 golpes en la espalda y 5 compresiones abdominales, al ritmo.");
  optsEl.className = "opts opts-mini";
  MINI = {kind:"heimlich", score:0, combo:0, maxCombo:0, perfect:0, good:0, miss:0,
          action:0, total:20, air:62, playing:false, beatAt:0, interval:900, judged:true};
  optsEl.innerHTML =
    '<div class="mini">' +
      '<div class="mini-hud"><span>Puntos <b id="heimScore">0</b></span>' +
      '<span>Combo <b id="heimCombo">×0</b></span>' +
      '<span id="heimCount">0/20</span>' +
      '<div class="mini-bar" id="heimBar"><i id="heimBarFill"></i><span>Aire de la víctima</span></div></div>' +
      '<div class="mini-stage heimlich" id="miniStage">' + chokeAnimHTML() +
      '<div class="heim-object" id="heimObject">Objeto atascado: <b>100%</b></div>' +
      '<div class="mini-msg" id="heimMsg">Prepárate…</div></div>' +
      '<div class="mini-controls"><button type="button" class="game-btn big heim-btn" id="heimBtn">' +
      '<span class="ring"></span><span id="heimBtnLabel">¡Golpe en la espalda!</span></button></div>' +
    '</div>';
  var btn = document.getElementById("heimBtn");
  btn.dataset.title = "Golpe / compresión";
  btn.dataset.desc = "Pulsa justo cuando el anillo amarillo se cierre sobre el botón. En PC: Espacio.";
  btn.addEventListener("pointerdown", function(e){ e.preventDefault(); heimPress(); });
  optEls = []; registerOpt(btn); setOpt(0, false);
  var heimStage = document.getElementById("animStage");
  if(heimStage) heimStage.classList.remove("playing");
  heimPaint();
  miniStartCard("Heimlich por ritmo",
    "Se está atragantando y no puede toser. Alterna <b>5 golpes entre los omóplatos</b> y " +
    "<b>5 compresiones abdominales</b>, dos rondas. Pulsa el botón grande (o Espacio) justo " +
    "cuando el anillo amarillo se cierre: si aciertas, el objeto sale y respira.",
    "▶ Empezar", heimStart);
}
function heimPhase(){
  var inRound = MINI.action % 10;
  return inRound < 5
    ? {label:"¡Golpe en la espalda!", n:inRound + 1, of:5, kind:"golpe"}
    : {label:"¡Compresión abdominal!", n:inRound - 4, of:5, kind:"compresion"};
}
function heimPaint(){
  var set = function(id, v){ var el = document.getElementById(id); if(el) el.textContent = v; };
  set("heimScore", MINI.score);
  set("heimCombo", "×" + MINI.combo);
  set("heimCount", Math.min(MINI.total, MINI.action) + "/" + MINI.total);
  var fill = document.getElementById("heimBarFill"), bar = document.getElementById("heimBar");
  if(fill) fill.style.width = Math.max(0, Math.min(100, MINI.air)) + "%";
  if(bar) bar.classList.toggle("low", MINI.air < 32);
  var obj = document.getElementById("heimObject");
  if(obj) obj.innerHTML = "Objeto atascado: <b>" +
    Math.max(0, 100 - Math.round(MINI.action / MINI.total * 100)) + "%</b>";
}
function heimSchedule(){
  if(MINI.action >= MINI.total){ heimFinish(MINI.air > 0); return; }
  var phase = heimPhase();
  MINI.interval = Math.max(620, 920 - MINI.action * 15);
  MINI.beatAt = performance.now() + MINI.interval;
  MINI.judged = false;
  var msg = document.getElementById("heimMsg");
  if(msg) msg.innerHTML = phase.label + " <b>" + phase.n + "/" + phase.of + "</b>" +
    (MINI.action === 10 ? " · ¡segunda ronda!" : "");
  var label = document.getElementById("heimBtnLabel");
  if(label) label.textContent = phase.kind === "golpe" ? "✋ ¡Golpe!" : "♥ ¡Compresión!";
  var btn = document.getElementById("heimBtn");
  if(btn){
    btn.style.setProperty("--beat", (MINI.interval / 1000) + "s");
    btn.classList.remove("beat"); void btn.offsetWidth; btn.classList.add("beat");
  }
  heimPaint();
}
function heimStart(){
  MINI.playing = true;
  playSound("alarm"); buzz(18);
  heimSchedule();
  miniStop();
  miniTimer = setInterval(function(){
    if(!MINI || MINI.kind !== "heimlich" || !MINI.playing) return;
    var now = performance.now();
    if(!MINI.judged && now > MINI.beatAt + 270){
      MINI.judged = true;
      MINI.miss++; MINI.combo = 0; MINI.air -= 11;
      playSound("fail"); buzz(36);
      miniJudge("¡TARDE!", "bad");
      MINI.action++;
      if(MINI.air <= 0){ heimFinish(false); return; }
      heimSchedule();
    }
  }, 40);
}
function heimPress(){
  if(!MINI || MINI.kind !== "heimlich" || !MINI.playing || MINI.judged) return;
  var dt = Math.abs(performance.now() - MINI.beatAt);
  MINI.judged = true;
  var phase = heimPhase();
  if(dt <= 120){
    MINI.perfect++; MINI.combo++; MINI.air += 6;
    MINI.score += 300 + MINI.combo * 15;
    tone(760 + Math.min(MINI.combo, 16) * 24, 760 + Math.min(MINI.combo, 16) * 24, 0.11, "sine", 0.06);
    miniJudge("¡PERFECTO!", "");
  } else if(dt <= 270){
    MINI.good++; MINI.combo++; MINI.air += 3;
    MINI.score += 140 + MINI.combo * 8;
    tone(540, 540, 0.09, "triangle", 0.05);
    miniJudge("BIEN", "good");
  } else {
    MINI.miss++; MINI.combo = 0; MINI.air -= 9;
    playSound("fail"); buzz(36);
    miniJudge(performance.now() < MINI.beatAt ? "¡PRONTO!" : "¡TARDE!", "bad");
  }
  buzz(12);
  MINI.maxCombo = Math.max(MINI.maxCombo, MINI.combo);
  MINI.air = Math.max(0, Math.min(100, MINI.air));
  var stage = document.getElementById("animStage");
  if(stage){
    stage.classList.remove("user-press"); void stage.offsetWidth;
    stage.classList.add("user-press");
    setTimeout(function(){ stage.classList.remove("user-press"); }, 190);
  }
  MINI.action++;
  heimPaint();
  if(MINI.air <= 0){ heimFinish(false); return; }
  if(MINI.action >= MINI.total){ heimFinish(true); return; }
  var nextPhase = heimPhase();
  if(nextPhase.kind !== phase.kind){
    var msg = document.getElementById("heimMsg");
    if(msg) msg.innerHTML = nextPhase.kind === "compresion"
      ? "Ahora: <b>puño sobre el ombligo</b>, hacia dentro y arriba"
      : "Otra ronda: <b>inclínalo hacia delante</b>";
    setTimeout(function(){ if(MINI && MINI.playing) heimSchedule(); }, 850);
  } else {
    heimSchedule();
  }
}
function heimFinish(saved){
  MINI.playing = false;
  miniStop();
  var judged = MINI.perfect + MINI.good + MINI.miss;
  var acc = judged ? Math.round((MINI.perfect * 100 + MINI.good * 60) / judged) : 0;
  if(saved) MINI.score += Math.round(MINI.air) * 6;
  heimPaint();
  var msg = document.getElementById("heimMsg");
  if(msg) msg.innerHTML = saved ? "¡El objeto ha salido! <b>Ya respira</b>" : "No ha salido… <b>llama al 112 y sigue</b>";
  playSound(saved ? "success" : "alarm");
  buzz([20, 40, 20]);
  miniResult(saved ? "¡Ya respira!" : "Sigue intentándolo", saved ? miniGrade(acc) : "D",
    "Puntos: <b>" + MINI.score + "</b> · Precisión: <b>" + acc + "%</b> · Combo máximo: <b>×" + MINI.maxCombo + "</b>" +
    "<br>5 golpes entre los omóplatos y 5 compresiones abdominales, alternando. Si pierde el conocimiento: 112 y RCP.",
    function(){ renderHeimlichGame(); });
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


