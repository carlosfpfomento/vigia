/* js/minijuegos/menu.js + js/secciones/test-menu.js
   ---- Minijuegos y Tipo test: mismo panel unificado ---- */
function renderJuegos(){
  setHead("Minijuegos", screenMode.desc);
  renderGeneric(screenMode.options.map(function(o){ return o.lvl; }), function(o){
    if(o.t === "Esquiva las cajas"){ view = "juego"; playSound("drill"); buzz(14); renderView(true); }
    else if(o.t === "DEA contrarreloj"){ miniKind = "dea"; view = "minijuego"; playSound("alarm"); buzz(16); renderView(true); }
    else if(o.t === "Memoria de señales"){ miniKind = "memoria"; view = "minijuego"; playSound("beep"); buzz(14); renderView(true); }
    else if(o.t === "Heimlich por ritmo"){ miniKind = "heimlich"; view = "minijuego"; playSound("horn"); buzz(16); renderView(true); }
    else if(o.t === "Jefe final"){ view = "boss"; BOSS = null; playSound("horn"); buzz(20); renderView(true); }
    else if(o.t === "Mundo VIGÍA"){ view = "mundo"; playSound("success"); buzz(18); renderView(true); }
    else startTutorial("Entrena en la obra", entrenaChapters);
  });
  setOpt(0, false);
}
function renderTest(){
  setHead("Tipo test", screenMode.desc);
  renderGeneric(["Todos los modos dentro"], function(){
    view = "testflow"; testPhase = "mode"; playSound("beep"); buzz(14); renderView(true);
  });
  setOpt(0, false);
}


