/* js/minijuegos/memoria-senales-epi.js
   ---- Memoria de señales y EPI: parejas contra el reloj ---- */
var MEM_ITEMS = [
  {id:"prohib", label:"Prohibido", sign:"prohib"},
  {id:"obliga", label:"Obligatorio", sign:"obliga"},
  {id:"aviso", label:"Aviso", sign:"aviso"},
  {id:"salva", label:"Salvamento", sign:"salva"},
  {id:"casco", label:"Casco", icon:"helmet"},
  {id:"dea", label:"DEA", icon:"dea"}
];
function memCardFace(item){
  var art = item.sign
    ? '<svg viewBox="-120 -120 240 240" aria-hidden="true">' + signSVG(item.sign, 0, 0, 1.05) + '</svg>'
    : svgIcon(item.icon, "");
  return art + '<b>' + esc(item.label) + '</b>';
}
function renderMemoriaGame(){
  setHead("Memoria de señales", "Encuentra las 6 parejas: señales y EPI.");
  optsEl.className = "opts opts-mini";
  var deck = MEM_ITEMS.concat(MEM_ITEMS).map(function(item, i){
    return {item:item, key:i, up:false, done:false};
  });
  for(var i = deck.length - 1; i > 0; i--){
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
  }
  MINI = {kind:"memoria", deck:deck, open:[], pairs:0, moves:0, left:90,
          playing:false, preview:true, lock:true, score:0};
  optsEl.innerHTML =
    '<div class="mini">' +
      '<div class="mini-hud"><span>Parejas <b id="memPairs">0/6</b></span>' +
      '<span>Intentos <b id="memMoves">0</b></span>' +
      '<span class="mini-time" id="memTimeChip">Tiempo <b id="memTime">90</b>s</span>' +
      '<div class="mini-bar" id="memBar"><i id="memBarFill"></i><span>Tiempo</span></div></div>' +
      '<div class="mini-stage memoria" id="miniStage">' +
      '<div class="mem-grid" id="memGrid">' + deck.map(function(card, idx){
        return '<button type="button" class="mem-card up" data-card="' + idx + '" ' +
          'aria-label="Carta ' + (idx + 1) + '">' +
          '<span class="mem-inner">' +
          '<span class="mem-face mem-back">' + LOGO_SVG + '<b>VIGÍA</b></span>' +
          '<span class="mem-face mem-front">' + memCardFace(card.item) + '</span>' +
          '</span></button>';
      }).join("") + '</div>' +
      '<div class="mini-msg" id="memMsg">Memoriza las cartas…</div></div>' +
      '<div class="mini-controls"><button type="button" class="game-btn" id="memRestart">↻ Mezclar otra vez</button></div>' +
    '</div>';
  optEls = [];
  document.querySelectorAll("[data-card]").forEach(function(b, idx){
    b.dataset.title = "Carta " + (idx + 1);
    b.dataset.desc = "Gira la carta y busca su pareja. Flechas para moverte, Enter para girar.";
    b.addEventListener("click", function(){ memFlip(idx); });
    registerOpt(b);
  });
  var restart = document.getElementById("memRestart");
  restart.dataset.title = "Mezclar otra vez";
  restart.dataset.desc = "Empieza otra partida de memoria.";
  restart.addEventListener("click", renderMemoriaGame);
  setOpt(0, false);
  memPaint();
  miniStop();
  var previewLeft = 3.2, last = performance.now();
  miniTimer = setInterval(function(){
    if(!MINI || MINI.kind !== "memoria") return;
    var now = performance.now(), dt = (now - last) / 1000;
    last = now;
    if(MINI.preview){
      previewLeft -= dt;
      var m = document.getElementById("memMsg");
      if(m) m.textContent = "Memoriza… " + Math.max(1, Math.ceil(previewLeft));
      if(previewLeft <= 0){
        MINI.preview = false; MINI.lock = false; MINI.playing = true;
        document.querySelectorAll(".mem-card").forEach(function(c){ c.classList.remove("up"); });
        if(m){ m.textContent = "¡A buscar parejas!"; setTimeout(function(){ if(m.parentNode) m.style.display = "none"; }, 1100); }
        playSound("drill"); buzz(14);
      }
      return;
    }
    if(!MINI.playing) return;
    MINI.left -= dt;
    if(MINI.left <= 0){ MINI.left = 0; memFinish(false); return; }
    memPaint();
  }, 100);
}
function memPaint(){
  var set = function(id, v){ var el = document.getElementById(id); if(el) el.textContent = v; };
  set("memPairs", MINI.pairs + "/6");
  set("memMoves", MINI.moves);
  set("memTime", Math.max(0, Math.ceil(MINI.left)));
  var chip = document.getElementById("memTimeChip");
  if(chip) chip.classList.toggle("low", MINI.playing && MINI.left <= 15);
  var fill = document.getElementById("memBarFill"), bar = document.getElementById("memBar");
  if(fill) fill.style.width = Math.max(0, MINI.left / 90 * 100) + "%";
  if(bar) bar.classList.toggle("low", MINI.left < 20);
}
function memFlip(idx){
  if(!MINI || MINI.kind !== "memoria" || MINI.lock || !MINI.playing) return;
  var card = MINI.deck[idx];
  if(card.up || card.done) return;
  card.up = true;
  var el = document.querySelector('[data-card="' + idx + '"]');
  if(el) el.classList.add("up");
  playSound("tap"); buzz(8);
  MINI.open.push(idx);
  if(MINI.open.length < 2) return;
  MINI.moves++;
  var a = MINI.deck[MINI.open[0]], b = MINI.deck[MINI.open[1]];
  if(a.item.id === b.item.id){
    a.done = b.done = true;
    MINI.pairs++;
    MINI.score += 200;
    MINI.open = [];
    [a, b].forEach(function(c){
      var i = MINI.deck.indexOf(c);
      var e = document.querySelector('[data-card="' + i + '"]');
      if(e) e.classList.add("done");
    });
    playSound("success"); buzz([14, 30, 14]);
    miniJudge("¡PAREJA!", "good");
    memPaint();
    if(MINI.pairs >= 6) memFinish(true);
  } else {
    MINI.lock = true;
    playSound("fail"); buzz(26);
    var open = MINI.open.slice();
    open.forEach(function(i){
      var e = document.querySelector('[data-card="' + i + '"]');
      if(e) e.classList.add("wrong");
    });
    setTimeout(function(){
      open.forEach(function(i){
        MINI.deck[i].up = false;
        var e = document.querySelector('[data-card="' + i + '"]');
        if(e) e.classList.remove("up", "wrong");
      });
      MINI.open = [];
      MINI.lock = false;
    }, 780);
    memPaint();
  }
}
function memFinish(done){
  MINI.playing = false;
  if(done) MINI.score += Math.round(MINI.left) * 8 + Math.max(0, 14 - MINI.moves) * 40;
  memPaint();
  var pct = done ? Math.min(100, 45 + MINI.left * 0.45 + Math.max(0, 14 - MINI.moves) * 2)
                 : MINI.pairs / 6 * 45;
  playSound(done ? "success" : "alarm");
  buzz([20, 40, 20]);
  miniResult(done ? "¡Memoria de vigía!" : "Se acabó el tiempo", miniGrade(pct),
    "Parejas: <b>" + MINI.pairs + "/6</b> · Intentos: <b>" + MINI.moves + "</b> · Puntos: <b>" + MINI.score + "</b>" +
    "<br>Rojo prohibido, azul obligatorio, amarillo aviso y verde salvamento.",
    function(){ renderMemoriaGame(); });
}

