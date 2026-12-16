/* js/secciones/rcp-animaciones.js
   ---- Animaciones RCP y DEA ---- */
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
  if(typeof miniTimer !== "undefined" && miniTimer){ clearInterval(miniTimer); miniTimer = null; }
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
    /* plástico del maniquí: beige con brillo especular */
    '<radialGradient id="plasticG" cx=".36" cy=".3" r=".95">' +
      '<stop offset="0" stop-color="#f7d7ae"/><stop offset=".45" stop-color="#eebd93"/>' +
      '<stop offset=".8" stop-color="#dda26c"/><stop offset="1" stop-color="#c98a52"/></radialGradient>' +
    '<radialGradient id="plasticFace" cx=".38" cy=".3" r=".9">' +
      '<stop offset="0" stop-color="#f9dcba"/><stop offset=".55" stop-color="#f0c296"/><stop offset="1" stop-color="#d69a63"/></radialGradient>' +
    '<linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#5a466e"/><stop offset=".55" stop-color="#3a2a4d"/><stop offset="1" stop-color="#241735"/></linearGradient>' +
    '<linearGradient id="matG" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#2e7f8f"/><stop offset="1" stop-color="#175263"/></linearGradient>' +
    '<radialGradient id="floorG" cx=".5" cy=".32" r=".95">' +
      '<stop offset="0" stop-color="#4a368c"/><stop offset="1" stop-color="#1d1145"/></radialGradient>' +
    '<filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feGaussianBlur stdDeviation="7"/></filter>' +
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
/* Muñeco de prácticas: torso de plástico brillante con costuras,
   articulaciones con tornillo, cara moldeada y placa de pecho que
   se hunde. Se nota que es un maniquí, no una persona. */
function torsoScene(kind, showTarget){
  var cfg = ANIM_CFG[kind], cx = 320, tw = cfg.torso, x = cx - tw/2;
  var headY = kind === "bebe" ? 96 : 88, r = cfg.head;
  var shY = headY + r + 26;
  var grey = kind === "mayor";
  var hairFill = grey ? "#cfd8dc" : "url(#hairG)";
  function screw(sx, sy, sr){
    return '<circle cx="' + sx + '" cy="' + sy + '" r="' + sr + '" fill="#90a4ae" stroke="#546e7a" stroke-width="2"/>' +
      '<path d="M' + (sx - sr * 0.62) + ' ' + sy + 'h' + (sr * 1.24) + 'M' + sx + ' ' + (sy - sr * 0.62) +
      'v' + (sr * 1.24) + '" stroke="#455a64" stroke-width="2.4" stroke-linecap="round"/>';
  }
  return sceneDefs() +
    '<rect width="640" height="440" fill="url(#floorG)"/>' +
    /* esterilla de entrenamiento con costura */
    '<path d="M40 440L150 150h340l110 290z" fill="url(#matG)" opacity=".95"/>' +
    '<path d="M62 428L162 168h316l100 260" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3" stroke-dasharray="12 9"/>' +
    '<ellipse cx="320" cy="424" rx="252" ry="24" fill="rgba(0,0,0,.42)"/>' +
    /* brazos de plástico a los lados, con articulación de bola y dedos moldeados */
    '<path d="M'+(x+18)+' '+(shY+16)+'c-36 62-42 142-32 222l54 6c-5-80 1-152 16-208z" fill="url(#plasticG)"/>' +
    '<path d="M'+(x+tw-18)+' '+(shY+16)+'c36 62 42 142 32 222l-54 6c5-80-1-152-16-208z" fill="url(#plasticG)"/>' +
    '<path d="M'+(x-2)+' '+(shY+90)+'q-8 70-4 140" stroke="rgba(255,255,255,.30)" stroke-width="9" fill="none" stroke-linecap="round" filter="url(#softBlur)"/>' +
    '<path d="M'+(x+tw+2)+' '+(shY+90)+'q8 70 4 140" stroke="rgba(255,255,255,.26)" stroke-width="9" fill="none" stroke-linecap="round" filter="url(#softBlur)"/>' +
    '<ellipse cx="'+(x-8)+'" cy="414" rx="28" ry="20" fill="url(#plasticFace)"/>' +
    '<ellipse cx="'+(x+tw+8)+'" cy="414" rx="28" ry="20" fill="url(#plasticFace)"/>' +
    '<path d="M'+(x-26)+' 406q18 10 36 2M'+(x-24)+' 418q16 8 32 1M'+(x+tw-10)+' 406q18 8 36-2M'+(x+tw-8)+' 418q16 7 32-1" ' +
      'stroke="rgba(140,84,40,.55)" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="'+(x+16)+'" cy="'+(shY+26)+'" r="21" fill="#d69a63" stroke="rgba(120,64,28,.5)" stroke-width="2.5"/>' +
    '<circle cx="'+(x+tw-16)+'" cy="'+(shY+26)+'" r="21" fill="#d69a63" stroke="rgba(120,64,28,.5)" stroke-width="2.5"/>' +
    screw(x + 16, shY + 26, 8) + screw(x + tw - 16, shY + 26, 8) +
    /* torso desnudo de plástico con anatomía moldeada */
    '<path d="M'+x+' 440c0-120 6-'+(440-shY-70)+' 34-'+(440-shY-6)+' 22-26 58-38 '+(tw/2-34)+'-38s'+(tw/2-56)+' 12 '+(tw/2-34)+' 38c28 58 34 158 34 244z" fill="url(#plasticG)"/>' +
    '<path d="M'+x+' 440c0-120 6-'+(440-shY-70)+' 34-'+(440-shY-6)+' 12-14 28-24 48-30-16 96-18 190-12 276z" fill="rgba(255,255,255,.30)"/>' +
    '<path d="M'+(x+tw)+' 440c0-120-6-'+(440-shY-70)+'-34-'+(440-shY-6)+'-12-14-28-24-48-30 16 96 18 190 12 276z" fill="rgba(120,64,28,.24)"/>' +
    /* brillo especular del plástico */
    '<path d="M'+(cx-tw*0.3)+' '+(shY+26)+'q-16 110-8 220" stroke="rgba(255,255,255,.42)" stroke-width="13" fill="none" stroke-linecap="round" filter="url(#softBlur)"/>' +
    '<ellipse cx="'+(cx+tw*0.27)+'" cy="'+(shY+58)+'" rx="34" ry="16" fill="rgba(255,255,255,.5)" filter="url(#softBlur)" transform="rotate(-18 '+(cx+tw*0.27)+' '+(shY+58)+')"/>' +
    /* pectorales, esternón y costillas moldeados */
    '<path d="M'+(cx-104)+' '+(shY+52)+'q52 34 104 6 52 28 104-6" fill="none" stroke="rgba(140,84,40,.42)" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M'+cx+' '+(shY+18)+'v150" stroke="rgba(140,84,40,.38)" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M'+(cx-92)+' 344q92 34 184 0M'+(cx-78)+' 382q78 28 156 0M'+(cx-60)+' 414q60 20 120 0" ' +
      'stroke="rgba(140,84,40,.30)" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="'+(cx-72)+'" cy="'+(shY+74)+'" r="7" fill="#c98a52" opacity=".75"/>' +
    '<circle cx="'+(cx+72)+'" cy="'+(shY+74)+'" r="7" fill="#c98a52" opacity=".75"/>' +
    '<ellipse cx="'+cx+'" cy="398" rx="9" ry="13" fill="rgba(140,84,40,.45)"/>' +
    /* costura perimetral del torso y placa inferior con etiqueta */
    '<path d="M'+(x+14)+' 436c2-104 10-196 34-252" fill="none" stroke="rgba(120,64,28,.5)" stroke-width="3" stroke-dasharray="8 7"/>' +
    '<path d="M'+(x+tw-14)+' 436c-2-104-10-196-34-252" fill="none" stroke="rgba(120,64,28,.5)" stroke-width="3" stroke-dasharray="8 7"/>' +
    '<g><rect x="'+(cx-92)+'" y="404" width="184" height="30" rx="9" fill="#263238"/>' +
    '<rect x="'+(cx-92)+'" y="404" width="184" height="10" rx="5" fill="'+cfg.cloth+'"/>' +
    '<text x="'+cx+'" y="427" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" ' +
      'font-size="14.5" letter-spacing="2.5" fill="#fff">MANIQUÍ DE PRÁCTICAS</text></g>' +
    screw(cx - 112, 419, 7) + screw(cx + 112, 419, 7) +
    /* cuello con anillo y cabeza moldeada inclinada atrás */
    '<rect x="'+(cx-25)+'" y="'+(headY+r-28)+'" width="50" height="54" rx="18" fill="#dda26c"/>' +
    '<path d="M'+(cx-27)+' '+(headY+r+8)+'h54" stroke="rgba(120,64,28,.55)" stroke-width="4"/>' +
    '<ellipse cx="'+(cx-r+2)+'" cy="'+headY+'" rx="13" ry="19" fill="url(#plasticFace)"/>' +
    '<ellipse cx="'+(cx+r-2)+'" cy="'+headY+'" rx="13" ry="19" fill="url(#plasticFace)"/>' +
    '<path d="M'+(cx-r+1)+' '+(headY-8)+'q7 8 1 17M'+(cx+r-1)+' '+(headY-8)+'q-7 8-1 17" stroke="rgba(140,84,40,.55)" stroke-width="3" fill="none"/>' +
    '<circle cx="'+cx+'" cy="'+headY+'" r="'+r+'" fill="url(#plasticFace)"/>' +
    '<ellipse cx="'+(cx-r*0.4)+'" cy="'+(headY-r*0.44)+'" rx="'+(r*0.36)+'" ry="'+(r*0.2)+'" fill="rgba(255,255,255,.75)" filter="url(#softBlur)" transform="rotate(-24 '+(cx-r*0.4)+' '+(headY-r*0.44)+')"/>' +
    /* pelo moldeado con estrías y costura de la tapa craneal */
    '<path d="M'+(cx-r)+' '+(headY-2)+'a'+r+' '+(r*1.02)+' 0 0 1 '+(r*2)+' 0l-4-'+(r*0.34)+'q-'+(r*0.5)+' -'+(r*0.3)+' -'+r+' -'+(r*0.3)+'q-'+(r*0.5)+' 0 -'+(r*0.96)+' '+(r*0.3)+'z" fill="'+hairFill+'"/>' +
    '<path d="M'+(cx-r*0.66)+' '+(headY-r*0.5)+'q'+(r*0.66)+' -'+(r*0.36)+' '+(r*1.32)+' 0M'+(cx-r*0.44)+' '+(headY-r*0.78)+'q'+(r*0.44)+' -'+(r*0.24)+' '+(r*0.88)+' 0" ' +
      'stroke="rgba(255,255,255,.4)" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M'+(cx-r*0.94)+' '+(headY-r*0.18)+'q'+(r*0.94)+' -'+(r*0.3)+' '+(r*1.88)+' 0" fill="none" stroke="rgba(20,10,30,.45)" stroke-width="2.6" stroke-dasharray="6 5"/>' +
    (kind==="bebe" ? '<path d="M'+cx+' '+(headY-r+4)+'c2-16 22-18 26-4" fill="none" stroke="#4a3226" stroke-width="7" stroke-linecap="round"/>' : '') +
    (grey ? '<circle cx="'+(cx+r*0.74)+'" cy="'+(headY-r*0.74)+'" r="17" fill="#cfd8dc"/><path d="M'+(cx+r*0.6)+' '+(headY-r*0.86)+'q14-8 26 2" stroke="rgba(120,140,150,.7)" stroke-width="3" fill="none"/>' : '') +
    /* cara moldeada: cejas, párpados cerrados, nariz con fosas, boca de vía aérea */
    '<path d="M'+(cx-r*0.56)+' '+(headY-r*0.24)+'q'+(r*0.22)+' -'+(r*0.1)+' '+(r*0.44)+' 0M'+(cx+r*0.12)+' '+(headY-r*0.24)+'q'+(r*0.22)+' -'+(r*0.1)+' '+(r*0.44)+' 0" ' +
      'stroke="'+(grey ? "#eceff1" : "rgba(58,42,77,.8)")+'" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<path d="M'+(cx-r*0.52)+' '+(headY+2)+'q'+(r*0.2)+' '+(r*0.17)+' '+(r*0.4)+' 0M'+(cx+r*0.12)+' '+(headY+2)+'q'+(r*0.2)+' '+(r*0.17)+' '+(r*0.4)+' 0" ' +
      'stroke="#7a4a2a" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M'+cx+' '+(headY+6)+'q8 15-2 24" stroke="rgba(140,84,40,.8)" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="'+(cx-7)+'" cy="'+(headY+31)+'" r="3.4" fill="rgba(110,58,30,.75)"/>' +
    '<circle cx="'+(cx+7)+'" cy="'+(headY+31)+'" r="3.4" fill="rgba(110,58,30,.75)"/>' +
    '<ellipse cx="'+cx+'" cy="'+(headY+r*0.64)+'" rx="'+(r*0.19)+'" ry="'+(r*0.13)+'" fill="#8a4a3a"/>' +
    '<ellipse cx="'+cx+'" cy="'+(headY+r*0.62)+'" rx="'+(r*0.11)+'" ry="'+(r*0.07)+'" fill="#4a2018"/>' +
    '<circle cx="'+(cx-r*0.62)+'" cy="'+(headY+r*0.38)+'" r="'+(r*0.18)+'" fill="#ff9d8a" opacity=".5"/>' +
    '<circle cx="'+(cx+r*0.62)+'" cy="'+(headY+r*0.38)+'" r="'+(r*0.18)+'" fill="#ff9d8a" opacity=".5"/>' +
    (grey ? '<path d="M'+(cx-r*0.6)+' '+(headY+r*0.3)+'q'+(r*0.2)+' '+(r*0.14)+' '+(r*0.4)+' '+(r*0.06)+'M'+(cx+r*0.2)+' '+(headY+r*0.36)+'q'+(r*0.2)+' '+(r*0.08)+' '+(r*0.4)+' -'+(r*0.06)+'" stroke="rgba(140,84,40,.55)" stroke-width="3" fill="none" stroke-linecap="round"/>' : '') +
    (showTarget ?
      /* placa de pecho desmontable que se hunde al comprimir */
      '<g class="chest-sink"><ellipse cx="320" cy="274" rx="94" ry="64" fill="rgba(255,255,255,.20)" stroke="rgba(120,64,28,.55)" stroke-width="3" stroke-dasharray="9 7"/>' +
      '<circle cx="320" cy="274" r="62" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity=".95"/>' +
      '<circle cx="320" cy="274" r="7" fill="#e4002b" stroke="#fff" stroke-width="3"/>' +
      '<circle cx="392" cy="232" r="8" fill="#00c853" stroke="#fff" stroke-width="3"/></g>' +
      '<ellipse class="hand-shadow" cx="320" cy="316" rx="88" ry="30" fill="#000" opacity=".34"/>'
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
    forearmSVG(74, 452, 286, 368, 58, "#263238") +
    forearmSVG(566, 452, 354, 368, 58, "#37474f") +
    /* mano de abajo: talón de la palma en el centro, dedos hacia arriba */
    handSVG(314, 300, 1.04, -14, -1, "skinG2", false) +
    /* mano de arriba agarrando: dedos entrelazados sobre la de abajo */
    handSVG(328, 268, 1.0, 12, 1, "skinG", true) +
    '</g>';
}
function rcpAnimHTML(p){
  var cfg = ANIM_CFG[p.id];
  var beat = (60 / cfg.bpm).toFixed(3);
  return '<div class="animstage playing" id="animStage" style="--beat:' + beat + 's;--depth:' + cfg.depth + 'px">' +
    munecoImg(p.id, "rcp-photo") +
    '<div class="warn">Muñeco de prácticas · Emergencia real: 112</div></div>' +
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
  return '<div class="animstage dea-stage playing" id="animStage" style="--beat:.545s;--depth:0px">' +
    '<svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animación del DEA: encender, pegar los parches en el pecho, apartarse sin tocar y descarga">' +
    '<image href="assets/imagen-b254b1b7bf.webp" x="0" y="-20" width="640" height="480" preserveAspectRatio="xMidYMid slice"/>' +
    '<path d="M150 356C185 292 212 232 240 188M158 372c96-10 178-38 236-82" fill="none" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/>' +
    padSVG(250, 174, -12, "dea-pad1") +
    padSVG(404, 280, 14, "dea-pad2") +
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
      '<path d="M320 26l42 72h-84z" fill="#ffd54f" stroke="#14141f" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M320 52v24" stroke="#14141f" stroke-width="8" stroke-linecap="round"/><circle cx="320" cy="87" r="5.5" fill="#14141f"/></g>' +
    '<path class="dea-flash" opacity="0" d="M336 150l20 52 56-12-38 44 46 32-58 6 12 56-40-44-40 44 12-56-58-6 46-32-38-44 56 12z" fill="#fff59d" stroke="#ffb300" stroke-width="4" stroke-linejoin="round"/>' +
    '</svg>' +
    '<div class="warn">Muñeco de prácticas · Sigue las órdenes del DEA</div></div>' +
    '<div class="dea-caps"><span>1 · Encender</span><span>2 · Parches</span><span>3 · ¡Apartarse!</span><span>4 · Descarga</span></div>' +
    '<div class="animcontrols"><button type="button" id="animPlay" class="on">❚❚ Pausar</button>' +
    '<button type="button" id="animRhythm" class="on">♪ Sonido</button></div>';
}
function chokeAnimHTML(){
  return '<div class="animstage playing" id="animStage" style="--beat:1.2s;--depth:6px">' +
    munecoImg("adulto", "rcp-photo") +
    '<div class="heim-overlay"><svg viewBox="0 0 640 440" preserveAspectRatio="none" aria-hidden="true">' +
    '<g class="heim-fist">' +
    '<ellipse cx="320" cy="372" rx="72" ry="34" fill="rgba(255,213,79,.20)" stroke="#ffd54f" stroke-width="6" stroke-dasharray="11 8"/>' +
    '<ellipse cx="320" cy="372" rx="26" ry="13" fill="#ffd54f"/>' +
    '<path d="M320 330v-52M296 302l24-26 24 26" stroke="#ffd54f" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</g></svg></div>' +
    '<div class="warn">Muñeco de prácticas · Puño sobre el ombligo: dentro y arriba</div></div>' +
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
    munecoImg(currentPerson.id, "phead-photo"), currentPerson.s, rcpAnimHTML(currentPerson));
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
