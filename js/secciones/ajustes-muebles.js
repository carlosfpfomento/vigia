/* js/secciones/ajustes-muebles.js
   ---- Muebles pixel art: carrusel circular pseudo-3D ---- */
var FURNITURE = [
  {name:"Silla", pal:{W:"#8d5a2b",w:"#c98a4b",C:"#00b39b",c:"#00796b"}, map:[
    "......WWWWWWWW......",
    "......WwwwwwwW......",
    "......Ww....wW......",
    "......Ww....wW......",
    "......WwwwwwwW......",
    "......Ww....wW......",
    "......Ww....wW......",
    "....WWWWWWWWWWWW....",
    "...WCCCCCCCCCCCCW...",
    "...WCccccccccccCW...",
    "....WWWWWWWWWWWW....",
    ".....WW......WW.....",
    ".....Ww......wW.....",
    ".....Ww......wW.....",
    ".....Ww......wW.....",
    ".....Ww......wW.....",
    "....WWW......WWW...."]},
  {name:"Mesa", pal:{W:"#8d5a2b",w:"#c98a4b",G:"#43a047",g:"#81c784",B:"#5e35b1",b:"#9575cd",K:"#5d4037"}, map:[
    ".........GG.........",
    "........GggG........",
    "...GG....GG....GG...",
    "....GG..GGGG..GG....",
    ".........BB.........",
    "........BbbB........",
    "........BBBB........",
    "..WWWWWWWWWWWWWWWW..",
    ".WwwwwwwwwwwwwwwwwW.",
    "..WWWWWWWWWWWWWWWW..",
    "....WW..........WW..",
    "....Ww...KKKK...wW..",
    "....Ww...K..K...wW..",
    "....Ww...KKKK...wW..",
    "....Ww..........wW..",
    "....Ww..........wW..",
    "...WWW..........WWW."]},
  {name:"Sofá", pal:{T:"#7b4dff",t:"#9575cd",C:"#b39ddb",K:"#311b92"}, map:[
    "....TTTTTTTTTTTTTTTT....",
    "..TTttttttttttttttttTT..",
    "..Tt..TTTT....TTTT..tT..",
    "..Tt..TttT....TttT..tT..",
    "..Tt..TTTT....TTTT..tT..",
    "..TTTTTTTTTTTTTTTTTTTT..",
    ".TTTTTTTTTTTTTTTTTTTTTT.",
    ".TtCCCCCCCCCC..CCCCCCCtT.",
    ".TtCCCCCCCCCC..CCCCCCCtT.",
    ".TTTTTTTTTTTTTTTTTTTTTT.",
    "..TTTTTTTTTTTTTTTTTTTT..",
    "....KK..............KK..",
    "...KKK..............KKK."]},
  {name:"Lámpara", pal:{Y:"#ffd54f",y:"#fff59d",K:"#37474f"}, map:[
    ".......YYYYYY.......",
    "......YYYYYYYY......",
    ".....YYyYYYYyYY.....",
    "....YYYYYYYYYYYY....",
    "...YYYYYYYYYYYYYY...",
    "..KKKKKKKKKKKKKKKK..",
    ".........KK.........",
    "..y......KK......y..",
    ".........KK.........",
    "....y....KK....y....",
    ".........KK.........",
    ".........KK.........",
    ".......KKKKKK.......",
    ".....KKKKKKKKKK.....",
    "....KKKKKKKKKKKK...."]},
  {name:"Estantería", pal:{W:"#8d5a2b",w:"#c98a4b",R:"#e4002b",G:"#43a047",B:"#2196f3",Y:"#ffb300",P:"#ab47bc"}, map:[
    "..WWWWWWWWWWWWWWWW..",
    "..W.RR.GG.BB.YY..W..",
    "..W.RR.GG.BB.YY..W..",
    "..W.RR.GG.BB.YY..W..",
    "..WWWWWWWWWWWWWWWW..",
    "..W...GGG..RRR...W..",
    "..W...GGG..RRR.PPW..",
    "..W...GGG..RRR.PPW..",
    "..WWWWWWWWWWWWWWWW..",
    "..W.BB..YYY..GG..W..",
    "..W.BB..YYY..GG..W..",
    "..W.BB..YYY..GG..W..",
    "..WWWWWWWWWWWWWWWW..",
    "..WW............WW.."]},
  {name:"Cama", pal:{W:"#8d5a2b",w:"#c98a4b",P:"#ffffff",p:"#e3ecfa",B:"#2196f3",b:"#64b5f6",K:"#5d4037"}, map:[
    "..WW........................",
    "..Ww........................",
    "..Ww...PPPPPP...............",
    "..Ww..PPPPPPPP..BBBBBBBBBB..",
    "..Ww..PppppppP.BbbbbbbbbbB..",
    "..Ww...PPPPPP..BBBBBBBBBBB..",
    "..WWWWWWWWWWWWBBBBBBBBBBBB..",
    "..WwwwwwwwwwwwwwwwwwwwwwwW..",
    "..WWWWWWWWWWWWWWWWWWWWWWWW..",
    "...KK....................KK."]}
];
var furnIndex = 0, furnAngle = 0, furnAuto = false, furnRAF = null, furnDir = 0;
function pixelSVG(f){
  var w = 0;
  f.map.forEach(function(r){ w = Math.max(w, r.length); });
  var rects = "";
  f.map.forEach(function(row, y){
    for(var x = 0; x < row.length; x++){
      var c = f.pal[row[x]];
      if(c) rects += '<rect x="' + x + '" y="' + y + '" width="1.02" height="1.02" fill="' + c + '"/>';
    }
  });
  return '<svg viewBox="0 0 ' + w + ' ' + f.map.length + '" aria-hidden="true">' + rects + '</svg>';
}
function furnViewLabel(){
  var a = ((furnAngle % 360) + 360) % 360;
  if(a < 35 || a > 325) return "Vista frontal";
  if(a > 145 && a < 215) return "Vista trasera";
  return (a < 180) ? "Vista lateral derecha" : "Vista lateral izquierda";
}
function furnApply(){
  var el = document.getElementById("furn3d");
  if(!el) return;
  el.style.transform = "rotateX(4deg) rotateY(" + furnAngle + "deg)";
  el.style.filter = "brightness(" + (1 - Math.abs(Math.sin(furnAngle * Math.PI / 180)) * 0.32) + ")";
  var shade = document.getElementById("furnShade");
  if(shade) shade.style.opacity = Math.abs(Math.sin(furnAngle * Math.PI / 180)) * 0.85;
  var lab = document.getElementById("furnView");
  if(lab) lab.textContent = furnViewLabel() + " · " + (furnIndex + 1) + " de " + FURNITURE.length;
}
function furnRotate(delta){
  furnAngle += delta;
  var el = document.getElementById("furn3d");
  if(el) el.style.transition = "transform .25s ease";
  furnApply();
}
function furnChange(dir){
  furnIndex = (furnIndex + dir + FURNITURE.length) % FURNITURE.length;
  furnAngle = 0; furnDir = dir;
  playSound(dir > 0 ? "saw" : "clang"); buzz(12);
  renderMuebles();
  var first = document.getElementById("furnNext");
  if(first) first.focus({preventScroll:true});
}
function furnAutoLoop(){
  if(!furnAuto || view !== "muebles"){ furnRAF = null; return; }
  furnAngle += 0.7;
  furnApply();
  furnRAF = requestAnimationFrame(furnAutoLoop);
}
function renderMuebles(){
  optEls = []; optIndex = 0;
  setHead("Muebles", "Desliza para cambiar y arrastra para girar en 3D.");
  optsEl.className = "opts opts-muebles";
  var f = FURNITURE[furnIndex];
  var prev = FURNITURE[(furnIndex - 1 + FURNITURE.length) % FURNITURE.length];
  var next = FURNITURE[(furnIndex + 1) % FURNITURE.length];
  var dots = FURNITURE.map(function(_, i){
    return '<i class="' + (i === furnIndex ? "on" : "") + '"></i>';
  }).join("");
  optsEl.innerHTML =
    '<div class="furn-stage" id="furnStage" role="img" aria-label="Mueble pixel art: ' + esc(f.name) + '">' +
      '<button type="button" class="furn-peek left" id="furnPeekPrev" aria-label="Anterior: ' + esc(prev.name) + '">' + pixelSVG(prev) + '</button>' +
      '<div class="furn-spin' + (furnDir > 0 ? " from-next" : furnDir < 0 ? " from-prev" : "") + '">' +
        '<div class="furn-3d" id="furn3d">' +
          '<div class="furn-layer" style="transform:translateZ(-16px)">' + pixelSVG(f) + '</div>' +
          '<div class="furn-layer" style="transform:translateZ(-8px)">' + pixelSVG(f) + '</div>' +
          pixelSVG(f) +
          '<div class="furn-shade" id="furnShade"></div>' +
        '</div></div>' +
      '<button type="button" class="furn-peek right" id="furnPeekNext" aria-label="Siguiente: ' + esc(next.name) + '">' + pixelSVG(next) + '</button>' +
    '</div>' +
    '<div class="furn-name"><b>' + esc(f.name) + '</b><span id="furnView"></span>' +
      '<div class="furn-dots">' + dots + '</div></div>' +
    '<div class="furn-controls">' +
      '<button type="button" id="furnPrev">‹ Anterior</button>' +
      '<button type="button" id="furnAuto" class="' + (furnAuto ? "on" : "") + '">' + (furnAuto ? "❚❚ Parar giro" : "↻ Gira solo") + '</button>' +
      '<button type="button" id="furnFront">Frontal</button>' +
      '<button type="button" id="furnNext">Siguiente ›</button>' +
    '</div>' +
    '<p class="furn-hint">Desliza rápido: cambiar · arrastra: girar · ← → en PC</p>' + galleryTabsHTML("muebles");
  furnDir = 0;
  furnApply();
  var stage = document.getElementById("furnStage");
  var drag = null;
  stage.addEventListener("pointerdown", function(e){
    drag = {x:e.clientX, t:Date.now(), angle:furnAngle, moved:false};
    var el = document.getElementById("furn3d");
    if(el) el.style.transition = "none";
    try{ stage.setPointerCapture(e.pointerId); }catch(err){}
  });
  stage.addEventListener("pointermove", function(e){
    if(!drag) return;
    var dx = e.clientX - drag.x;
    if(Math.abs(dx) > 4) drag.moved = true;
    furnAngle = drag.angle + dx * 0.55;
    furnApply();
  });
  function endDrag(e){
    if(!drag) return;
    var dx = e.clientX - drag.x, dt = Date.now() - drag.t;
    drag = null;
    if(dt < 380 && Math.abs(dx) > 64){ furnChange(dx < 0 ? 1 : -1); return; }
    var el = document.getElementById("furn3d");
    if(el) el.style.transition = "transform .2s ease";
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", function(){ drag = null; });
  document.getElementById("furnPrev").addEventListener("click", function(){ furnChange(-1); });
  document.getElementById("furnNext").addEventListener("click", function(){ furnChange(1); });
  document.getElementById("furnPeekPrev").addEventListener("click", function(){ furnChange(-1); });
  document.getElementById("furnPeekNext").addEventListener("click", function(){ furnChange(1); });
  document.getElementById("furnFront").addEventListener("click", function(){
    furnAngle = 0;
    var el = document.getElementById("furn3d");
    if(el) el.style.transition = "transform .45s ease";
    furnApply(); playSound("tap");
  });
  var autoBtn = document.getElementById("furnAuto");
  autoBtn.addEventListener("click", function(){
    furnAuto = !furnAuto;
    autoBtn.textContent = furnAuto ? "❚❚ Parar giro" : "↻ Gira solo";
    autoBtn.classList.toggle("on", furnAuto);
    playSound("drill"); buzz(10);
    if(furnAuto && !furnRAF) furnRAF = requestAnimationFrame(furnAutoLoop);
  });
  [["furnPrev","Anterior","Mueble anterior del carrusel circular."],
   ["furnAuto","Giro automático","El mueble gira solo en pseudo-3D."],
   ["furnFront","Vista frontal","Vuelve a mirar el mueble de frente."],
   ["furnNext","Siguiente","Siguiente mueble del carrusel circular."]].forEach(function(cfg){
    var el = document.getElementById(cfg[0]);
    el.dataset.title = cfg[1]; el.dataset.desc = cfg[2];
    registerOpt(el);
  });
  wireGalleryTabs();
  setOpt(3, false);
  if(furnAuto && !furnRAF) furnRAF = requestAnimationFrame(furnAutoLoop);
}


