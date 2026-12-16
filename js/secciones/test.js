/* js/secciones/test.js
   ---- Tipo test: modos dentro, preguntas de verdad ---- */
var QUESTIONS = [
  {q:"Una señal azul y redonda significa…", c:["Prohibido","Obligatorio","Peligro","Salida"], a:1,
   why:"Azul = obligatorio: haz lo que dibuja."},
  {q:"¿Qué EPI protege de la caída de objetos?", c:["Guantes","Gafas","Casco","Arnés"], a:2,
   why:"El casco, ajustado y con correa."},
  {q:"Suena la alarma de incendio. ¿Qué haces?", c:["Uso el ascensor","Salgo por la ruta verde","Espero en mi sitio","Vuelvo a por mis cosas"], a:1,
   why:"Ruta señalizada, sin ascensor y sin volver."},
  {q:"Ritmo de compresiones en RCP de adulto:", c:["60 por minuto","80 por minuto","100-120 por minuto","200 por minuto"], a:2,
   why:"100-120 por minuto, 5-6 cm de profundidad."},
  {q:"En un bebé, las compresiones se hacen con…", c:["Las dos manos","Una mano","2 dedos","El puño"], a:2,
   why:"2 dedos en el centro del pecho, unos 4 cm."},
  {q:"El DEA avisa de la descarga. ¿Qué haces?", c:["Sigo tocando a la persona","Me aparto y aviso a todos","Quito los parches","Apago el DEA"], a:1,
   why:"Nadie toca durante análisis y descarga."},
  {q:"Alguien se atraganta y no puede toser:", c:["Le doy agua","5 golpes y 5 compresiones abdominales","Le meto los dedos en la boca","Espero"], a:1,
   why:"Alterna 5 golpes en la espalda y 5 de Heimlich."},
  {q:"Triángulo amarillo en una señal:", c:["Obligatorio","Salvamento","Aviso de peligro","Prohibido"], a:2,
   why:"Amarillo triangular = aviso, peligro cerca."},
  {q:"Trabajas en altura. ¿Qué es imprescindible?", c:["Casco solo","Arnés enganchado","Guantes de tela","Nada si es bajo"], a:1,
   why:"Arnés enganchado a un punto seguro, siempre."},
  {q:"Tras evacuar, ¿dónde vas?", c:["A casa","Al punto de encuentro","A la cafetería","De vuelta dentro"], a:1,
   why:"Al punto de encuentro, para contar a todos."},
  {q:"Secuencia de RCP en adulto:", c:["10 compresiones y 1 ventilación","30 compresiones y 2 ventilaciones","Solo ventilaciones","5 y 5"], a:1,
   why:"30:2. Si no ventilas, comprime sin parar."},
  {q:"Ves un cable pelado en el suelo:", c:["Lo piso con cuidado","Lo cojo y lo aparto","Aviso y no lo toco","Lo tapo con una caja"], a:2,
   why:"No tocar: avisar y alejar a la gente."}
];
var testPhase = "mode", testMode = "rapida", testQs = [], testI = 0,
    testScore = 0, testAnswered = false, failedBank = [], testTimer = null, testLeft = 0;
function shuffle(arr){
  var a = arr.slice();
  for(var i = a.length - 1; i > 0; i--){
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function startTest(mode){
  testMode = mode;
  if(mode === "rapida") testQs = shuffle(QUESTIONS).slice(0, 5);
  else if(mode === "completa") testQs = shuffle(QUESTIONS).slice(0, 10);
  else if(mode === "contrarreloj"){ testQs = shuffle(QUESTIONS); testLeft = 120; }
  else testQs = failedBank.length ? shuffle(failedBank) : shuffle(QUESTIONS).slice(0, 5);
  testI = 0; testScore = 0; testAnswered = false;
  testPhase = "play";
  playSound("beep"); buzz(14);
  renderTestFlow();
  if(mode === "contrarreloj"){
    testTimer = setInterval(function(){
      testLeft--;
      var el = document.getElementById("testClock");
      if(el) el.textContent = "" + Math.floor(testLeft / 60) + ":" +
        (testLeft % 60 < 10 ? "0" : "") + (testLeft % 60);
      if(testLeft <= 0){ testPhase = "result"; renderTestFlow(); }
    }, 1000);
  }
}
function testShell(visualHTML, kicker, h, p, extraHTML, actionsHTML, topHTML){
  optsEl.className = "opts opts-testflow";
  optsEl.innerHTML =
    '<div class="tut">' +
      '<div class="tut-visual">' + visualHTML + '</div>' +
      '<div class="tut-guide" aria-hidden="true">' + miniImg("frente") + '</div>' +
      '<div class="tut-top">' + (topHTML || "") + '</div>' +
      '<div class="tut-caption">' +
        '<div class="tut-kicker">' + esc(kicker) + '</div>' +
        '<h2>' + esc(h) + '</h2><p>' + esc(p) + '</p>' +
        '<div id="tutExtra">' + (extraHTML || "") + '</div>' +
        '<div class="tut-feedback" id="tutFeedback" aria-live="polite"></div>' +
        '<div class="tut-actions">' + (actionsHTML || "") + '</div>' +
      '</div></div>';
}
function renderTestFlow(){
  stopAnimTimers();
  optEls = []; optIndex = 0;
  setHead("Tipo test", "Elige modo y responde tocando.");
  if(testPhase === "mode"){
    var modes = [
      {id:"rapida", t:"Rápida · 5 preguntas"},
      {id:"completa", t:"Completa · 10 preguntas, nota sobre 10"},
      {id:"contrarreloj", t:"Contrarreloj · todas en 2 minutos"},
      {id:"falladas", t:"↻ Repasar falladas" + (failedBank.length ? " · " + failedBank.length + " pendientes" : " · aún no hay")}
    ];
    testShell(tutScene("proto-112"), "Tipo test", "Elige cómo quieres examinarte",
      "Todos los modos están aquí dentro. Toca uno y empezamos.",
      '<div class="tut-choices" id="testModes"></div>', "");
    var wrap = document.getElementById("testModes");
    modes.forEach(function(m){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tut-choice";
      b.textContent = m.t;
      b.dataset.title = m.t;
      b.dataset.desc = "Empieza el test en este modo.";
      b.addEventListener("click", function(){ startTest(m.id); });
      wrap.appendChild(registerOpt(b));
    });
    setOpt(0, false);
    return;
  }
  if(testPhase === "result"){
    var total = testMode === "contrarreloj" ? Math.max(testI, 1) : testQs.length;
    var nota = Math.round(testScore / total * 100) / 10;
    var msg = nota >= 9 ? "¡Nivel vigía experto!" : nota >= 7 ? "¡Muy bien, casi perfecto!" :
      nota >= 5 ? "Aprobado. Repasa las falladas y sube la nota." : "A repasar: el recorrido guiado te lo pone fácil.";
    testShell(tutScene(nota >= 5 ? "proto-encuentro" : "senal-aviso"),
      "Resultado", "Nota: " + nota.toFixed(1).replace(".", ",") + " / 10",
      "Aciertos: " + testScore + " de " + total + ". " + msg, "",
      '<button type="button" class="tut-btn ghost" id="testModesBtn">Cambiar modo</button>' +
      (failedBank.length ? '<button type="button" class="tut-btn" id="testRetryFailed">↻ Repasar falladas (' + failedBank.length + ')</button>' : "") +
      '<button type="button" class="tut-btn next" id="testAgain">Repetir test</button>');
    playSound(nota >= 5 ? "success" : "alarm");
    buzz([20,40,20]);
    var again = document.getElementById("testAgain");
    again.dataset.title = "Repetir"; again.dataset.desc = "Otra vez el mismo modo.";
    again.addEventListener("click", function(){ startTest(testMode); });
    registerOpt(again);
    var mb = document.getElementById("testModesBtn");
    mb.dataset.title = "Modos"; mb.dataset.desc = "Vuelve a elegir modo.";
    mb.addEventListener("click", function(){ testPhase = "mode"; renderTestFlow(); });
    registerOpt(mb);
    var rf = document.getElementById("testRetryFailed");
    if(rf){
      rf.dataset.title = "Repasar falladas"; rf.dataset.desc = "Solo las que fallaste.";
      rf.addEventListener("click", function(){ startTest("falladas"); });
      registerOpt(rf);
    }
    setOpt(0, false);
    return;
  }
  /* jugando */
  var q = testQs[testI];
  testAnswered = false;
  var top = '<span class="tut-count">Pregunta ' + (testI + 1) + ' de ' + testQs.length +
    ' · Aciertos ' + testScore + '</span>' +
    (testMode === "contrarreloj" ? '<span class="tut-count" id="testClock">2:00</span>' : "");
  testShell(tutScene("senales"), "Pregunta " + (testI + 1), q.q, "Toca tu respuesta.",
    '<div class="tut-choices" id="testChoices"></div>',
    '<button type="button" class="tut-btn next" id="testNext" disabled>' +
      (testI === testQs.length - 1 ? "Ver nota →" : "Siguiente →") + '</button>', top);
  var wrap2 = document.getElementById("testChoices");
  var feedback = document.getElementById("tutFeedback");
  var nextBtn = document.getElementById("testNext");
  q.c.forEach(function(choice, i){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tut-choice";
    b.textContent = "ABCD"[i] + " · " + choice;
    b.dataset.title = "Respuesta " + "ABCD"[i];
    b.dataset.desc = choice;
    b.addEventListener("click", function(){
      if(testAnswered) return;
      testAnswered = true;
      if(i === q.a){
        testScore++;
        b.classList.add("good");
        feedback.textContent = "✓ " + q.why;
        feedback.classList.remove("bad");
        playSound("success"); buzz(14);
        failedBank = failedBank.filter(function(f){ return f.q !== q.q; });
      } else {
        b.classList.add("bad");
        wrap2.children[q.a].classList.add("good");
        feedback.textContent = "✗ " + q.why;
        feedback.classList.add("bad");
        playSound("fail"); buzz(30);
        if(!failedBank.some(function(f){ return f.q === q.q; })) failedBank.push(q);
      }
      nextBtn.disabled = false;
      nextBtn.focus({preventScroll:true});
    });
    wrap2.appendChild(registerOpt(b));
  });
  nextBtn.dataset.title = "Siguiente"; nextBtn.dataset.desc = "Siguiente pregunta.";
  nextBtn.addEventListener("click", function(){
    testI++;
    if(testI >= testQs.length){ testPhase = "result"; }
    renderTestFlow();
  });
  registerOpt(nextBtn);
  setOpt(0, false);
  if(testMode === "contrarreloj" && !testTimer){
    testTimer = setInterval(function(){
      testLeft--;
      var el = document.getElementById("testClock");
      if(el) el.textContent = "" + Math.floor(Math.max(testLeft,0) / 60) + ":" +
        (Math.max(testLeft,0) % 60 < 10 ? "0" : "") + (Math.max(testLeft,0) % 60);
      if(testLeft <= 0){ testPhase = "result"; renderTestFlow(); }
    }, 1000);
  }
}

