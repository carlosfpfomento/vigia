/* js/secciones/rcp.js */
function renderRcp(){
  setHead("RCP", screenMode.desc);
  renderGeneric(["Tutorial", "DEA + Heimlich", "A jugar"], function(o){
    if(o.t === "Minijuego"){ view = "rcpgame"; gamePhase = "person"; playSound("drill"); buzz(16); renderView(true); }
    else if(o.t === "Emergencias"){ startTutorial("Emergencias", emergenciasChapters); }
    else { startTutorial("Aprende RCP", aprendeRcpChapters); }
  });
  setOpt(0, false);
}
var currentRcpInfo = "Tutorial", currentPerson = PEOPLE[3];
function renderPerson(){
  setHead("¿A quién atiendes?", "Elige la persona para preparar la RCP adecuada.");
  optsEl.className = "opts";
  optsEl.innerHTML = "";
  var grid = document.createElement("div");
  grid.className = "subgrid count-5";
  PEOPLE.forEach(function(p, i){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "opt subpanel person-panel";
    b.dataset.title = p.t;
    b.dataset.desc = p.s + " · " + ANIM_CFG[p.id].label;
    b.style.setProperty("--p1", screenMode.c1);
    b.style.setProperty("--p2", screenMode.c2);
    b.innerHTML = '<span class="sp-inner">' +
      '<span class="sp-tag">' + esc(ANIM_CFG[p.id].label) + '</span>' +
      '<span class="person-fig">' + munecoImg(p.id, "person-photo") + '</span>' +
      '<span class="sp-text"><b>' + esc(p.t) + '</b><small>' + esc(p.s) + '</small></span>' +
      '</span>';
    b.addEventListener("click", function(){
      currentPerson = p; view = "prep"; lastRcpFrom = "person";
      playSound("monitor"); buzz(16); renderView(true);
    });
    stagger(b, i);
    grid.appendChild(registerOpt(b));
  });
  optsEl.appendChild(grid);
  setOpt(3, false);
}

