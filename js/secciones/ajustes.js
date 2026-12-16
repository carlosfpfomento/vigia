/* js/secciones/ajustes.js
   ---- Ajustes: Galería (personaje + muebles) y básicos, juntados ---- */
function renderAjustes(){
  setHead("Ajustes", screenMode.desc);
  optsEl.className = "opts";
  optsEl.innerHTML = "";
  var grid = document.createElement("div");
  grid.className = "subgrid count-2";
  [{t:"Galería", s:"Tu personaje y los muebles pixel art, en grande", icon:"helmet", tag:"Tu diseño", img:"assets/imagen-708fd52337.png"},
   {t:"Ajustes básicos", s:"Sonido, volumen, vibración, movimiento y pantalla", icon:"gear", tag:"Opciones", img:"assets/imagen-242f227b96.webp"}
  ].forEach(function(o, i){
    grid.appendChild(subPanel(o, i, o.tag, null, function(){
      view = o.t === "Galería" ? "personaje" : "ajustesbasicos";
      playSound("hammer"); buzz(14); renderView(true);
    }, i === 0));
  });
  optsEl.appendChild(grid);
  setOpt(0, false);
}
function galleryTabsHTML(active){
  return '<div class="gallery-tabs">' +
    '<button type="button" data-gallery="personaje" class="' + (active === "personaje" ? "on" : "") + '">Personaje</button>' +
    '<button type="button" data-gallery="muebles" class="' + (active === "muebles" ? "on" : "") + '">Muebles</button></div>';
}
function wireGalleryTabs(){
  document.querySelectorAll("[data-gallery]").forEach(function(b){
    var v = b.getAttribute("data-gallery");
    b.dataset.title = "Galería · " + (v === "personaje" ? "Personaje" : "Muebles");
    b.dataset.desc = v === "personaje" ? "Tu diseño conceptual en pixel art, con animaciones."
      : "Carrusel pixel art que gira en 3D.";
    b.addEventListener("click", function(){
      if(view === v) return;
      view = v; playSound("saw"); buzz(12); renderView(true);
    });
    registerOpt(b);
  });
}
function renderAjustesBasicos(){
  setHead("Ajustes básicos", "Todo lo básico en una sola lista grande.");
  optsEl.className = "opts";
  optsEl.innerHTML = "";
  var grid = document.createElement("div");
  grid.className = "basic-list";
  var rows = [
    {key:"sound", icon:"sound", img:"assets/imagen-b254b1b7bf.webp", t:"Sonido de obra", s:"Martillo, taladro y prevención, cómodos de oír",
     after:function(){ if(settings.sound) playSound("drill"); }},
    {key:"vibration", icon:"vibe", img:"assets/imagen-19b70e9f03.webp", t:"Vibración", s:"Pequeño toque háptico en el móvil",
     after:function(){ if(settings.vibration) buzz(30); }},
    {key:"calm", icon:"calm", img:"assets/imagen-242f227b96.webp", t:"Movimiento reducido", s:"Quita barridos y animaciones",
     after:function(){ document.body.classList.toggle("calm", settings.calm); }}
  ];
  rows.forEach(function(r, i){
    var sw = '<span class="switch sp-switch' + (settings[r.key] ? " on" : "") + '" aria-hidden="true"></span>';
    var b = subPanel(r, i, settings[r.key] ? "Activado" : "Desactivado", sw, function(){
      settings[r.key] = !settings[r.key];
      buzz(14);
      if(r.key !== "sound" || settings.sound) playSound(settings[r.key] ? "hammer" : "clang");
      if(r.after) r.after();
      renderAjustesBasicos();
      setOpt(i, false);
      if(optEls[i]) optEls[i].focus({preventScroll:true});
    });
    b.setAttribute("aria-pressed", settings[r.key] ? "true" : "false");
    grid.appendChild(b);
  });
  var vol = {icon:"sound", img:"assets/imagen-78cf1d3d4b.webp", t:"Volumen", s:"Intensidad de los sonidos: " + Math.round(settings.volume * 100) + "%"};
  grid.appendChild(subPanel(vol, 3, "Audio", '<span class="sp-go" aria-hidden="true">' + Math.round(settings.volume * 100) + '</span>', function(){
    var steps = [0.25, 0.5, 0.7, 1];
    var i = steps.indexOf(settings.volume);
    settings.volume = steps[(i + 1) % steps.length];
    if(masterGain && audioCtx) masterGain.gain.value = settings.volume * 0.9;
    playSound("helmet"); buzz(10);
    renderAjustesBasicos(); setOpt(3, false);
    if(optEls[3]) optEls[3].focus({preventScroll:true});
  }));
  grid.appendChild(subPanel({icon:"full", img:"assets/imagen-124863a2fa.webp", t:"Pantalla completa", s:"Oculta las barras del navegador"}, 4, "Pantalla", null, function(){
    playSound("saw");
    if(document.fullscreenElement){ document.exitFullscreen(); }
    else if(document.documentElement.requestFullscreen){ document.documentElement.requestFullscreen(); }
  }));
  var picker = document.createElement("div");
  picker.className = "menu-picker rise";
  picker.innerHTML = '<div class="mp-label"><b>Menú de inicio</b>' +
    '<small>Elige cómo se ve la pantalla principal</small></div>' +
    '<div class="mp-options"></div>';
  var mpWrap = picker.querySelector(".mp-options");
  [{id:"clasico", t:"Clásico Smash", cls:"mp-clasico"},
   {id:"diag", t:"Diagonal", cls:"mp-diag"},
   {id:"mosaic", t:"Mosaico", cls:"mp-mosaic"}].forEach(function(m){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "mp-btn" + (settings.menuStyle === m.id ? " on" : "");
    b.setAttribute("aria-pressed", settings.menuStyle === m.id ? "true" : "false");
    b.innerHTML = '<span class="mp-prev ' + m.cls + '"><i></i><i></i><i></i><i></i><i></i><i></i></span>' + m.t;
    b.dataset.title = "Menú " + m.t;
    b.dataset.desc = "Cambia el menú principal a " + m.t + ", con animación.";
    b.addEventListener("click", function(){
      settings.menuStyle = m.id;
      applyMenuStyle();
      playSound("hammer"); buzz(16);
      renderAjustesBasicos();
      var btns = document.querySelectorAll(".mp-btn");
      btns.forEach(function(x, j){ if(j === ["clasico","diag","mosaic"].indexOf(m.id)) x.focus({preventScroll:true}); });
    });
    mpWrap.appendChild(registerOpt(b));
  });
  grid.appendChild(picker);
  optsEl.appendChild(grid);
  setOpt(0, false);
}
function applyMenuStyle(){
  document.body.classList.toggle("menu-diag", settings.menuStyle === "diag");
  document.body.classList.toggle("menu-mosaic", settings.menuStyle === "mosaic");
  menuEl.classList.remove("switching");
  void menuEl.offsetWidth;
  menuEl.classList.add("switching");
}

/* ============================================================
   TUTORIAL GUIADO: dibujo grande, frase corta, tocar y seguir.
   El texto va siempre delante, en la capa inferior (.tut-caption).
   ============================================================ */
var tut = null;
function startTutorial(title, build){
  view = "tutorial";
  tut = {title:title, build:build, ci:0, si:0, answered:{}};
  playSound("hammer"); buzz(14);
  renderView(true);
}
function tutFlat(chapters){
  var total = 0, idx = 0;
  chapters.forEach(function(c, ci){
    c.steps.forEach(function(_, si){
      if(ci === tut.ci && si === tut.si) idx = total;
      total++;
    });
  });
  return {total:total, idx:idx};
}
function tutNext(){
  var chapters = tut.build();
  var ch = chapters[tut.ci];
  if(tut.si < ch.steps.length - 1){ tut.si++; }
  else if(tut.ci < chapters.length - 1){ tut.ci++; tut.si = 0; playSound("success"); }
  else { view = "options"; playSound("success"); buzz([20,40,20]); renderView(true); return; }
  playSound("tap"); buzz(8);
  renderTutorial();
  var n = document.getElementById("tutNext");
  if(n) n.focus({preventScroll:true});
}
function tutPrev(){
  if(tut.si > 0) tut.si--;
  else if(tut.ci > 0){ tut.ci--; tut.si = tut.build()[tut.ci].steps.length - 1; }
  else { goBack(); return; }
  playSound("clang"); buzz(8);
  renderTutorial();
}
function renderTutorial(){
  stopAnimTimers();
  optEls = []; optIndex = 0;
  var chapters = tut.build();
  if(tut.ci >= chapters.length) tut.ci = chapters.length - 1;
  var ch = chapters[tut.ci];
  if(tut.si >= ch.steps.length) tut.si = ch.steps.length - 1;
  var step = ch.steps[tut.si];
  var flat = tutFlat(chapters);
  setHead(tut.title, ch.title);
  optsEl.className = "opts opts-tutorial";
  var chips = chapters.map(function(c, i){
    return '<button type="button" class="tut-chip' + (i === tut.ci ? " on" : "") +
      '" data-tut-chapter="' + i + '">' + esc(c.title) + '</button>';
  }).join("");
  var dots = ch.steps.map(function(_, i){
    return '<i class="' + (i === tut.si ? "on" : i < tut.si ? "done" : "") + '"></i>';
  }).join("");
  var key = tut.ci + "-" + tut.si;
  var needAnswer = step.quiz && !tut.answered[key];
  optsEl.innerHTML =
    '<div class="tut" id="tutBox">' +
      '<div class="tut-visual" id="tutVisual"></div>' +
      (step.guide === false ? "" : '<div class="tut-guide" aria-hidden="true">' + miniImg("frente") + '</div>') +
      '<div class="tut-progress"><i style="width:' + Math.round((flat.idx + 1) / flat.total * 100) + '%"></i></div>' +
      '<div class="tut-top">' + chips +
        '<span class="tut-count">Paso ' + (flat.idx + 1) + ' de ' + flat.total + '</span></div>' +
      '<div class="tut-caption">' +
        '<div class="tut-kicker">' + esc(step.kicker || ch.title) + '</div>' +
        '<h2>' + esc(step.h) + '</h2>' +
        '<p>' + esc(step.p) + '</p>' +
        '<div id="tutExtra"></div>' +
        '<div class="tut-feedback" id="tutFeedback" aria-live="polite"></div>' +
        '<div class="tut-actions">' +
          '<button type="button" class="tut-btn ghost" id="tutBack">' +
            (flat.idx === 0 ? "← Salir" : "← Atrás") + '</button>' +
          (step.extraBtn ? '<button type="button" class="tut-btn" id="tutExtraBtn">' + esc(step.extraBtn.label) + '</button>' : "") +
          '<button type="button" class="tut-btn next" id="tutNext"' + (needAnswer ? " disabled" : "") + '>' +
            esc(step.nextLabel || (flat.idx === flat.total - 1 ? "Terminar ✓" : "Siguiente →")) + '</button>' +
          '<span class="tut-dots">' + dots + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  var visual = document.getElementById("tutVisual");
  visual.innerHTML = typeof step.visual === "function" ? step.visual() : (step.visual || tutScene("generico"));
  var extra = document.getElementById("tutExtra");
  var feedback = document.getElementById("tutFeedback");
  var nextBtn = document.getElementById("tutNext");
  var api = {
    enableNext:function(){ nextBtn.disabled = false; },
    feedback:function(msg, good){
      feedback.textContent = msg;
      feedback.classList.toggle("bad", !good);
    },
    next:tutNext
  };
  if(step.quiz){
    var wrap = document.createElement("div");
    wrap.className = "tut-choices";
    step.quiz.choices.forEach(function(choice, i){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tut-choice";
      b.textContent = choice;
      if(tut.answered[key] && i === step.quiz.answer) b.classList.add("good");
      b.dataset.title = "Respuesta " + (i + 1);
      b.dataset.desc = choice;
      b.addEventListener("click", function(){
        if(tut.answered[key]) return;
        if(i === step.quiz.answer){
          tut.answered[key] = true;
          b.classList.add("good");
          api.feedback(step.quiz.ok || "¡Eso es! Muy bien.", true);
          api.enableNext();
          playSound("success"); buzz([16,40,16]);
          nextBtn.focus({preventScroll:true});
        } else {
          b.classList.add("bad");
          api.feedback(step.quiz.bad || "Casi… prueba otra vez.", false);
          playSound("fail"); buzz(30);
        }
      });
      wrap.appendChild(registerOpt(b));
    });
    extra.appendChild(wrap);
    if(tut.answered[key]) api.feedback(step.quiz.ok || "¡Eso es! Muy bien.", true);
  }
  if(step.custom) step.custom(visual, extra, api);
  if(step.wire) step.wire(visual, extra, api);
  document.querySelectorAll("[data-tut-chapter]").forEach(function(b){
    var i = Number(b.getAttribute("data-tut-chapter"));
    b.dataset.title = chapters[i].title;
    b.dataset.desc = "Salta a esta parte del tutorial.";
    b.addEventListener("click", function(){
      tut.ci = i; tut.si = 0; playSound("tap"); buzz(8); renderTutorial();
    });
    registerOpt(b);
  });
  var backBtn = document.getElementById("tutBack");
  backBtn.dataset.title = "Atrás"; backBtn.dataset.desc = "Paso anterior del tutorial.";
  backBtn.addEventListener("click", tutPrev);
  registerOpt(backBtn);
  if(step.extraBtn){
    var eb = document.getElementById("tutExtraBtn");
    eb.dataset.title = step.extraBtn.label;
    eb.dataset.desc = step.extraBtn.desc || "";
    eb.addEventListener("click", step.extraBtn.fn);
    registerOpt(eb);
  }
  nextBtn.dataset.title = "Siguiente"; nextBtn.dataset.desc = "Siguiente paso del tutorial.";
  nextBtn.addEventListener("click", function(){
    if(step.onNext) step.onNext(api);
    tutNext();
  });
  registerOpt(nextBtn);
  setOpt(optEls.length - 1, false);
}

