/* js/mundo/menu.js : pausa, misiones, equipo, historia y pantalla completa */
function mundoOverlayCard(html){
  mundoEls.overlay.innerHTML = '<div class="mundo-card">' + html + '</div>';
  mundoEls.overlay.classList.add("show");
  mundoEls.overlay.querySelectorAll("[data-mact]").forEach(function(b){
    b.addEventListener("click", function(){ mundoMenuAction(b.getAttribute("data-mact")); });
  });
}
function mundoMenuAction(act){
  playSound("tap"); buzz(8);
  if(act === "seguir") mundoHideOverlay();
  else if(act === "menu") mundoShowPause();
  else if(act === "misiones") mundoShowMissions();
  else if(act === "equipo") mundoShowItems();
  else if(act === "historia") mundoShowStory();
  else if(act === "musica"){ mundoToggleMusic(); mundoShowPause(); }
  else if(act === "completa"){ mundoToggleFullscreen(); }
  else if(act === "salir"){ mundoHideOverlay(); mundoStopMusic(); goBack(); }
}
function mundoShowPause(){
  if(mundoDlg) return;
  mundoOverlayCard(
    '<div class="star">★</div><h2>Menú del juego</h2>' +
    '<p style="text-align:center">Misión: ' + esc(mundoObjective()) + '<br>' +
    'Sellos ' + mundoSellos() + '/5 · Equipo ' + MUNDO.items.length + '/7 · Puntos ' + MUNDO.points +
    ' · Vida ' + MUNDO.hp + '/' + MUNDO.maxHp + '</p>' + mundoRpgStatsHTML() +
    '<div class="mundo-menu">' +
      '<button type="button" data-mact="seguir"><b>▶</b>Seguir jugando</button>' +
      '<button type="button" data-mact="misiones"><b>★</b>Misiones</button>' +
      '<button type="button" data-mact="equipo"><b>▣</b>Equipo y objetos</button>' +
      '<button type="button" data-mact="historia"><b>✦</b>Historia del centro</button>' +
      '<button type="button" data-mact="musica"><b>♪</b>Música: ' + (MUNDO.musicOn ? "sí" : "no") + '</button>' +
      '<button type="button" data-mact="completa"><b>⛶</b>Pantalla completa</button>' +
      '<button type="button" data-mact="salir"><b>✕</b>Salir a Minijuegos</button>' +
    '</div>');
}
function mundoShowMissions(){
  if(mundoDlg) return;
  var items = MUNDO_MISSION_LIST.map(function(t, i){
    var cls = i < MUNDO.quest ? "done" : (i === MUNDO.quest ? "now" : "");
    var box = i < MUNDO.quest ? "✓" : (i === MUNDO.quest ? "★" : "");
    return '<li class="' + cls + '"><span class="box">' + box + '</span><span>' + esc(t) + '</span></li>';
  }).join("");
  mundoOverlayCard(
    '<h2>Misiones</h2><p style="text-align:center">Ahora: <b style="color:#ffd54f">' +
    esc(mundoObjective()) + '</b></p>' +
    '<ul class="mundo-missions">' + items + '</ul>' + mundoEncargosHTML() + mundoBadgesHTML() +
    '<div class="mundo-menu"><button type="button" data-mact="seguir"><b>▶</b>Seguir jugando</button>' +
    '<button type="button" data-mact="menu"><b>☰</b>Volver al menú</button></div>');
  var list = mundoEls.overlay.querySelector(".mundo-missions");
  var now = mundoEls.overlay.querySelector(".mundo-missions li.now");
  if(list && now) list.scrollTop = Math.max(0, now.offsetTop - list.offsetTop - 70);
}
function mundoShowItems(){
  if(mundoDlg) return;
  var items = MUNDO_ITEMS.map(function(it){
    var have = mundoItemHave(it);
    return '<div class="mundo-item' + (have ? "" : " missing") + '">' +
      '<img src="' + it.img + '" alt="' + esc(it.name) + ' pixel art">' +
      '<b>' + esc(it.name) + (have ? "" : "<br>(en un cofre)") + '</b></div>';
  }).join("");
  mundoOverlayCard(
    '<h2>Equipo y objetos</h2><p style="text-align:center">Tu equipo de Vigía: ' +
    MUNDO.items.length + '/7 piezas y ' + mundoSellos() + '/5 sellos.</p>' +
    '<div class="mundo-items">' + items + '</div>' + mundoRpgStatsHTML() + mundoBadgesHTML() +
    '<div class="mundo-menu"><button type="button" data-mact="seguir"><b>▶</b>Seguir jugando</button>' +
    '<button type="button" data-mact="menu"><b>☰</b>Volver al menú</button></div>');
}
function mundoShowStory(){
  if(mundoDlg) return;
  var chapters = MUNDO_STORY.map(function(ch){
    var unlocked = MUNDO.quest >= ch.at;
    return '<div class="' + (unlocked ? "" : "locked") + '"><b>' + esc(ch.title) + '</b><p>' +
      (unlocked ? esc(ch.text) : "Sigue avanzando para descubrir este capítulo…") + '</p></div>';
  }).join("");
  mundoOverlayCard(
    '<h2>Historia del centro</h2><div class="mundo-story">' + chapters + '</div>' +
    '<div class="mundo-menu"><button type="button" data-mact="seguir"><b>▶</b>Seguir jugando</button>' +
    '<button type="button" data-mact="menu"><b>☰</b>Volver al menú</button></div>');
}
function mundoToggleFullscreen(){
  var stage = mundoEls && mundoEls.stage;
  try{
    if(document.fullscreenElement){
      document.exitFullscreen();
    } else if(stage && stage.requestFullscreen){
      var p = stage.requestFullscreen();
      if(p && p.catch) p.catch(function(){ mundoToast("Este navegador no deja pantalla completa aquí"); });
    } else {
      mundoToast("Este navegador no deja pantalla completa aquí");
    }
  }catch(e){
    mundoToast("Este navegador no deja pantalla completa aquí");
  }
  setTimeout(function(){ mundoSizeCanvas(); }, 350);
}
document.addEventListener("fullscreenchange", function(){
  if(view === "mundo") setTimeout(function(){ mundoSizeCanvas(); }, 60);
});
