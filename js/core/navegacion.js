/* js/core/navegacion.js
   ================= Pantalla de categoría ================= */
function openScreen(m, startView){
  screenMode = m; view = startView || "options";
  if(m.id === "equipo" && !startView) equipoTab = "menu";
  playSound(m.sound); buzz(18);
  screenEl.style.setProperty("--c1", m.c1);
  screenEl.style.setProperty("--c2", m.c2);
  screenEl.className = "screen open mode-" + m.id + " " + m.anim;
  screenEl.setAttribute("aria-hidden", "false");
  document.getElementById("screenIcon").innerHTML = m.icon;
  renderView(true);
  if(m.id === "equipo") showEquipoIntro();
}
var equipoIntroTimer = null;
function hideEquipoIntro(){
  var el = document.getElementById("equipoIntro");
  if(el) el.classList.remove("play");
  if(equipoIntroTimer){ clearTimeout(equipoIntroTimer); equipoIntroTimer = null; }
}
function showEquipoIntro(){
  if(settings.calm) return;
  var el = document.getElementById("equipoIntro");
  if(!el) return;
  el.classList.remove("play"); void el.offsetWidth; el.classList.add("play");
  playSound("horn"); setTimeout(function(){ playSound("helmet"); }, 300);
  if(equipoIntroTimer) clearTimeout(equipoIntroTimer);
  equipoIntroTimer = setTimeout(hideEquipoIntro, 1620);
}
document.getElementById("equipoIntro").addEventListener("pointerdown", hideEquipoIntro);
function closeScreen(){
  stopAnimTimers();
  playSound("clang"); buzz(10);
  var done = function(){
    screenEl.className = "screen";
    screenEl.setAttribute("aria-hidden", "true");
    screenMode = null;
    tileEls[current].focus({preventScroll:true});
  };
  if(settings.calm){ done(); return; }
  screenEl.classList.add("closing");
  setTimeout(done, 190);
}
function goBack(){
  if(!screenMode) return;
  if(view === "tutorial" || view === "testflow" || view === "juego" || view === "boss" || view === "mundo" || view === "minijuego" ||
     view === "muebles" || view === "personaje" || view === "ajustesbasicos" ||
     view === "rcpgame"){ view = "options"; }
  else if(screenMode.id === "equipo" && equipoTab !== "menu"){ equipoTab = "menu"; view = "options"; }
  else { closeScreen(); return; }
  playSound("clang"); buzz(10);
  renderView(true);
}
var lastRcpFrom = "options";
document.getElementById("backBtn").addEventListener("click", goBack);

function setHead(title, sub){
  document.getElementById("screenTitle").textContent = title;
  document.getElementById("screenSub").textContent = sub;
  document.getElementById("backBtn").textContent =
    (view === "options" && !(screenMode.id === "equipo" && equipoTab !== "menu")) ? "← Volver" : "← Atrás";
}
function renderView(focusFirst){
  stopAnimTimers();
  optEls = []; optIndex = 0;
  var slot = document.getElementById("ecgSlot");
  slot.innerHTML = "";
  if(screenMode.id === "rcp"){
    slot.innerHTML = '<div class="ecgstrip"><svg viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 22h70l10-14 14 26 10-12h80l10-14 14 26 10-12h80l10-14 14 26 10-12h80l10-14 14 26 10-12h94" ' +
      'fill="none" stroke="#7dffbe" stroke-width="3" stroke-linejoin="round"/></svg>' +
      '<span class="bpm">♥ 100-120 /min</span></div>';
  }
  screenEl.style.background = "";
  screenEl.dataset.view = view;
  if(view === "tutorial"){ renderTutorial(); }
  else if(view === "testflow"){ renderTestFlow(); }
  else if(view === "juego"){ renderDodge(); }
  else if(view === "boss"){ renderBoss(); }
  else if(view === "mundo"){ renderMundo(); }
  else if(view === "ajustesbasicos"){ renderAjustesBasicos(); }
  else if(view === "muebles"){ renderMuebles(); }
  else if(view === "personaje"){ renderPersonaje(); }
  else if(view === "rcpgame"){ renderRcpGame(); }
  else if(view === "minijuego"){ renderMini(); }
  else if(view === "person"){ renderPerson(); }
  else if(view === "prep"){ renderPrep(); }
  else if(view === "rcpinfo"){ renderRcpInfo(); }
  else if(screenMode.id === "teoria"){ renderTeoria(); }
  else if(screenMode.id === "rcp"){ renderRcp(); }
  else if(screenMode.id === "juegos"){ renderJuegos(); }
  else if(screenMode.id === "test"){ renderTest(); }
  else if(screenMode.id === "equipo"){ renderEquipo(); }
  else if(screenMode.id === "ajustes"){ renderAjustes(); }
  if(focusFirst && optEls[0]) optEls[0].focus({preventScroll:true});
}
function registerOpt(el){
  var i = optEls.length;
  el.addEventListener("pointerenter", function(e){
    if(e.pointerType === "mouse") setOpt(i, true);
  });
  el.addEventListener("focus", function(){ setOpt(i, false); });
  optEls.push(el);
  return el;
}
function setOpt(i, sound){
  optIndex = i;
  optEls.forEach(function(el, j){ el.classList.toggle("active", j === i); });
  var el = optEls[i];
  var t = document.getElementById("subDescTitle"), d = document.getElementById("subDescText");
  if(t && d && el && el.dataset && el.dataset.title){
    t.textContent = el.dataset.title;
    d.textContent = el.dataset.desc || "";
  }
  if(sound) playSound("tap");
}
function stagger(el, i){ el.classList.add("rise"); el.style.setProperty("--d", (i * 0.07) + "s"); }

/* ---- Panel unificado de submenú (mismo sistema en todas) ---- */
function subPanel(o, i, tag, extraHTML, onClick, hero){
  var b = document.createElement("button");
  b.type = "button";
  b.className = "opt subpanel" + (o.img ? " has-photo" : "");
  b.dataset.title = o.t;
  b.dataset.desc = o.s;
  b.style.setProperty("--p1", hero ? "#ff2e4d" : screenMode.c1);
  b.style.setProperty("--p2", hero ? "#8f001b" : screenMode.c2);
  b.innerHTML = (o.img ? '<img class="sp-photo" src="' + o.img + '" alt="" decoding="async">' : '') +
    '<span class="sp-inner">' +
    '<span class="sp-tag">' + esc(tag) + '</span>' +
    (o.img ? '' : svgIcon(o.icon, "sp-ico")) +
    '<span class="sp-text"><b>' + esc(o.t) + '</b><small>' + esc(o.s) + '</small></span>' +
    (extraHTML || '<span class="sp-go" aria-hidden="true">›</span>') +
    '</span>';
  b.addEventListener("click", onClick);
  stagger(b, i);
  return registerOpt(b);
}
function renderGeneric(tags, onPick){
  optsEl.className = "opts";
  optsEl.innerHTML = "";
  var grid = document.createElement("div");
  grid.className = "subgrid count-" + screenMode.options.length;
  screenMode.options.forEach(function(o, i){
    grid.appendChild(subPanel(o, i, tags[i], null, function(){ onPick(o); }, !!o.hero));
  });
  optsEl.appendChild(grid);
}
