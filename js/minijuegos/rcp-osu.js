/* js/minijuegos/rcp-osu.js
   ---- Minijuego RCP: círculos de ritmo ---- */
var gamePhase = "modes", gameTimer = null;
var G = null;
function gameReset(mode){
  G = {mode:mode, score:0, combo:0, maxCombo:0, perfect:0, good:0, miss:0, health:70,
       total: mode === "ritmo" ? 32 : 28, done:0, crouched:false, playing:false, circles:[], next:1};
}
function gameAccuracy(){
  var n = G.perfect + G.good + G.miss;
  if(!n) return 100;
  return Math.round((G.perfect * 100 + G.good * 60) / n);
}
function gameMult(){ return 1 + Math.min(3, Math.floor(G.combo / 8)); }
function gameHUD(){
  return '<div class="game-hud">' +
    '<span>Puntos <b id="gScore">0</b></span>' +
    '<span>Combo <b id="gCombo">×0</b></span>' +
    '<span>Precisión <b id="gAcc">100%</b></span>' +
    '<span id="gCount">0/' + G.total + '</span>' +
    '<span>' + esc(currentPerson.t) + ' <b>' + ANIM_CFG[currentPerson.id].bpm + '/min</b></span>' +
    '<div class="healthbar" id="gHealthBar"><i id="gHealth"></i><span>Energía</span></div></div>';
}
function gamePaintHUD(){
  var set = function(id, v){ var el = document.getElementById(id); if(el) el.textContent = v; };
  set("gScore", G.score);
  set("gCombo", "×" + G.combo + " (×" + gameMult() + ")");
  var comboEl = document.getElementById("gCombo");
  if(comboEl) comboEl.classList.toggle("fire", G.combo >= 10);
  set("gAcc", gameAccuracy() + "%");
  set("gCount", G.done + "/" + G.total);
  var h = document.getElementById("gHealth"), bar = document.getElementById("gHealthBar");
  if(h) h.style.width = Math.max(0, Math.min(100, G.health)) + "%";
  if(bar) bar.classList.toggle("low", G.health < 32);
}
function gameJudge(kind, x, y){
  var stage = document.getElementById("gameStage");
  var vitalOwns = G.mode === "ritmo" && typeof VITAL !== "undefined" && VITAL;
  if(kind === "perfect"){ G.perfect++; G.combo++; if(!vitalOwns) G.health += 4; G.score += 300 * gameMult();
    if(settings.sound) tone(700 + Math.min(G.combo, 24) * 22, 700 + Math.min(G.combo, 24) * 22, 0.12, "sine", 0.07); }
  else if(kind === "good"){ G.good++; G.combo++; if(!vitalOwns) G.health += 2; G.score += 100 * gameMult();
    if(settings.sound) tone(520 + Math.min(G.combo, 24) * 14, 520 + Math.min(G.combo, 24) * 14, 0.09, "triangle", 0.05); }
  else { G.miss++; G.combo = 0; if(!vitalOwns) G.health -= 9; playSound("fail"); buzz(30); }
  if(vitalOwns) G.health = VITAL.health;
  G.maxCombo = Math.max(G.maxCombo, G.combo);
  G.health = Math.max(0, Math.min(100, G.health));
  G.done++;
  if(stage){
    var j = document.createElement("div");
    j.className = "game-judge show" + (kind === "perfect" ? "" : kind === "good" ? " good" : " bad");
    j.textContent = kind === "perfect" ? "¡PERFECTO!" : kind === "good" ? "BIEN" : "FALLO";
    if(x != null){ j.style.left = x + "%"; j.style.top = y + "%"; }
    stage.appendChild(j);
    setTimeout(function(){ if(j.parentNode) j.parentNode.removeChild(j); }, 580);
    if(kind !== "miss" && x != null){
      var burst = document.createElement("div");
      burst.className = "osu-burst" + (kind === "perfect" ? " perfect" : "");
      burst.style.left = x + "%"; burst.style.top = (y + 9) + "%";
      stage.appendChild(burst);
      setTimeout(function(){ if(burst.parentNode) burst.parentNode.removeChild(burst); }, 480);
      for(var pi = 0; pi < 8; pi++){
        var pt = document.createElement("div");
        pt.className = "osu-particle";
        var ang = pi / 8 * Math.PI * 2, dist = 46 + Math.random() * 40;
        pt.style.left = x + "%"; pt.style.top = (y + 9) + "%";
        pt.style.setProperty("--dx", Math.cos(ang) * dist + "px");
        pt.style.setProperty("--dy", Math.sin(ang) * dist + "px");
        pt.style.background = kind === "perfect" ? "#ffd54f" : "#7dffbe";
        stage.appendChild(pt);
        (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 520); })(pt);
      }
    }
  }
  gamePaintHUD();
  if(G.health <= 0 || G.done >= G.total) gameFinish();
}
function gameGrade(){
  var acc = gameAccuracy();
  if(G.health <= 0) return "D";
  if(acc >= 95 && G.miss === 0) return "S";
  if(acc >= 88) return "A";
  if(acc >= 75) return "B";
  if(acc >= 60) return "C";
  return "D";
}
function gameFinish(){
  if(!G.playing && gamePhase === "result") return;
  G.playing = false; gamePhase = "result";
  stopAnimTimers();
  playSound(gameGrade() === "D" ? "alarm" : "success");
  buzz([20, 50, 20]);
  var stage = document.getElementById("gameStage");
  if(!stage) return;
  var res = document.createElement("div");
  res.className = "game-result";
  res.innerHTML = '<div class="card"><div class="grade">' + gameGrade() + '</div>' +
    '<h2>' + (G.mode === "ritmo" ? "Ritmo RCP" : "Reflejos") + ' · ' + G.score + ' puntos</h2>' +
    '<p>' + (G.mode === "ritmo" ? (G.health > 55 ? "¡La has salvado! " : G.health > 0 ? "Ha aguantado gracias a ti. " : "Se ha muerto: el ritmo lo es todo. ") : "") +
    'Precisión ' + gameAccuracy() + '% · Perfectos ' + G.perfect + ' · Bien ' + G.good +
    ' · Fallos ' + G.miss + '<br>Combo máximo ×' + G.maxCombo + '</p>' +
    '<div class="row"><button type="button" class="game-btn big" id="gameRetry">↻ Reintentar</button>' +
    '<button type="button" class="game-btn" id="gameModes">Modos</button></div></div>';
  stage.appendChild(res);
  var retry = document.getElementById("gameRetry"), modes = document.getElementById("gameModes");
  retry.dataset.title = "Reintentar"; retry.dataset.desc = "Otra partida del mismo modo.";
  modes.dataset.title = "Modos"; modes.dataset.desc = "Vuelve a elegir Ritmo RCP o Reflejos.";
  retry.addEventListener("click", function(){ gameStart(G.mode); });
  modes.addEventListener("click", function(){ gamePhase = "modes"; renderRcpGame(); });
  registerOpt(retry); registerOpt(modes);
  retry.focus({preventScroll:true});
}
function renderRcpGame(){
  setHead("Minijuego RCP", "Círculos de ritmo: acierta justo cuando el anillo amarillo llega al círculo.");
  optsEl.className = "opts opts-game";
  if(gamePhase === "person"){
    optsEl.innerHTML = "";
    var grid = document.createElement("div");
    grid.className = "subgrid count-5";
    PEOPLE.forEach(function(person, i){
      var cfg = ANIM_CFG[person.id];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt subpanel person-panel";
      b.dataset.title = person.t + " · " + cfg.bpm + "/min";
      b.dataset.desc = cfg.technique + ", profundidad " + cfg.label.split("·")[1].trim() + ", ritmo " + cfg.bpm + " por minuto.";
      b.style.setProperty("--p1", screenMode.c1);
      b.style.setProperty("--p2", screenMode.c2);
      b.innerHTML = '<span class="sp-inner">' +
        '<span class="sp-tag">' + cfg.bpm + '/min · ' + esc(cfg.label) + '</span>' +
        '<span class="person-fig">' + personSVG(person.id) + '</span>' +
        '<span class="sp-text"><b>' + esc(person.t) + '</b><small>' + esc(person.s) + '</small></span></span>';
      b.addEventListener("click", function(){
        currentPerson = person; gamePhase = "modes";
        playSound("monitor"); buzz(14); renderRcpGame();
      });
      stagger(b, i);
      grid.appendChild(registerOpt(b));
    });
    optsEl.appendChild(grid);
    setOpt(3, false);
    return;
  }
  if(gamePhase === "modes" || !G){
    optsEl.innerHTML = '<div class="game-modes" id="gameModes"></div>';
    var wrap = document.getElementById("gameModes");
    var modes = [
      {t:"Ritmo RCP", s:"Normal · " + currentPerson.t + " a " + ANIM_CFG[currentPerson.id].bpm + "/min. Shift para agacharte, Espacio al cerrar el anillo.", icon:"heart", mode:"ritmo"},
      {t:"Reflejos", s:"Difícil · Círculos numerados por toda la pantalla. Clica al cerrarse el anillo.", icon:"bolt", mode:"reflejos"}
    ];
    modes.forEach(function(m, i){
      wrap.appendChild(subPanel(m, i, i === 0 ? "Normal" : "Difícil", null, function(){ gameStart(m.mode); }, i === 0));
    });
    setOpt(0, false);
    return;
  }
  gameStart(G.mode, true);
}
function gameStart(mode, keepPhase){
  gameReset(mode);
  gamePhase = mode;
  stopAnimTimers();
  optsEl.className = "opts opts-game";
  var controls = mode === "ritmo"
    ? '<button type="button" class="game-btn" id="gameCrouch">⬇ Agachar (Shift)</button>' +
      '<button type="button" class="game-btn big" id="gamePress">Comprimir (Espacio)</button>'
    : '<button type="button" class="game-btn" id="gameRestart">↻ Reiniciar</button>';
  optsEl.innerHTML = gameHUD() +
    '<div class="game-stage ' + mode + (mode === "ritmo" ? " standing" : "") + '" id="gameStage">' +
      (mode === "ritmo"
        ? '<svg class="scene" viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Torso con las manos listas para comprimir el pecho">' +
          torsoScene(currentPerson.id, true) + '<g class="game-hands">' + handsScene(currentPerson.id) + '</g></svg>'
        : '') +
      (mode === "ritmo" ? '<div class="vital" id="vitalBox"></div>' : '') +
      '<div class="game-msg" id="gameMsg">' + (mode === "ritmo"
        ? "Primero agáchate: Shift o AGACHAR · " + ANIM_CFG[currentPerson.id].technique + " a " + ANIM_CFG[currentPerson.id].bpm + "/min"
        : "Sigue el patrón: clica al cerrarse el anillo y desliza en los ★") + '</div>' +
    '</div>' +
    '<div class="game-controls">' + controls + '</div>';
  gamePaintHUD();
  var stageEl = document.getElementById("gameStage");
  if(stageEl){
    stageEl.style.setProperty("--beat", (60 / ANIM_CFG[currentPerson.id].bpm) + "s");
    var pulse = document.createElement("div");
    pulse.className = "beat-pulse";
    stageEl.appendChild(pulse);
    var lastTrail = 0;
    stageEl.addEventListener("pointermove", function(e){
      var now = performance.now();
      if(now - lastTrail < 34) return;
      lastTrail = now;
      var r = stageEl.getBoundingClientRect();
      var dot = document.createElement("div");
      dot.className = "cursor-trail";
      dot.style.left = ((e.clientX - r.left) / r.width * 100) + "%";
      dot.style.top = ((e.clientY - r.top) / r.height * 100) + "%";
      stageEl.appendChild(dot);
      setTimeout(function(){ if(dot.parentNode) dot.parentNode.removeChild(dot); }, 420);
    });
  }
  if(mode === "ritmo") vitalStartGame(ANIM_CFG[currentPerson.id].bpm);
  if(mode === "ritmo"){
    var crouchBtn = document.getElementById("gameCrouch");
    var pressBtn = document.getElementById("gamePress");
    crouchBtn.dataset.title = "Agachar"; crouchBtn.dataset.desc = "Te agachas sobre el pecho para empezar las compresiones. En PC: Shift.";
    pressBtn.dataset.title = "Comprimir"; pressBtn.dataset.desc = "Comprime cuando el anillo amarillo llegue al círculo. En PC: Espacio.";
    crouchBtn.addEventListener("click", gameCrouch);
    pressBtn.addEventListener("pointerdown", function(e){ e.preventDefault(); gamePress(); });
    pressBtn.addEventListener("pointerup", gameRelease);
    pressBtn.addEventListener("pointerleave", gameRelease);
    registerOpt(crouchBtn); registerOpt(pressBtn);
    setOpt(0, false);
  } else {
    var restart = document.getElementById("gameRestart");
    restart.dataset.title = "Reiniciar"; restart.dataset.desc = "Empieza otra vez el modo Reflejos.";
    restart.addEventListener("click", function(){ gameStart("reflejos"); });
    registerOpt(restart);
    setOpt(0, false);
    G.playing = true;
    reflexStart();
    setTimeout(function(){
      var m = document.getElementById("gameMsg");
      if(m && G && G.mode === "reflejos") m.style.display = "none";
    }, 2600);
  }
}
function gameCrouch(){
  if(!G || G.mode !== "ritmo" || G.crouched || gamePhase === "result") return;
  G.crouched = true; G.playing = true;
  vitalBegin();
  var stage = document.getElementById("gameStage");
  if(stage) stage.classList.remove("standing");
  var msg = document.getElementById("gameMsg");
  if(msg) msg.textContent = "¡Eso es! Sigue los círculos: rachas, cruces y mantén en los dorados";
  var btn = document.getElementById("gameCrouch");
  if(btn){ btn.classList.add("on"); btn.textContent = "✓ Agachado"; }
  playSound("helmet"); buzz(14);
  /* Patrones osu! alrededor del punto de compresión, al ritmo de la persona:
     racha en el centro, cruz, diagonal, círculo y zigzag; cada 8º es de
     MANTENER (dorado). El anillo llega cada vez más rápido. */
  var beat = 60000 / ANIM_CFG[currentPerson.id].bpm, start = performance.now() + 1000;
  var chunks = [
    [[0,0],[0,0],[0,0],[0,0]],
    [[0,-10],[11,0],[0,10],[-11,0]],
    [[-12,-8],[-4,-3],[4,3],[12,8]],
    [[0,-11],[11,-4],[7,9],[-7,9],[-11,-4]],
    [[-13,6],[-5,-7],[4,6],[13,-7]],
    [[12,-8],[4,-3],[-4,3],[-12,8]],
    [[0,0],[13,-6],[0,0],[-13,-6]]
  ];
  var offsets = [];
  for(var c = 0; offsets.length < G.total; c++){
    chunks[c % chunks.length].forEach(function(o){ offsets.push(o); });
  }
  G.circles = [];
  for(var i = 0; i < G.total; i++){
    var approach = beat * (2.1 - 0.75 * i / G.total);
    var hold = (i % 8 === 7);
    G.circles.push({
      n:i + 1, x:50 + offsets[i][0], y:60 + offsets[i][1],
      spawn:start + i * beat - approach, hit:start + i * beat,
      approach:approach, hold:hold, dur:beat, el:null, judged:false, holding:false
    });
  }
  gameTimer = setInterval(function(){
    var now = performance.now();
    G.circles.forEach(function(c){
      if(c.judged) return;
      if(!c.el && now >= c.spawn){
        var el = document.createElement("div");
        el.className = "osu-circle" + (c.hold ? " hold" : "");
        el.style.left = c.x + "%"; el.style.top = c.y + "%";
        el.style.setProperty("--approach", (c.approach / 1000) + "s");
        el.innerHTML = '<span class="approach"></span>' + c.n +
          (c.hold ? '<small>MANTÉN</small>' : '');
        var st = document.getElementById("gameStage");
        if(st) st.appendChild(el);
        c.el = el;
        if(settings.sound) tone(784, 784, 0.05, "sine", 0.025);
      }
      if(c.holding && now >= c.hit + c.dur){
        c.judged = true; c.holding = false; G.holding = null;
        if(c.el){ c.el.classList.add("hit"); (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 300); })(c.el); }
        gameJudge(c.startDt <= 120 ? "perfect" : "good", c.x, c.y - 9);
        return;
      }
      if(c.el && !c.holding && now > c.hit + 210){
        c.judged = true;
        c.el.classList.add("miss");
        (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 260); })(c.el);
        vitalMiss();
        gameJudge("miss", c.x, c.y - 9);
      }
    });
  }, 30);
}
function gamePress(){
  if(!G || G.mode !== "ritmo" || gamePhase === "result") return;
  if(!G.crouched){ gameCrouch(); return; }
  if(G.holding) return;
  vitalPress();
  var stage = document.getElementById("gameStage");
  if(stage){
    stage.classList.add("pressing");
    setTimeout(function(){ stage.classList.remove("pressing"); }, 190);
  }
  buzz(12);
  var now = performance.now(), best = null, bestDt = 1e9;
  G.circles.forEach(function(c){
    if(c.judged || !c.el) return;
    var dt = Math.abs(now - c.hit);
    if(dt < bestDt){ bestDt = dt; best = c; }
  });
  if(!best || bestDt > 210){
    if(best && bestDt <= 430 && !best.hold){
      best.judged = true;
      if(best.el){ best.el.classList.add("miss"); (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 260); })(best.el); }
      gameJudge("miss", best.x, best.y - 9);
    }
    return;
  }
  if(best.hold){
    best.holding = true; best.startDt = bestDt; best.holdStart = now;
    G.holding = best;
    if(best.el) best.el.classList.add("holding");
    var msg = document.getElementById("gameMsg");
    if(msg) msg.textContent = "¡Mantén pulsado… sigue el ritmo!";
    playSound("monitor");
    return;
  }
  best.judged = true;
  if(best.el){
    best.el.classList.add("hit");
    (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 300); })(best.el);
  }
  gameJudge(bestDt <= 90 ? "perfect" : "good", best.x, best.y - 9);
}
function gameRelease(){
  if(!G || !G.holding) return;
  var c = G.holding;
  G.holding = null;
  if(c.judged) return;
  c.judged = true; c.holding = false;
  var held = performance.now() - c.holdStart;
  if(c.el){
    c.el.classList.add(held > c.dur * 0.45 ? "hit" : "miss");
    (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 300); })(c.el);
  }
  if(held <= c.dur * 0.45) vitalMiss();
  gameJudge(held > c.dur * 0.8 ? "perfect" : held > c.dur * 0.45 ? "good" : "miss", c.x, c.y - 9);
}
var REFLEX_TARGETS = [
  {t:"Comprime", icon:"heart", c1:"#ff7a6e", c2:"#c40024"},
  {t:"Parche DEA", icon:"dea", c1:"#ffb74d", c2:"#e65100"},
  {t:"Llama 112", icon:"cross", c1:"#64b5f6", c2:"#0d47a1"},
  {t:"¡Apártate!", icon:"sign", c1:"#ffd54f", c2:"#e65100"},
  {t:"Ventila", icon:"choke", c1:"#4db6ac", c2:"#00695c"}
];
/* Reflejos osu! de verdad: patrones programados al ritmo (rachas en diagonal,
   saltos a las esquinas, triángulos, cruces y sliders de mantener siguiendo
   el camino), anillos de aproximación y dificultad que sube. */
function reflexChart(){
  var beat = 60000 / ANIM_CFG[currentPerson.id].bpm;
  var start = performance.now() + 1100;
  var seq = [];
  function add(x, y, beats, type, x2, y2){
    seq.push({x:x, y:y, beats:beats, type:type || "tap", x2:x2, y2:y2});
  }
  var round = 0;
  while(seq.length < G.total){
    var fast = round >= 2 ? 0.5 : 1; /* las rachas se aceleran */
    var flip = round % 2 ? -1 : 1;
    /* racha diagonal */
    for(var i = 0; i < 4; i++) add(50 + flip * (-24 + i * 16), 30 + i * 11, i === 0 ? 1.5 : fast);
    /* saltos a esquinas */
    add(16, 28, 1); add(84, 28, 1); add(16, 68, 1); add(84, 68, 1);
    /* slider: mantén y sigue el camino */
    add(flip > 0 ? 18 : 82, 38, 1.5, "slider", flip > 0 ? 82 : 18, 62);
    /* triángulo + centro */
    add(50, 24, 1.5); add(22, 66, fast); add(78, 66, fast); add(50, 48, fast);
    /* cruz */
    add(50, 26, 1); add(80, 48, fast); add(50, 70, fast); add(20, 48, fast);
    round++;
  }
  seq = seq.slice(0, G.total);
  var t = start;
  return seq.map(function(s, i){
    t += s.beats * beat;
    var approach = (1750 - 750 * i / G.total) * 110 / ANIM_CFG[currentPerson.id].bpm;
    return {
      n:i + 1, x:s.x, y:s.y, x2:s.x2, y2:s.y2, type:s.type,
      hit:t, spawn:t - approach, approach:approach,
      dur: s.type === "slider" ? beat * 2 : 0,
      el:null, ball:null, judged:false, started:false, cover:0, ticks:0,
      def:REFLEX_TARGETS[i % REFLEX_TARGETS.length]
    };
  });
}
function reflexStart(){
  G.notes = reflexChart();
  G.pointer = {x:50, y:50, down:false};
  var stage = document.getElementById("gameStage");
  if(!stage) return;
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "osu-lines");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  var pts = G.notes.map(function(n){ return n.x + "," + n.y; }).join(" ");
  svg.innerHTML = '<polyline points="' + pts + '" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="0.7" stroke-dasharray="2 2"/>';
  stage.appendChild(svg);
  function stagePos(e){
    var r = stage.getBoundingClientRect();
    return {x:(e.clientX - r.left) / r.width * 100, y:(e.clientY - r.top) / r.height * 100};
  }
  stage.addEventListener("pointerdown", function(e){
    var p = stagePos(e);
    G.pointer = {x:p.x, y:p.y, down:true};
    reflexTap(p.x, p.y);
  });
  stage.addEventListener("pointermove", function(e){
    var p = stagePos(e);
    G.pointer.x = p.x; G.pointer.y = p.y;
  });
  stage.addEventListener("pointerup", function(){ G.pointer.down = false; });
  stage.addEventListener("pointerleave", function(){ G.pointer.down = false; });
  gameTimer = setInterval(reflexTick, 30);
}
function reflexTap(px, py){
  if(!G || !G.playing) return;
  var now = performance.now(), best = null, bestDist = 1e9;
  var stage = document.getElementById("gameStage");
  var rect = stage ? stage.getBoundingClientRect() : {width:800, height:500};
  G.notes.forEach(function(n){
    if(n.judged || !n.el || n.started) return;
    var dx = (n.x - px) / 100 * rect.width, dy = (n.y - py) / 100 * rect.height;
    var d = Math.sqrt(dx * dx + dy * dy);
    if(d < bestDist){ bestDist = d; best = n; }
  });
  if(!best || bestDist > 95) return;
  var dt = Math.abs(now - best.hit);
  if(dt > 340) return; /* demasiado pronto: aún no */
  if(best.type === "slider"){
    best.started = true;
    if(best.el) best.el.classList.add("sliding");
    playSound("monitor"); buzz(10);
    return;
  }
  best.judged = true;
  if(best.el){
    best.el.classList.add(dt <= 320 ? "hit" : "miss");
    (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 280); })(best.el);
  }
  gameJudge(dt <= 140 ? "perfect" : "good", best.x, best.y - 10);
}
function reflexTick(){
  if(!G || !G.notes) return;
  var now = performance.now();
  var stage = document.getElementById("gameStage");
  if(!stage) return;
  G.notes.forEach(function(n){
    if(n.judged) return;
    if(!n.el && now >= n.spawn){
      if(n.type === "slider"){
        var wrap = document.createElement("div");
        wrap.className = "osu-slider";
        var dx = n.x2 - n.x, dy = n.y2 - n.y;
        var len = Math.sqrt(dx * dx + dy * dy);
        var ang = Math.atan2(dy, dx) * 180 / Math.PI;
        wrap.innerHTML =
          '<div class="slider-track" style="left:' + n.x + '%;top:' + n.y + '%;width:' + len +
            '%;transform:rotate(' + ang + 'deg)"></div>' +
          '<div class="slider-end" style="left:' + n.x2 + '%;top:' + n.y2 + '%">★</div>' +
          '<div class="osu-circle slider-head" style="left:' + n.x + '%;top:' + n.y +
            '%;--approach:' + (n.approach / 1000) + 's"><span class="approach"></span>' + n.n +
            '<small>DESLIZA</small></div>' +
          '<div class="slider-ball" style="left:' + n.x + '%;top:' + n.y + '%"></div>';
        stage.appendChild(wrap);
        n.el = wrap;
        n.ball = wrap.querySelector(".slider-ball");
      } else {
        var el = document.createElement("div");
        el.className = "osu-circle reflex";
        el.style.left = n.x + "%"; el.style.top = n.y + "%";
        el.style.setProperty("--approach", (n.approach / 1000) + "s");
        el.style.background = "radial-gradient(circle at 35% 30%," + n.def.c1 + "," + n.def.c2 + " 72%)";
        el.innerHTML = '<span class="approach"></span>' + n.n + '<small>' + esc(n.def.t) + '</small>';
        stage.appendChild(el);
        n.el = el;
      }
      if(settings.sound) tone(660 + (n.n % 8) * 40, 660 + (n.n % 8) * 40, 0.05, "sine", 0.02);
    }
    if(n.type === "slider" && n.el){
      var p = (now - n.hit) / n.dur;
      if(p >= 0 && p <= 1 && n.ball){
        var bx = n.x + (n.x2 - n.x) * p, by = n.y + (n.y2 - n.y) * p;
        n.ball.style.left = bx + "%";
        n.ball.style.top = by + "%";
        if(n.started){
          n.ticks++;
          var rect = stage.getBoundingClientRect();
          var ddx = (bx - G.pointer.x) / 100 * rect.width;
          var ddy = (by - G.pointer.y) / 100 * rect.height;
          if(G.pointer.down && Math.sqrt(ddx * ddx + ddy * ddy) < 95){
            n.cover++;
            n.ball.classList.add("on");
          } else n.ball.classList.remove("on");
        }
      }
      if(now > n.hit + n.dur + 120){
        n.judged = true;
        var ratio = n.ticks ? n.cover / n.ticks : 0;
        var kind = !n.started ? "miss" : ratio > 0.72 ? "perfect" : ratio > 0.42 ? "good" : "miss";
        (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 200); })(n.el);
        gameJudge(kind, n.x2, n.y2 - 10);
      }
      return;
    }
    if(n.el && now > n.hit + 340){
      n.judged = true;
      n.el.classList.add("miss");
      (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 260); })(n.el);
      gameJudge("miss", n.x, n.y - 10);
    }
  });
}
