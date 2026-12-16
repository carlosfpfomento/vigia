/* js/minijuegos/jefe-final.js */
/* ============================================================
   JEFE FINAL: combate por turnos contra EL JEFE que examina.
   Pregunta de prevención/RCP -> si aciertas, le bajas la vida;
   luego esquiva sus ataques (exámenes, riesgos, señales) con
   el corazón. Flechas/WASD en PC, dedo en móvil. Texto delante.
   ============================================================ */
var BOSS = null, bossTimer = null;
var BOSS_LINES = {
  intro:"Soy EL JEFE FINAL. Para pasar de zona, tendrás que aprobar mi examen… ¡y esquivar mis ataques!",
  good:["¡Correcto! Así se hace, vigía.","¡Buena respuesta! Me has dejado sin argumentos.","¡Eso es! Ni en el examen de verdad lo harías mejor."],
  bad:["Esa era de examen… ¡a repasar!","Casi. Pero el jefe no perdona: ¡ataque!","Mmm, eso hay que repasarlo. ¡Esquiva!"],
  dodge:"¡Mi turno! Esquiva los exámenes, riesgos y señales con tu corazón.",
  hurt:"¡Te ha tocado! Cuida ese corazón, vigía.",
  win:"¡Increíble! Has aprobado el examen final. Pasas de zona, vigía. ★",
  lose:"Fin del examen… Repasa el recorrido guiado y vuelve a intentarlo."
};
function bossShell(captionHTML, arenaHTML){
  optsEl.className = "opts opts-boss";
  optsEl.innerHTML =
    '<div class="boss-stage" id="bossStage">' +
      '<img loading="lazy" decoding="async" class="boss-photo" id="bossPhoto" src="../../assets/imagen-14-23aa2b4f62.jpg" ' +
        'alt="EL JEFE FINAL, la persona real que te examina" draggable="false">' +
      '<div class="boss-hud">' +
        '<div class="boss-bar"><b>★ El Jefe Final</b><div class="track">' +
          '<div class="fill boss" id="bossHp" style="width:' + BOSS.bossHp + '%"></div></div></div>' +
        '<div class="boss-bar"><b>♥ Tu vida</b><div class="track">' +
          '<div class="fill player" id="playerHp" style="width:' + BOSS.playerHp + '%"></div></div></div>' +
      '</div>' +
      '<img loading="lazy" decoding="async" class="boss-mini" src="../../assets/imagen-06-e5937ca3db.png" alt="Tu personaje, el Vigía" draggable="false">' +
      (arenaHTML || "") +
      '<div class="tut-caption">' + captionHTML + '</div>' +
    '</div>';
}
function renderBoss(){
  stopAnimTimers();
  optEls = []; optIndex = 0;
  setHead("Jefe final", "El examen definitivo: responde y esquiva.");
  if(!BOSS || BOSS.phase === "intro"){
    BOSS = {phase:"intro", bossHp:100, playerHp:100, qs:shuffle(QUESTIONS), qi:0, turn:0};
    bossShell(
      '<div class="tut-kicker">Minijuego · Combate por turnos</div>' +
      '<h2>★ El Jefe Final</h2>' +
      '<p>' + esc(BOSS_LINES.intro) + '</p>' +
      '<p>Acierta preguntas para bajarle la vida y esquiva sus ataques con el corazón ' +
      '(flechas/WASD o dedo).</p>' +
      '<div class="tut-actions"><button type="button" class="tut-btn next" id="bossStart">▶ Empezar el examen</button></div>');
    var start = document.getElementById("bossStart");
    start.dataset.title = "Empezar";
    start.dataset.desc = "Empieza el combate contra el Jefe Final.";
    start.addEventListener("click", function(){
      playSound("horn"); buzz([30,50,30]);
      bossQuestion();
    });
    registerOpt(start);
    setOpt(0, false);
  }
}
function bossCaption(kicker, h, p, extra, actions){
  return '<div class="tut-kicker">' + esc(kicker) + '</div><h2>' + esc(h) + '</h2>' +
    '<p>' + esc(p) + '</p>' + (extra || "") +
    '<div class="tut-feedback" id="bossFeedback" aria-live="polite"></div>' +
    '<div class="tut-actions">' + (actions || "") + '</div>';
}
function bossQuestion(){
  if(BOSS.bossHp <= 0) return bossEnd(true);
  if(BOSS.playerHp <= 0) return bossEnd(false);
  BOSS.phase = "question";
  BOSS.turn++;
  var q = BOSS.qs[BOSS.qi % BOSS.qs.length];
  BOSS.qi++;
  optEls = []; optIndex = 0;
  bossShell(bossCaption("Turno " + BOSS.turn + " · Tu pregunta", q.q,
    "El Jefe Final espera tu respuesta…",
    '<div class="tut-choices" id="bossChoices"></div>', ""));
  var wrap = document.getElementById("bossChoices");
  var answered = false;
  q.c.forEach(function(choice, i){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tut-choice";
    b.textContent = "ABCD"[i] + " · " + choice;
    b.dataset.title = "Respuesta " + "ABCD"[i];
    b.dataset.desc = choice;
    b.addEventListener("click", function(){
      if(answered) return;
      answered = true;
      var feedback = document.getElementById("bossFeedback");
      if(i === q.a){
        BOSS.bossHp = Math.max(0, BOSS.bossHp - 20);
        b.classList.add("good");
        feedback.textContent = "✓ " + BOSS_LINES.good[BOSS.turn % BOSS_LINES.good.length] + " " + q.why;
        feedback.classList.remove("bad");
        var photo = document.getElementById("bossPhoto");
        if(photo){ photo.classList.remove("hit"); void photo.offsetWidth; photo.classList.add("hit"); }
        playSound("success"); buzz([20,40,20]);
      } else {
        BOSS.playerHp = Math.max(0, BOSS.playerHp - 16);
        b.classList.add("bad");
        wrap.children[q.a].classList.add("good");
        feedback.textContent = "✗ " + BOSS_LINES.bad[BOSS.turn % BOSS_LINES.bad.length] + " " + q.why;
        feedback.classList.add("bad");
        playSound("fail"); buzz(50);
      }
      var bh = document.getElementById("bossHp"), ph = document.getElementById("playerHp");
      if(bh) bh.style.width = BOSS.bossHp + "%";
      if(ph) ph.style.width = BOSS.playerHp + "%";
      setTimeout(function(){
        if(view !== "boss") return;
        if(BOSS.bossHp <= 0) bossEnd(true);
        else if(BOSS.playerHp <= 0) bossEnd(false);
        else bossDodge();
      }, 1900);
    });
    wrap.appendChild(registerOpt(b));
  });
  setOpt(0, false);
}
function bossDodge(){
  BOSS.phase = "dodge";
  optEls = []; optIndex = 0;
  var seconds = 7;
  bossShell(
    bossCaption("Turno del Jefe Final", "¡Esquiva!",
      BOSS_LINES.dodge + " Sobrevive " + seconds + " segundos.", "", ""),
    '<div class="boss-arena" id="bossArena">' +
      '<div class="boss-timer" id="bossTimerBar" style="width:100%"></div>' +
      '<div class="boss-heart" id="bossHeart" style="left:50%;top:72%">' +
        '<img loading="lazy" decoding="async" src="../../assets/imagen-06-e5937ca3db.png" alt="Tu personaje" draggable="false"><span>♥</span></div>' +
    '</div>');
  var arena = document.getElementById("bossArena");
  var heart = document.getElementById("bossHeart");
  var hx = 50, hy = 72, keys = {}, projs = [], spawn = 0, left = seconds, invuln = 0;
  BOSS.keys = keys;
  var icons = ["exam","sign","box","bolt","helmet"];
  function moveHeart(x, y){
    hx = Math.max(5, Math.min(95, x));
    hy = Math.max(8, Math.min(92, y));
    heart.style.left = hx + "%";
    heart.style.top = hy + "%";
  }
  BOSS.moveHeart = moveHeart;
  BOSS.getHeart = function(){ return {x:hx, y:hy}; };
  arena.addEventListener("pointerdown", function(e){
    var r = arena.getBoundingClientRect();
    moveHeart((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
    try{ arena.setPointerCapture(e.pointerId); }catch(err){}
  });
  arena.addEventListener("pointermove", function(e){
    if(!e.buttons) return;
    var r = arena.getBoundingClientRect();
    moveHeart((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
  });
  var last = performance.now();
  var speedBase = 26 + BOSS.turn * 3;
  bossTimer = setInterval(function(){
    if(view !== "boss" || BOSS.phase !== "dodge"){ clearInterval(bossTimer); bossTimer = null; return; }
    var now = performance.now(), dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    left -= dt;
    invuln = Math.max(0, invuln - dt);
    var bar = document.getElementById("bossTimerBar");
    if(bar) bar.style.width = Math.max(0, left / seconds * 100) + "%";
    var vx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    var vy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    if(vx || vy) moveHeart(hx + vx * 62 * dt, hy + vy * 62 * dt);
    spawn -= dt;
    if(spawn <= 0){
      spawn = Math.max(0.34, 0.62 - BOSS.turn * 0.04);
      var fromTop = Math.random() < 0.72;
      var el = document.createElement("div");
      el.className = "boss-proj";
      el.innerHTML = svgIcon(icons[Math.floor(Math.random() * icons.length)], "");
      arena.appendChild(el);
      projs.push({
        x: fromTop ? 6 + Math.random() * 88 : 104,
        y: fromTop ? -8 : 10 + Math.random() * 70,
        vx: fromTop ? (Math.random() - 0.5) * 16 : -(speedBase + Math.random() * 14),
        vy: fromTop ? speedBase + Math.random() * 16 : (Math.random() - 0.5) * 12,
        el: el
      });
    }
    projs = projs.filter(function(p){
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.el.style.left = p.x + "%";
      p.el.style.top = p.y + "%";
      var dx = (p.x - hx) * 1.35, dy = p.y - hy;
      if(invuln <= 0 && Math.sqrt(dx * dx + dy * dy) < 8.5){
        invuln = 1.1;
        BOSS.playerHp = Math.max(0, BOSS.playerHp - 12);
        var ph = document.getElementById("playerHp");
        if(ph) ph.style.width = BOSS.playerHp + "%";
        var fb = document.getElementById("bossFeedback");
        if(fb){ fb.textContent = BOSS_LINES.hurt; fb.classList.add("bad"); }
        heart.classList.remove("hurt"); void heart.offsetWidth; heart.classList.add("hurt");
        playSound("fail"); buzz(60);
        if(p.el.parentNode) p.el.parentNode.removeChild(p.el);
        if(BOSS.playerHp <= 0){
          clearInterval(bossTimer); bossTimer = null;
          bossEnd(false);
        }
        return false;
      }
      if(p.y > 112 || p.x < -12){
        if(p.el.parentNode) p.el.parentNode.removeChild(p.el);
        return false;
      }
      return true;
    });
    if(left <= 0){
      clearInterval(bossTimer); bossTimer = null;
      projs.forEach(function(p){ if(p.el.parentNode) p.el.parentNode.removeChild(p.el); });
      playSound("success"); buzz(16);
      bossQuestion();
    }
  }, 40);
}
function bossEnd(won){
  BOSS.phase = "result";
  if(bossTimer){ clearInterval(bossTimer); bossTimer = null; }
  optEls = []; optIndex = 0;
  bossShell(bossCaption("Fin del examen",
    won ? "★ ¡Has vencido al Jefe Final!" : "El Jefe Final sigue examinando…",
    won ? BOSS_LINES.win : BOSS_LINES.lose, "",
    '<button type="button" class="tut-btn ghost" id="bossExit">Salir</button>' +
    '<button type="button" class="tut-btn next" id="bossRetry">↻ Revancha</button>'));
  playSound(won ? "success" : "alarm");
  buzz([30,60,30]);
  var retry = document.getElementById("bossRetry");
  retry.dataset.title = "Revancha";
  retry.dataset.desc = "Otro combate contra el Jefe Final.";
  retry.addEventListener("click", function(){ BOSS = null; renderBoss(); });
  registerOpt(retry);
  var exit = document.getElementById("bossExit");
  exit.dataset.title = "Salir";
  exit.dataset.desc = "Vuelve a Minijuegos.";
  exit.addEventListener("click", goBack);
  registerOpt(exit);
  setOpt(1, false);
  retry.focus({preventScroll:true});
}
