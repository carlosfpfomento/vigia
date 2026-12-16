
var animTimer = null, animTimeout = null, animPlaying = true, rhythmOn = true;
function stopAnimTimers(){
  if(typeof furnRAF !== "undefined" && furnRAF){ cancelAnimationFrame(furnRAF); furnRAF = null; }
  if(animTimer){ clearInterval(animTimer); animTimer = null; }
  if(animTimeout){ clearTimeout(animTimeout); animTimeout = null; }
  if(typeof gameTimer !== "undefined" && gameTimer){ clearInterval(gameTimer); gameTimer = null; }
  if(typeof vitalTimer !== "undefined" && vitalTimer){ clearInterval(vitalTimer); vitalTimer = null; }
  if(typeof dodgeTimer !== "undefined" && dodgeTimer){ clearInterval(dodgeTimer); dodgeTimer = null; }
  if(typeof testTimer !== "undefined" && testTimer){ clearInterval(testTimer); testTimer = null; }
  if(typeof bossTimer !== "undefined" && bossTimer){ clearInterval(bossTimer); bossTimer = null; }
  if(typeof mundoRAF !== "undefined" && mundoRAF){ cancelAnimationFrame(mundoRAF); mundoRAF = null; }
  if(typeof mundoResize !== "undefined" && mundoResize){ window.removeEventListener("resize", mundoResize); mundoResize = null; }
  if(typeof MUNDO !== "undefined" && MUNDO){ MUNDO.keys = {}; }
  if(typeof mundoStopMusic === "function" && view !== "mundo") mundoStopMusic();
}
var ANIM_CFG = {
  bebe:{bpm:120, depth:8,  torso:236, head:62, cloth:"#ff8fab", clothD:"#e56b8c", hair:"#3a2a4d", label:"2 dedos · unos 4 cm", technique:"2 dedos en el centro del pecho"},
  nino:{bpm:115, depth:12, torso:326, head:56, cloth:"#00b39b", clothD:"#00796b", hair:"#3a2a4d", label:"1 mano · unos 5 cm", technique:"1 mano, talón de la palma"},
  adolescente:{bpm:110, depth:16, torso:364, head:54, cloth:"#ffb300", clothD:"#e65100", hair:"#14141f", label:"2 manos · 5-6 cm", technique:"2 manos entrelazadas"},
  adulto:{bpm:110, depth:17, torso:402, head:55, cloth:"#7b4dff", clothD:"#45209e", hair:"#3a2a4d", label:"2 manos · 5-6 cm", technique:"2 manos entrelazadas"},
  mayor:{bpm:105, depth:15, torso:382, head:54, cloth:"#546e7a", clothD:"#37474f", hair:"#cfd8dc", label:"2 manos · 5-6 cm", technique:"2 manos entrelazadas"}
};
function sceneDefs(){
  return '<defs>' +
    '<linearGradient id="skinG" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#f8cb9e"/><stop offset=".55" stop-color="#f0ae76"/><stop offset="1" stop-color="#dd8f57"/></linearGradient>' +
    '<linearGradient id="skinG2" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#eeb384"/><stop offset=".55" stop-color="#e29a61"/><stop offset="1" stop-color="#c97c46"/></linearGradient>' +
    '<linearGradient id="matG" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#2e7f8f"/><stop offset="1" stop-color="#175263"/></linearGradient>' +
    '<radialGradient id="floorG" cx=".5" cy=".32" r=".95">' +
      '<stop offset="0" stop-color="#4a368c"/><stop offset="1" stop-color="#1d1145"/></radialGradient>' +
    '</defs>';
}
function fingerSVG(x, y, len, w, ang, grad){
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + ang + ')">' +
    '<rect x="' + (-w/2) + '" y="' + (-len) + '" width="' + w + '" height="' + len + '" rx="' + (w/2) + '" fill="url(#' + grad + ')" stroke="rgba(122,66,32,.45)" stroke-width="1.6"/>' +
    '<path d="M' + (w*0.16) + ' ' + (-len + 4) + 'v' + (len - 12) + '" stroke="rgba(255,255,255,.4)" stroke-width="' + (w*0.22) + '" stroke-linecap="round"/>' +
    '<ellipse cx="0" cy="' + (-len + w*0.52) + '" rx="' + (w*0.3) + '" ry="' + (w*0.42) + '" fill="#fbe3d3" stroke="rgba(180,110,80,.55)" stroke-width="1.2"/>' +
    '<path d="M' + (-w*0.34) + ' ' + (-len*0.62) + 'q' + (w*0.34) + ' ' + (w*0.2) + ' ' + (w*0.68) + ' 0' +
    'M' + (-w*0.34) + ' ' + (-len*0.36) + 'q' + (w*0.34) + ' ' + (w*0.2) + ' ' + (w*0.68) + ' 0" ' +
    'stroke="rgba(146,82,44,.55)" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>';
}
function handSVG(cx, cy, scale, rot, thumbSide, grad, curl){
  var g = grad || "skinG";
  var fingers = [[-34,60,-9],[-12,76,-3],[11,72,3],[33,54,10]].map(function(f){
    return fingerSVG(f[0], -30, curl ? f[1]*0.72 : f[1], 19, f[2], g);
  }).join("");
  return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ') scale(' + scale + ')">' +
    fingerSVG(thumbSide*47, 14, 54, 21, thumbSide*54, g) +
    fingers +
    '<path d="M-46 42C-52 8-46-24-28-36h56c18 12 24 44 18 78-4 18-24 28-46 28s-42-10-46-28z" ' +
      'fill="url(#' + g + ')" stroke="rgba(122,66,32,.5)" stroke-width="2"/>' +
    '<ellipse cx="' + (thumbSide*-22) + '" cy="34" rx="24" ry="30" fill="rgba(255,255,255,.20)"/>' +
    '<path d="M-34-32q8-7 16 0M-12-36q8-7 16 0M10-36q8-7 16 0M30-30q7-6 14 0" ' +
      'stroke="rgba(146,82,44,.6)" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M-30 2q26 16 58 4M-26 30q24 12 50 2" stroke="rgba(146,82,44,.42)" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M-24 58h48l4 34h-56z" fill="url(#' + g + ')" stroke="rgba(122,66,32,.45)" stroke-width="2"/></g>';
}
function forearmSVG(x1, y1, x2, y2, w, sleeve){
  var dx = x2-x1, dy = y2-y1, len = Math.sqrt(dx*dx+dy*dy), nx = -dy/len, ny = dx/len;
  var a=[x1+nx*w/2,y1+ny*w/2], b=[x1-nx*w/2,y1-ny*w/2], c=[x2-nx*w*0.36,y2-ny*w*0.36], d=[x2+nx*w*0.36,y2+ny*w*0.36];
  var sx = x1+dx*0.22, sy = y1+dy*0.22;
  var sa=[sx+nx*w*0.56,sy+ny*w*0.56], sb=[sx-nx*w*0.56,sy-ny*w*0.56];
  function pt(q){ return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }
  return '<path d="M'+pt(a)+'L'+pt(d)+'L'+pt(c)+'L'+pt(b)+'Z" fill="url(#skinG)" stroke="rgba(122,66,32,.45)" stroke-width="2"/>' +
    '<path d="M'+pt(a)+'L'+pt(sa)+'L'+pt(sb)+'L'+pt(b)+'Z" fill="' + sleeve + '"/>' +
    '<path d="M'+pt(sa)+'L'+pt(sb)+'" stroke="rgba(0,0,0,.35)" stroke-width="7"/>' +
    '<path d="M'+(x1+dx*0.3+nx*w*0.18).toFixed(1)+' '+(y1+dy*0.3+ny*w*0.18).toFixed(1)+
      'L'+(x2-nx*w*0.05).toFixed(1)+' '+(y2-ny*w*0.05).toFixed(1)+
      '" stroke="rgba(255,255,255,.35)" stroke-width="' + (w*0.2) + '" stroke-linecap="round"/>';
}
function torsoScene(kind, showTarget){
  var cfg = ANIM_CFG[kind], cx = 320, tw = cfg.torso, x = cx - tw/2;
  var headY = kind === "bebe" ? 96 : 88, r = cfg.head;
  var shY = headY + r + 26;
  var grey = kind === "mayor";
  return sceneDefs() +
    '<rect width="640" height="440" fill="url(#floorG)"/>' +
    '<path d="M40 440L150 150h340l110 290z" fill="url(#matG)" opacity=".92"/>' +
    '<path d="M40 440L150 150h340l110 290" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="4"/>' +
    '<ellipse cx="320" cy="420" rx="250" ry="26" fill="rgba(0,0,0,.38)"/>' +
    /* brazos de la persona a los lados */
    '<path d="M'+(x+16)+' '+(shY+18)+'c-34 60-40 140-30 220l52 6c-4-78 2-150 16-206z" fill="'+cfg.clothD+'"/>' +
    '<path d="M'+(x+tw-16)+' '+(shY+18)+'c34 60 40 140 30 220l-52 6c4-78-2-150-16-206z" fill="'+cfg.clothD+'"/>' +
    '<ellipse cx="'+(x-8)+'" cy="414" rx="27" ry="20" fill="url(#skinG2)"/>' +
    '<ellipse cx="'+(x+tw+8)+'" cy="414" rx="27" ry="20" fill="url(#skinG2)"/>' +
    /* torso con camiseta y sombreado */
    '<path d="M'+x+' 440c0-120 6-'+(440-shY-70)+' 34-'+(440-shY-6)+' 22-26 58-38 '+(tw/2-34)+'-38s'+(tw/2-56)+' 12 '+(tw/2-34)+' 38c28 58 34 158 34 244z" fill="'+cfg.cloth+'"/>' +
    '<path d="M'+x+' 440c0-120 6-'+(440-shY-70)+' 34-'+(440-shY-6)+' 12-14 28-24 48-30-16 96-18 190-12 276z" fill="rgba(255,255,255,.20)"/>' +
    '<path d="M'+(x+tw)+' 440c0-120-6-'+(440-shY-70)+'-34-'+(440-shY-6)+'-12-14-28-24-48-30 16 96 18 190 12 276z" fill="rgba(0,0,0,.20)"/>' +
    '<path d="M'+(cx-52)+' '+(shY+2)+'q52 44 104 0l-14 30q-38 26-76 0z" fill="'+cfg.clothD+'"/>' +
    '<path d="M'+(cx-58)+' '+(shY+66)+'q58 26 116 0M'+(cx-88)+' 356q88 30 176 0M'+(cx-70)+' 402q70 24 140 0" ' +
      'stroke="rgba(0,0,0,.16)" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    /* cuello y cabeza */
    '<rect x="'+(cx-24)+'" y="'+(headY+r-26)+'" width="48" height="52" rx="18" fill="url(#skinG2)"/>' +
    '<ellipse cx="'+(cx-r+2)+'" cy="'+headY+'" rx="13" ry="19" fill="url(#skinG)"/>' +
    '<ellipse cx="'+(cx+r-2)+'" cy="'+headY+'" rx="13" ry="19" fill="url(#skinG)"/>' +
    '<circle cx="'+cx+'" cy="'+headY+'" r="'+r+'" fill="url(#skinG)"/>' +
    '<path d="M'+(cx-r)+' '+(headY-2)+'a'+r+' '+(r*1.02)+' 0 0 1 '+(r*2)+' 0l-4-'+(r*0.34)+'q-'+(r*0.5)+' -'+(r*0.3)+' -'+r+' -'+(r*0.3)+'q-'+(r*0.5)+' 0 -'+(r*0.96)+' '+(r*0.3)+'z" fill="'+cfg.hair+'"/>' +
    (kind==="bebe" ? '<path d="M'+cx+' '+(headY-r+4)+'c2-16 22-18 26-4" fill="none" stroke="'+cfg.hair+'" stroke-width="7" stroke-linecap="round"/>' : '') +
    (grey ? '<circle cx="'+(cx+r*0.72)+'" cy="'+(headY-r*0.72)+'" r="17" fill="#cfd8dc"/>' : '') +
    '<path d="M'+(cx-r*0.52)+' '+(headY+2)+'q'+(r*0.2)+' '+(r*0.16)+' '+(r*0.4)+' 0M'+(cx+r*0.12)+' '+(headY+2)+'q'+(r*0.2)+' '+(r*0.16)+' '+(r*0.4)+' 0" ' +
      'stroke="#4a2c20" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M'+cx+' '+(headY+8)+'q7 14-2 22" stroke="rgba(146,82,44,.7)" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="'+cx+'" cy="'+(headY+r*0.62)+'" rx="'+(r*0.17)+'" ry="'+(r*0.12)+'" fill="#a34a3e"/>' +
    '<circle cx="'+(cx-r*0.62)+'" cy="'+(headY+r*0.36)+'" r="'+(r*0.18)+'" fill="#ff9d8a" opacity=".55"/>' +
    '<circle cx="'+(cx+r*0.62)+'" cy="'+(headY+r*0.36)+'" r="'+(r*0.18)+'" fill="#ff9d8a" opacity=".55"/>' +
    (grey ? '<path d="M'+(cx-r*0.55)+' '+(headY-r*0.3)+'h'+(r*0.42)+'M'+(cx+r*0.13)+' '+(headY-r*0.3)+'h'+(r*0.42)+'" stroke="#eceff1" stroke-width="6" stroke-linecap="round"/>' : '') +
    (showTarget ?
      '<g class="chest-sink"><ellipse cx="320" cy="274" rx="86" ry="58" fill="rgba(255,255,255,.26)"/>' +
      '<circle cx="320" cy="274" r="62" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".95"/>' +
      '<circle cx="320" cy="274" r="7" fill="#e4002b" stroke="#fff" stroke-width="3"/></g>' +
      '<ellipse class="hand-shadow" cx="320" cy="314" rx="86" ry="30" fill="#000" opacity=".34"/>'
      : '');
}
function handsScene(kind){
  if(kind === "bebe"){
    return '<g class="press-hands">' +
      forearmSVG(560, 452, 408, 356, 66, "#263238") +
      /* mano con índice y corazón extendidos; anular y meñique recogidos */
      '<ellipse cx="402" cy="342" rx="52" ry="44" fill="url(#skinG)" stroke="rgba(122,66,32,.5)" stroke-width="2" transform="rotate(32 402 342)"/>' +
      '<circle cx="438" cy="314" r="19" fill="url(#skinG2)" stroke="rgba(122,66,32,.45)" stroke-width="2"/>' +
      '<circle cx="458" cy="342" r="16" fill="url(#skinG2)" stroke="rgba(122,66,32,.45)" stroke-width="2"/>' +
      fingerSVG(372, 368, 58, 21, 58, "skinG") +
      fingerSVG(304, 272, 108, 21, 138, "skinG") +
      fingerSVG(332, 266, 112, 21, 146, "skinG") +
      '</g>';
  }
  if(kind === "nino"){
    return '<g class="press-hands">' +
      forearmSVG(84, 452, 292, 360, 68, "#263238") +
      handSVG(320, 282, 1.08, -7, -1, "skinG", false) +
      '</g>' +
      /* la otra mano, apoyada en el suelo: se ve que solo comprime una */
      forearmSVG(596, 452, 520, 398, 58, "#263238") +
      handSVG(508, 384, 0.82, 78, 1, "skinG2", false);
  }
  return '<g class="press-hands">' +
    forearmSVG(58, 452, 282, 366, 72, "#263238") +
    forearmSVG(582, 452, 358, 366, 72, "#37474f") +
    handSVG(320, 296, 1.1, -11, -1, "skinG2", false) +
    handSVG(320, 264, 1.06, 13, 1, "skinG", true) +
    /* puntas de la mano de abajo entre los dedos de la de arriba: entrelazados */
    fingerSVG(282, 220, 34, 16, -16, "skinG2") +
    fingerSVG(308, 212, 36, 16, -5, "skinG2") +
    fingerSVG(334, 212, 36, 16, 6, "skinG2") +
    fingerSVG(358, 220, 32, 16, 17, "skinG2") +
    '</g>';
}
function rcpAnimHTML(p){
  var cfg = ANIM_CFG[p.id];
  var beat = (60 / cfg.bpm).toFixed(3);
  return '<div class="animstage playing" id="animStage" style="--beat:' + beat + 's;--depth:' + cfg.depth + 'px">' +
    '<svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animación de compresiones en ' +
      esc(p.t.toLowerCase()) + ': ' + esc(cfg.technique) + ', ' + esc(cfg.label) + '">' +
    torsoScene(p.id, true) + handsScene(p.id) + '</svg>' +
    '<div class="warn">Práctica educativa. En una emergencia real, llama al 112.</div></div>' +
    '<div class="anim-meta"><span>' + esc(cfg.technique) + '</span>' +
    '<span>Profundidad <b>' + esc(cfg.label.split("·")[1].trim()) + '</b></span>' +
    '<span>Ritmo <b>' + cfg.bpm + '/min</b></span>' +
    '<span class="count-chip" id="animCount">Compresión <b>0</b></span></div>' +
    '<div class="animcontrols">' +
    '<button type="button" id="animPlay" class="on">❚❚ Pausar</button>' +
    '<button type="button" id="animRhythm" class="on">♪ Ritmo ' + cfg.bpm + '/min</button></div>';
}
function padSVG(x, y, rot, cls){
  return '<g class="' + cls + '"><g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
    '<rect x="-46" y="-36" width="92" height="72" rx="16" fill="#fff" stroke="#e64a19" stroke-width="6"/>' +
    '<rect x="-32" y="-23" width="64" height="46" rx="10" fill="#ffe0b2"/>' +
    '<path d="M8-24L-14 8h13l-7 20 24-34H3z" fill="#e64a19"/></g></g>';
}
function deaAnimHTML(){
  return '<div class="animstage playing" id="animStage" style="--beat:.545s;--depth:0px">' +
    '<svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animación del DEA: encender, pegar los parches en el pecho, apartarse sin tocar y descarga">' +
    torsoScene("adulto", false) +
    '<path d="M150 356C190 300 205 258 228 214M158 372c96-6 190-22 252-48" fill="none" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/>' +
    padSVG(238, 202, -12, "dea-pad1") +
    padSVG(432, 306, 14, "dea-pad2") +
    /* aparato DEA con pantalla, botón verde y altavoz */
    '<g><path d="M58 300a52 34 0 0 1 104 0" fill="none" stroke="#263238" stroke-width="14"/>' +
    '<rect x="28" y="296" width="164" height="124" rx="20" fill="#ff7043" stroke="#bf360c" stroke-width="5"/>' +
    '<rect x="28" y="296" width="164" height="34" rx="17" fill="#e64a19"/>' +
    '<rect x="46" y="342" width="86" height="58" rx="9" fill="#102027"/>' +
    '<path d="M52 372h16l6-14 10 26 7-12h35" fill="none" stroke="#7dffbe" stroke-width="4" stroke-linejoin="round"/>' +
    '<circle class="dea-light" cx="158" cy="356" r="15" fill="#00c853" stroke="#fff" stroke-width="4"/>' +
    '<path d="M158 347v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
    '<circle cx="146" cy="392" r="4" fill="#7a2400"/><circle cx="160" cy="392" r="4" fill="#7a2400"/><circle cx="174" cy="392" r="4" fill="#7a2400"/>' +
    '<path d="M66 314l-12 18h11l-6 14 20-22H68z" fill="#fff"/></g>' +
    /* manos levantadas: no tocar durante el análisis y la descarga */
    '<g class="dea-warn" opacity="0">' +
      forearmSVG(30, -20, 92, 96, 52, "#263238") + handSVG(100, 118, 0.8, -14, -1, "skinG", false) +
      forearmSVG(610, -20, 548, 96, 52, "#37474f") + handSVG(540, 118, 0.8, 14, 1, "skinG", false) +
      '<path d="M320 26l42 72h-84z" fill="#ffd54f" stroke="#14141f" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M320 52v24" stroke="#14141f" stroke-width="8" stroke-linecap="round"/><circle cx="320" cy="87" r="5.5" fill="#14141f"/></g>' +
    '<path class="dea-flash" opacity="0" d="M336 150l20 52 56-12-38 44 46 32-58 6 12 56-40-44-40 44 12-56-58-6 46-32-38-44 56 12z" fill="#fff59d" stroke="#ffb300" stroke-width="4" stroke-linejoin="round"/>' +
    '</svg>' +
    '<div class="warn">Práctica educativa. En una emergencia real, llama al 112 y sigue las órdenes del DEA.</div></div>' +
    '<div class="dea-caps"><span>1 · Encender</span><span>2 · Parches</span><span>3 · ¡Apartarse!</span><span>4 · Descarga</span></div>' +
    '<div class="animcontrols"><button type="button" id="animPlay" class="on">❚❚ Pausar</button>' +
    '<button type="button" id="animRhythm" class="on">♪ Sonido</button></div>';
}
function chokeAnimHTML(){
  return '<div class="animstage playing" id="animStage" style="--beat:1.2s;--depth:6px">' +
    '<svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Maniobra de Heimlich: brazos alrededor de la cintura y puño sobre el ombligo, tirando hacia dentro y hacia arriba">' +
    sceneDefs() +
    '<rect width="640" height="440" fill="url(#floorG)"/>' +
    '<ellipse cx="320" cy="424" rx="230" ry="24" fill="rgba(0,0,0,.38)"/>' +
    /* socorrista detrás, asomando por el hombro */
    '<circle cx="196" cy="104" r="46" fill="url(#skinG2)"/>' +
    '<path d="M150 98a46 46 0 0 1 92 0l-8-28h-68z" fill="#263238"/>' +
    '<circle cx="180" cy="106" r="4.5" fill="#241047"/><circle cx="212" cy="106" r="4.5" fill="#241047"/>' +
    '<path d="M150 440c4-110 18-190 46-238l44 26c-22 56-30 130-30 212z" fill="#263238"/>' +
    /* persona atragantada de frente, manos en la garganta */
    '<path d="M222 440c2-130 12-222 42-272 16-28 96-28 112 0 30 50 40 142 42 272z" fill="#00b39b"/>' +
    '<path d="M222 440c2-130 12-222 42-272 6-10 18-17 34-21-18 92-24 190-22 293z" fill="rgba(255,255,255,.2)"/>' +
    '<rect x="298" y="118" width="44" height="48" rx="16" fill="url(#skinG2)"/>' +
    '<circle cx="320" cy="86" r="54" fill="url(#skinG)"/>' +
    '<path d="M266 80a54 54 0 0 1 108 0l-10-32h-78z" fill="#3a2a4d"/>' +
    '<circle cx="300" cy="88" r="5" fill="#241047"/><circle cx="340" cy="88" r="5" fill="#241047"/>' +
    '<ellipse cx="320" cy="116" rx="11" ry="14" fill="#a34a3e"/>' +
    handSVG(282, 158, 0.62, -38, -1, "skinG", true) +
    handSVG(358, 158, 0.62, 38, 1, "skinG", true) +
    /* brazos del socorrista rodeando la cintura y puño sobre el ombligo */
    '<g class="press-hands">' +
    '<path d="M196 250c34 44 72 66 112 72l-6 44c-52-8-98-36-132-78z" fill="url(#skinG2)" stroke="rgba(122,66,32,.45)" stroke-width="2"/>' +
    '<path d="M444 250c-34 44-72 66-112 72l6 44c52-8 98-36 132-78z" fill="url(#skinG)" stroke="rgba(122,66,32,.45)" stroke-width="2"/>' +
    '<circle cx="320" cy="332" r="34" fill="url(#skinG)" stroke="rgba(122,66,32,.55)" stroke-width="2.5"/>' +
    '<path d="M296 316q24-14 48 0M292 338q28 14 56 0" stroke="rgba(146,82,44,.6)" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M320 262v-34M302 244l18-18 18 18" stroke="#ffd54f" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</g></svg>' +
    '<div class="warn">Puño sobre el ombligo: tira hacia dentro y hacia arriba. Si no se resuelve, llama al 112.</div></div>' +
    '<div class="anim-meta"><span>5 golpes en la espalda</span><span>5 compresiones abdominales</span><span>Alterna hasta que salga</span></div>' +
    '<div class="animcontrols"><button type="button" id="animPlay" class="on">❚❚ Pausar</button></div>';
}
function wireAnim(kind, bpm){
  var stage = document.getElementById("animStage");
  var playBtn = document.getElementById("animPlay");
  var rhythmBtn = document.getElementById("animRhythm");
  if(!stage || !playBtn) return;
  animPlaying = true; rhythmOn = true;
  var count = 0;
  var countEl = document.getElementById("animCount");
  function beat(){
    count++;
    if(countEl){
      countEl.innerHTML = "Compresión <b>" + count + "</b>";
      countEl.classList.add("pulse");
      setTimeout(function(){ countEl.classList.remove("pulse"); }, 140);
    }
    if(rhythmOn && settings.sound) tone(784, 784, 0.06, "sine", 0.045);
  }
  function startTimer(){
    stopAnimTimers();
    if(!animPlaying) return;
    if(kind === "rcp"){
      beat();
      animTimer = setInterval(beat, Math.round(60000 / bpm));
    } else if(kind === "dea" && rhythmOn && settings.sound){
      animTimer = setInterval(function(){ playSound("zap"); }, 8000);
      animTimeout = setTimeout(function(){ if(animPlaying && rhythmOn) playSound("zap"); }, 5280);
    }
  }
  function paint(){
    playBtn.textContent = animPlaying ? "❚❚ Pausar" : "▶ Reproducir";
    playBtn.classList.toggle("on", animPlaying);
    if(rhythmBtn){
      rhythmBtn.classList.toggle("on", rhythmOn && settings.sound);
      if(!settings.sound) rhythmBtn.textContent = "♪ Sonido apagado en Ajustes";
    }
  }
  playBtn.addEventListener("click", function(){
    animPlaying = !animPlaying;
    if(animPlaying){
      stage.classList.remove("paused");
      stage.classList.remove("playing"); void stage.offsetWidth; stage.classList.add("playing");
    } else {
      stage.classList.add("paused");
    }
    paint(); startTimer(); buzz(10);
  });
  if(rhythmBtn) rhythmBtn.addEventListener("click", function(){
    rhythmOn = !rhythmOn;
    paint(); startTimer(); buzz(10);
  });
  playBtn.dataset.title = "Animación";
  playBtn.dataset.desc = "Pausa o reanuda la animación y el metrónomo.";
  if(rhythmBtn){ rhythmBtn.dataset.title = "Ritmo"; rhythmBtn.dataset.desc = "Enciende o apaga el pitido para seguir las compresiones."; }
  registerOpt(playBtn);
  if(rhythmBtn) registerOpt(rhythmBtn);
  paint(); startTimer();
}

function stepsHTML(info, headSVG, kicker, extra){
  var lis = info.steps.map(function(s){ return "<li>" + esc(s) + "</li>"; }).join("");
  return '<div class="detail"><div class="detail-visual rise">' + (extra || "") + '</div>' +
    '<div class="detail-steps rise"><div class="phead">' + headSVG +
    '<div><div class="page">' + esc(kicker) + '</div><h2>' + esc(info.t) + '</h2></div></div>' +
    '<ol>' + lis + '</ol>' +
    '<div class="pactions"><button type="button" class="btn-solid" id="prepOk">Entendido, a actuar</button>' +
    '<button type="button" class="btn-ghost" id="prepBack">Cambiar</button></div></div></div>';
}
function wirePrep(okLabel){
  var ok = document.getElementById("prepOk"), back = document.getElementById("prepBack");
  ok.textContent = okLabel;
  ok.dataset.title = okLabel;
  ok.dataset.desc = "Cierra esta preparación con la pancarta de confirmación.";
  back.dataset.title = "Cambiar";
  back.dataset.desc = "Vuelve a la pantalla anterior.";
  ok.addEventListener("click", function(){ choose(okLabel === "Entendido, a actuar" ? "RCP · " + currentPerson.t : currentRcpInfo); });
  back.addEventListener("click", goBack);
  registerOpt(ok); registerOpt(back); setOpt(0, false);
}
function renderPrep(){
  setHead("Prepárate", "RCP para: " + currentPerson.t.toLowerCase() + " (" + currentPerson.s.toLowerCase() + ").");
  optsEl.className = "opts opts-detail";
  optsEl.innerHTML = stepsHTML(
    {t:"RCP · " + currentPerson.t, steps:currentPerson.steps},
    personSVG(currentPerson.id), currentPerson.s, rcpAnimHTML(currentPerson));
  wireAnim("rcp", ANIM_CFG[currentPerson.id].bpm);
  wirePrep("Entendido, a actuar");
}
function renderRcpInfo(){
  var info = RCP_INFO[currentRcpInfo];
  setHead(info.t, info.s + ".");
  optsEl.className = "opts opts-detail";
  var iconName = currentRcpInfo === "Uso DEA" ? "dea" : (currentRcpInfo === "Atragantamiento" ? "choke" : "cross");
  var visual = currentRcpInfo === "Uso DEA" ? deaAnimHTML()
    : currentRcpInfo === "Atragantamiento" ? chokeAnimHTML()
    : rcpAnimHTML(PEOPLE[3]);
  optsEl.innerHTML = stepsHTML(info, svgIcon(iconName, ""), "RCP", visual);
  wireAnim(currentRcpInfo === "Uso DEA" ? "dea" : currentRcpInfo === "Atragantamiento" ? "choke" : "rcp", 110);
  wirePrep("Entendido");
}
