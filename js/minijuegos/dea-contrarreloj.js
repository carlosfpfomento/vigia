/* js/minijuegos/dea-contrarreloj.js
   ---- DEA contrarreloj: 3 víctimas, secuencia completa contra el reloj ---- */
var DEA_ZONES = [
  {id:"clavicula", label:"Clavícula derecha", x:250, y:174, rot:-12},
  {id:"costado", label:"Costado izquierdo", x:404, y:280, rot:14},
  {id:"centro", label:"Centro del pecho", x:320, y:232, rot:0},
  {id:"hombro", label:"Hombro izquierdo", x:436, y:164, rot:10}
];
function deaSceneSVG(){
  var zones = DEA_ZONES.map(function(z, i){
    return '<g class="dea-zone" data-zone="' + i + '" role="button" tabindex="-1" aria-label="Zona ' +
      "ABCD"[i] + ": " + esc(z.label) + '">' +
      '<circle cx="' + z.x + '" cy="' + z.y + '" r="44" fill="rgba(255,213,79,.18)" ' +
      'stroke="#ffd54f" stroke-width="4" stroke-dasharray="9 7"/>' +
      '<circle cx="' + z.x + '" cy="' + z.y + '" r="19" fill="#ffd54f"/>' +
      '<text x="' + z.x + '" y="' + (z.y + 8) + '" text-anchor="middle" font-family="Archivo,sans-serif" ' +
      'font-weight="900" font-size="24" fill="#3a2a00">' + "ABCD"[i] + '</text></g>';
  }).join("");
  return '<svg class="scene" viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" ' +
    'aria-label="Muñeco de prácticas con el DEA al lado y cuatro zonas marcadas para los parches">' +
    '<image href="assets/imagen-b254b1b7bf.webp" x="0" y="-20" width="640" height="480" preserveAspectRatio="xMidYMid slice"/>' +
    '<path d="M150 356C185 292 212 232 240 188M158 372c96-10 178-38 236-82" fill="none" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/>' +
    '<g class="dea-padslot" id="deaPad1" opacity="0">' + padSVG(250, 174, -12, "") + '</g>' +
    '<g class="dea-padslot" id="deaPad2" opacity="0">' + padSVG(404, 280, 14, "") + '</g>' +
    '<g id="deaDevice"><path d="M58 300a52 34 0 0 1 104 0" fill="none" stroke="#263238" stroke-width="14"/>' +
    '<rect x="28" y="296" width="164" height="124" rx="20" fill="#ff7043" stroke="#bf360c" stroke-width="5"/>' +
    '<rect x="28" y="296" width="164" height="34" rx="17" fill="#e64a19"/>' +
    '<rect x="46" y="342" width="86" height="58" rx="9" fill="#102027"/>' +
    '<path id="deaScreenLine" d="M52 372h74" fill="none" stroke="#546e7a" stroke-width="4"/>' +
    '<circle id="deaPowerLight" cx="158" cy="356" r="15" fill="#546e7a" stroke="#fff" stroke-width="4"/>' +
    '<path d="M158 347v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M66 314l-12 18h11l-6 14 20-22H68z" fill="#fff"/></g>' +
    '<g id="deaZones">' + zones + '</g>' +
    '<path id="deaFlash" opacity="0" d="M336 150l20 52 56-12-38 44 46 32-58 6 12 56-40-44-40 44 12-56-58-6 46-32-38-44 56 12z" fill="#fff59d" stroke="#ffb300" stroke-width="4" stroke-linejoin="round"/>' +
    '</svg>';
}
function renderDeaGame(){
  setHead("DEA contrarreloj", "Enciende, pega los parches, apártate y descarga. 3 víctimas.");
  optsEl.className = "opts opts-mini";
  MINI = {kind:"dea", score:0, errors:0, victim:1, step:"espera", presses:0,
          left:90, playing:false, deadline:0, maxScore:3 * 1600};
  optsEl.innerHTML =
    '<div class="mini">' +
      '<div class="mini-hud"><span>Puntos <b id="deaScore">0</b></span>' +
      '<span>Víctima <b id="deaVictim">1/3</b></span>' +
      '<span class="mini-time" id="deaTimeChip">Tiempo <b id="deaTime">90</b>s</span>' +
      '<div class="mini-bar" id="deaBar"><i id="deaBarFill"></i><span>Energía de la víctima</span></div></div>' +
      '<div class="mini-stage" id="miniStage">' + deaSceneSVG() +
      '<div class="mini-msg" id="deaMsg">Prepárate…</div></div>' +
      '<div class="mini-controls" id="deaControls"></div>' +
    '</div>';
  deaPaint();
  miniStartCard("DEA contrarreloj",
    "3 víctimas seguidas y 90 segundos. En cada una: <b>encender</b>, parche en la <b>clavícula derecha</b>, " +
    "parche en el <b>costado izquierdo</b>, <b>apartarse</b>, <b>descarga</b> y 6 compresiones. " +
    "En PC: 1-4 para las zonas y Espacio para la acción.",
    "▶ Empezar", deaStart);
}
function deaPaint(){
  var set = function(id, v){ var el = document.getElementById(id); if(el) el.textContent = v; };
  set("deaScore", MINI.score);
  set("deaVictim", Math.min(3, MINI.victim) + "/3");
  set("deaTime", Math.max(0, Math.ceil(MINI.left)));
  var chip = document.getElementById("deaTimeChip");
  if(chip) chip.classList.toggle("low", MINI.playing && MINI.left <= 15);
  var fill = document.getElementById("deaBarFill"), bar = document.getElementById("deaBar");
  var energy = Math.max(0, Math.min(100, MINI.left / 90 * 100));
  if(fill) fill.style.width = energy + "%";
  if(bar) bar.classList.toggle("low", energy < 22);
}
function deaMsg(html, cls){
  var m = document.getElementById("deaMsg");
  if(m){ m.innerHTML = html; m.className = "mini-msg" + (cls ? " " + cls : ""); }
}
function deaControls(html){
  var c = document.getElementById("deaControls");
  if(c) c.innerHTML = html;
  optEls = [];
  if(!c) return;
  c.querySelectorAll("button").forEach(function(b){
    b.dataset.title = b.textContent.trim();
    b.dataset.desc = "Acción del DEA. En PC también vale Espacio o 1-4 según el paso.";
    registerOpt(b);
  });
  if(optEls[0]) setOpt(0, false);
}
function deaMainBtn(label, cls){
  return '<button type="button" class="game-btn big ' + (cls || "") + '" id="deaMain">' + label + '</button>';
}
function deaWireMain(){
  var b = document.getElementById("deaMain");
  if(b) b.addEventListener("click", deaMainAction);
}
function deaStart(){
  MINI.playing = true;
  MINI.left = 90;
  playSound("alarm"); buzz(18);
  miniStop();
  var last = performance.now();
  miniTimer = setInterval(function(){
    if(!MINI || MINI.kind !== "dea" || !MINI.playing) return;
    var now = performance.now(), dt = (now - last) / 1000;
    last = now;
    MINI.left -= dt;
    if(MINI.step === "apartarse" && now > MINI.deadline){
      deaError("¡Tarde! Había que apartarse antes del análisis.");
      deaStepDescarga();
    }
    if(MINI.left <= 0){ MINI.left = 0; deaFinish(false); return; }
    deaPaint();
  }, 100);
  deaStepEncender();
}
function deaResetScene(){
  ["deaPad1", "deaPad2"].forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.setAttribute("opacity", "0");
  });
  var light = document.getElementById("deaPowerLight");
  if(light) light.setAttribute("fill", "#546e7a");
  var line = document.getElementById("deaScreenLine");
  if(line) line.setAttribute("d", "M52 372h74");
  var zones = document.getElementById("deaZones");
  if(zones) zones.style.display = "none";
}
function deaStepEncender(){
  MINI.step = "encender"; MINI.presses = 0;
  deaResetScene();
  deaMsg("Víctima " + MINI.victim + ": <b>enciende el DEA</b>");
  deaControls(deaMainBtn("⏻ Encender el DEA"));
  deaWireMain();
  var dev = document.getElementById("deaDevice");
  if(dev) dev.onclick = function(){ if(MINI.step === "encender") deaMainAction(); };
}
function deaStepParche(n){
  MINI.step = n === 1 ? "parche1" : "parche2";
  var zones = document.getElementById("deaZones");
  if(zones) zones.style.display = "";
  deaMsg(n === 1 ? "Parche 1: <b>clavícula derecha</b>" : "Parche 2: <b>costado izquierdo</b>");
  deaControls('<div class="mini-zones">' + DEA_ZONES.map(function(z, i){
    return '<button type="button" class="mini-zone" data-zone-btn="' + i + '"><b>' + "ABCD"[i] + '</b>' +
      esc(z.label) + '</button>';
  }).join("") + '</div>');
  document.querySelectorAll("[data-zone-btn]").forEach(function(b){
    b.addEventListener("click", function(){ deaZonePick(Number(b.getAttribute("data-zone-btn"))); });
  });
  document.querySelectorAll(".dea-zone").forEach(function(g){
    g.onclick = function(){ deaZonePick(Number(g.getAttribute("data-zone"))); };
  });
}
function deaZonePick(i){
  if(!MINI || MINI.kind !== "dea" || !MINI.playing) return;
  if(MINI.step !== "parche1" && MINI.step !== "parche2") return;
  var want = MINI.step === "parche1" ? 0 : 1;
  if(i === want){
    MINI.score += 250;
    playSound("success"); buzz(14);
    miniJudge("¡PEGADO!", "good");
    var pad = document.getElementById(MINI.step === "parche1" ? "deaPad1" : "deaPad2");
    if(pad) pad.setAttribute("opacity", "1");
    if(MINI.step === "parche1") deaStepParche(2);
    else deaStepApartarse();
  } else {
    deaError("Ahí no: " + (MINI.step === "parche1" ? "clavícula derecha." : "costado izquierdo."));
    var b = document.querySelector('[data-zone-btn="' + i + '"]');
    if(b){ b.classList.add("wrong"); setTimeout(function(){ b.classList.remove("wrong"); }, 340); }
  }
  deaPaint();
}
function deaStepApartarse(){
  MINI.step = "apartarse";
  var zones = document.getElementById("deaZones");
  if(zones) zones.style.display = "none";
  MINI.deadline = performance.now() + 2600;
  deaMsg("Analizando ritmo… <b>¡APÁRTATE! Nadie toca</b>", "bad");
  deaControls(deaMainBtn("✋ ¡Apartarse!"));
  deaWireMain();
  playSound("monitor");
}
function deaStepDescarga(){
  MINI.step = "descarga";
  deaMsg("Descarga recomendada: <b>pulsa el botón</b>");
  deaControls(deaMainBtn("⚡ Descarga"));
  deaWireMain();
}
function deaStepComprimir(){
  MINI.step = "comprimir"; MINI.presses = 0;
  deaMsg("¡A comprimir! <b>6 compresiones</b> seguidas");
  deaControls(deaMainBtn("♥ Comprimir 0/6"));
  deaWireMain();
}
function deaMainAction(){
  if(!MINI || MINI.kind !== "dea" || !MINI.playing) return;
  if(MINI.step === "encender"){
    MINI.score += 150;
    var light = document.getElementById("deaPowerLight");
    if(light) light.setAttribute("fill", "#00c853");
    var line = document.getElementById("deaScreenLine");
    if(line) line.setAttribute("d", "M52 372h16l6-14 10 26 7-12h35");
    playSound("monitor"); buzz(14);
    miniJudge("¡ENCENDIDO!", "good");
    deaStepParche(1);
  } else if(MINI.step === "apartarse"){
    MINI.score += 250;
    playSound("success"); buzz(14);
    miniJudge("¡APARTADO!", "good");
    deaStepDescarga();
  } else if(MINI.step === "descarga"){
    MINI.score += 300;
    playSound("zap"); buzz([30, 40, 30]);
    miniJudge("¡DESCARGA!", "");
    var flash = document.getElementById("deaFlash");
    if(flash){
      flash.setAttribute("opacity", "1");
      setTimeout(function(){ flash.setAttribute("opacity", "0"); }, 420);
    }
    deaStepComprimir();
  } else if(MINI.step === "comprimir"){
    MINI.presses++;
    MINI.score += 50;
    tone(700 + MINI.presses * 30, 700 + MINI.presses * 30, 0.09, "sine", 0.05);
    buzz(10);
    var b = document.getElementById("deaMain");
    if(b) b.textContent = "♥ Comprimir " + MINI.presses + "/6";
    if(MINI.presses >= 6){
      MINI.score += 150;
      if(MINI.victim >= 3){ deaFinish(true); return; }
      MINI.victim++;
      playSound("success"); buzz([16, 40, 16]);
      deaMsg("¡Víctima salvada! Siguiente…", "good");
      deaControls("");
      setTimeout(function(){ if(MINI && MINI.playing) deaStepEncender(); }, 900);
    }
  }
  deaPaint();
}
function deaError(msg){
  MINI.errors++;
  MINI.score = Math.max(0, MINI.score - 150);
  MINI.left = Math.max(0, MINI.left - 3);
  playSound("fail"); buzz(40);
  miniJudge("¡FALLO! −3s", "bad");
  deaMsg(msg, "bad");
}
function deaFinish(done){
  if(!MINI.playing && MINI.step === "fin") return;
  MINI.playing = false;
  MINI.step = "fin";
  if(done) MINI.score += Math.round(MINI.left) * 10;
  deaPaint();
  var pct = Math.min(100, MINI.score / (MINI.maxScore + 400) * 100);
  playSound(done ? "success" : "alarm");
  buzz([20, 40, 20]);
  miniResult(done ? "¡3 víctimas salvadas!" : "Se acabó el tiempo", miniGrade(pct),
    "Puntos: <b>" + MINI.score + "</b> · Fallos: <b>" + MINI.errors + "</b>" +
    (done ? " · Tiempo sobrante: <b>" + Math.ceil(MINI.left) + "s</b>" : " · Víctimas completadas: <b>" + (MINI.victim - 1) + "/3</b>") +
    "<br>Recuerda: encender, clavícula derecha, costado izquierdo, apartarse y descargar.",
    function(){ renderDeaGame(); });
}

