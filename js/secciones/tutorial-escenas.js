/* js/secciones/tutorial-escenas.js
   ---- Escenas grandes del tutorial (dibujo propio, a pantalla) ---- */
function tutSceneWrap(inner, c1, c2){
  var body = '' +
    '<defs><linearGradient id="tutBg" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
    '<pattern id="tutDots" width="34" height="34" patternUnits="userSpaceOnUse">' +
    '<circle cx="6" cy="6" r="3" fill="rgba(255,255,255,.14)"/></pattern></defs>' +
    '<rect width="1200" height="700" fill="url(#tutBg)"/>' +
    '<rect width="1200" height="700" fill="url(#tutDots)"/>' +
    '<path d="M0 700L1200 470v230z" fill="rgba(0,0,0,.28)"/>' +
    '<path d="M-40 120L1240 20v54L-40 174z" fill="rgba(255,255,255,.10)"/>' + inner;
  return '<svg class="tut-bgblur" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + body + '</svg>' +
    '<svg class="tut-fg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + body + '</svg>';
}
function tutLabel(x, y, text, fill){
  return '<g transform="translate(' + x + ' ' + y + ')">' +
    '<rect x="-118" y="-30" width="236" height="58" rx="12" fill="' + (fill || "rgba(9,11,22,.85)") + '"/>' +
    '<text text-anchor="middle" y="10" font-family="Archivo,sans-serif" font-weight="900" ' +
    'font-size="27" fill="#fff">' + esc(text) + '</text></g>';
}
function signSVG(kind, x, y, s){
  var inner = "";
  if(kind === "prohib"){
    inner = '<circle r="86" fill="#fff"/><circle r="86" fill="none" stroke="#e4002b" stroke-width="26"/>' +
      '<path d="M-62 62L62-62" stroke="#e4002b" stroke-width="24" stroke-linecap="round"/>' +
      '<path d="M-34 26a40 40 0 0 1 68 0z" fill="#37474f"/><rect x="-44" y="26" width="88" height="13" rx="6" fill="#37474f"/>';
  } else if(kind === "obliga"){
    inner = '<circle r="88" fill="#1565c0"/><circle r="88" fill="none" stroke="#fff" stroke-width="7"/>' +
      '<path d="M-46 34a52 52 0 0 1 92 0z" fill="#fff"/><rect x="-12" y="-42" width="24" height="30" rx="7" fill="#fff"/>' +
      '<rect x="-60" y="34" width="120" height="17" rx="8" fill="#fff"/>';
  } else if(kind === "aviso"){
    inner = '<path d="M0-96L98 74H-98z" fill="#ffd54f" stroke="#14141f" stroke-width="15" stroke-linejoin="round"/>' +
      '<path d="M0-34v58" stroke="#14141f" stroke-width="19" stroke-linecap="round"/>' +
      '<circle cy="52" r="11" fill="#14141f"/>';
  } else {
    inner = '<rect x="-88" y="-88" width="176" height="176" rx="20" fill="#1b8a4b"/>' +
      '<rect x="-88" y="-88" width="176" height="176" rx="20" fill="none" stroke="#fff" stroke-width="7"/>' +
      '<path d="M-24-56h48v32h32v48h-32v32h-48v-32h-32v-48h32z" fill="#fff"/>';
  }
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<ellipse cy="112" rx="92" ry="17" fill="rgba(0,0,0,.35)"/>' + inner + '</g>';
}
function tutScene(kind){
  var I = function(name, x, y, s){
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') translate(-50 -50)">' + IC[name] + '</g>';
  };
  switch(kind){
    case "senales":
      return tutSceneWrap(
        signSVG("prohib", 255, 265, 1) + signSVG("obliga", 505, 265, 1) +
        signSVG("aviso", 755, 265, 1) + signSVG("salva", 1005, 265, 1) +
        tutLabel(255, 448, "PROHIBIDO") + tutLabel(505, 448, "OBLIGATORIO") +
        tutLabel(755, 448, "AVISO") + tutLabel(1005, 448, "SALVAMENTO"),
        "#8f001b", "#3d000c");
    case "senal-prohib":
      return tutSceneWrap(signSVG("prohib", 760, 300, 2.1) + tutLabel(760, 545, "ROJO = NO"), "#8f001b", "#3d000c");
    case "senal-obliga":
      return tutSceneWrap(signSVG("obliga", 760, 300, 2.1) + tutLabel(760, 545, "AZUL = HAZLO"), "#0d47a1", "#061c42");
    case "senal-aviso":
      return tutSceneWrap(signSVG("aviso", 760, 300, 2.1) + tutLabel(760, 545, "AMARILLO = OJO"), "#8a5a00", "#3a2400");
    case "senal-salva":
      return tutSceneWrap(signSVG("salva", 760, 300, 2.1) + tutLabel(760, 545, "VERDE = SALVA"), "#0d5c33", "#04240f");
    case "epi":
      return tutSceneWrap(
        I("helmet", 330, 250, 3.4) + I("choke", 640, 250, 3) + I("team", 930, 250, 3) +
        tutLabel(330, 452, "CASCO") + tutLabel(640, 452, "MÁSCARA") + tutLabel(930, 452, "EQUIPO"),
        "#8f001b", "#3d000c");
    case "epi-casco":
      return tutSceneWrap(
        '<path d="M430 430a330 300 0 0 1 660 0z" fill="#ffb300"/>' +
        '<path d="M430 430a330 300 0 0 1 300-292c-120 60-190 170-205 292z" fill="#ffd54f"/>' +
        '<rect x="720" y="118" width="80" height="130" rx="26" fill="#ff8f00"/>' +
        '<rect x="360" y="424" width="800" height="62" rx="30" fill="#e65100"/>' +
        '<path d="M560 486v70q200 60 400 0v-70" fill="none" stroke="#263238" stroke-width="24"/>' +
        tutLabel(760, 600, "CORREA AJUSTADA"), "#7a2d00", "#2e1000");
    case "epi-ojos":
      return tutSceneWrap(
        '<path d="M300 250h620" stroke="#263238" stroke-width="42" stroke-linecap="round"/>' +
        '<rect x="430" y="190" width="150" height="150" rx="42" fill="#7fd4e8" stroke="#123" stroke-width="14"/>' +
        '<rect x="650" y="190" width="150" height="150" rx="42" fill="#7fd4e8" stroke="#123" stroke-width="14"/>' +
        '<path d="M462 318l62-104M682 318l62-104" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".85"/>' +
        '<path d="M580 250h70" stroke="#263238" stroke-width="30"/>' +
        tutLabel(615, 470, "GAFAS + MÁSCARA"), "#123a4d", "#04141d");
    case "epi-manos":
      return tutSceneWrap(
        '<g transform="translate(520 320) rotate(-14)">' +
        '<path d="M-90 150V-40q0-46 40-46t40 46v-90q0-42 38-42t38 42v80q44-30 66 4t-22 74l-40 62q-20 34-70 34z" fill="#8d6e63" stroke="#4e342e" stroke-width="12"/>' +
        '<rect x="-96" y="132" width="196" height="62" rx="14" fill="#5d4037"/></g>' +
        '<g transform="translate(820 330) rotate(14) scale(-1 1)">' +
        '<path d="M-90 150V-40q0-46 40-46t40 46v-90q0-42 38-42t38 42v80q44-30 66 4t-22 74l-40 62q-20 34-70 34z" fill="#a1887f" stroke="#4e342e" stroke-width="12"/>' +
        '<rect x="-96" y="132" width="196" height="62" rx="14" fill="#6d4c41"/></g>' +
        tutLabel(670, 575, "GUANTES"), "#4e342e", "#1d100b");
    case "epi-arnes":
      return tutSceneWrap(
        '<path d="M560 110l150 190 150-190M710 300v230M560 430h300" stroke="#ffd54f" stroke-width="34" fill="none" stroke-linecap="round"/>' +
        '<circle cx="710" cy="300" r="34" fill="#cfd8dc" stroke="#37474f" stroke-width="10"/>' +
        '<path d="M710 110V30" stroke="#fff" stroke-width="16" stroke-dasharray="20 14"/>' +
        tutLabel(710, 610, "ARNÉS EN ALTURA"), "#263238", "#070d10");
    case "riesgo-taller":
      return tutSceneWrap(
        I("factory", 700, 280, 4.6) +
        '<path d="M470 150l40 60M540 120l18 70M900 140l-34 58" stroke="#ffd54f" stroke-width="14" stroke-linecap="round"/>' +
        tutLabel(700, 545, "TALLER"), "#37474f", "#0d1519");
    case "riesgo-oficina":
      return tutSceneWrap(
        I("chair", 560, 300, 4) +
        '<path d="M760 470q120-70 220 0t180-10" fill="none" stroke="#14141f" stroke-width="18"/>' +
        '<rect x="850" y="180" width="230" height="160" rx="14" fill="#263238"/><rect x="868" y="198" width="194" height="124" fill="#7fd4e8"/>' +
        tutLabel(700, 585, "OFICINA"), "#1565c0", "#061c42");
    case "riesgo-obra":
      return tutSceneWrap(
        '<path d="M300 640V120h640M300 120l640 190M760 120v190" stroke="#e65100" stroke-width="30" fill="none"/>' +
        '<rect x="690" y="310" width="140" height="110" fill="#ffb300" stroke="#7a2d00" stroke-width="8"/>' +
        I("helmet", 430, 520, 2.2) + tutLabel(760, 565, "OBRA"), "#7a2d00", "#2e1000");
    case "riesgo-almacen":
      return tutSceneWrap(I("box", 520, 300, 3.6) + I("box", 820, 240, 3) + I("box", 800, 470, 2.6) +
        tutLabel(670, 600, "ALMACÉN"), "#5d4037", "#1d100b");
    case "riesgo-lab":
      return tutSceneWrap(
        '<path d="M660 110h90v120l130 250q14 44-36 44H566q-50 0-36-44l130-250z" fill="#b2dfdb" stroke="#fff" stroke-width="10"/>' +
        '<path d="M580 430h250l50 96q10 30-30 30H560q-40 0-30-30z" fill="#00b39b"/>' +
        '<circle cx="660" cy="470" r="18" fill="#fff" opacity=".8"/><circle cx="740" cy="510" r="13" fill="#fff" opacity=".8"/>' +
        tutLabel(705, 625, "LABORATORIO"), "#00695c", "#00241f");
    case "proto-alarma":
      return tutSceneWrap(
        '<circle cx="700" cy="290" r="150" fill="#e4002b"/><circle cx="700" cy="290" r="150" fill="none" stroke="#fff" stroke-width="12"/>' +
        '<path d="M700 190a66 66 0 0 1 66 66c0 44 16 62 30 78H604c14-16 30-34 30-78a66 66 0 0 1 66-66z" fill="#fff"/>' +
        '<circle cx="700" cy="372" r="20" fill="#fff"/>' +
        '<path d="M470 190a300 300 0 0 1 0 210M930 190a300 300 0 0 0 0 210" fill="none" stroke="#ffd54f" stroke-width="18" stroke-linecap="round"/>' +
        tutLabel(700, 545, "SUENA LA ALARMA"), "#8f001b", "#3d000c");
    case "proto-salida":
      return tutSceneWrap(
        '<rect x="560" y="90" width="300" height="470" rx="16" fill="#1b8a4b"/>' +
        '<rect x="560" y="90" width="300" height="470" rx="16" fill="none" stroke="#fff" stroke-width="10"/>' +
        '<path d="M630 325h140M716 258l72 67-72 67" stroke="#fff" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M300 640h760" stroke="#ffd54f" stroke-width="16" stroke-dasharray="42 26"/>' +
        tutLabel(710, 625, "SALIDA"), "#0d5c33", "#04240f");
    case "proto-112":
      return tutSceneWrap(
        '<rect x="600" y="70" width="240" height="470" rx="38" fill="#14141f"/>' +
        '<rect x="622" y="104" width="196" height="360" rx="18" fill="#e8eef4"/>' +
        '<text x="720" y="300" text-anchor="middle" font-family="Anton,sans-serif" font-size="120" fill="#e4002b">112</text>' +
        '<circle cx="720" cy="492" r="28" fill="#1b8a4b"/>' +
        '<path d="M706 478q28 14 28 28" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>' +
        tutLabel(720, 620, "LLAMA AL 112"), "#45209e", "#170b38");
    case "proto-encuentro":
      return tutSceneWrap(
        '<path d="M640 620V120" stroke="#fff" stroke-width="16"/>' +
        '<path d="M640 120h280l-52 70 52 70H640z" fill="#1b8a4b"/>' +
        '<path d="M740 150h44v30h30v44h-30v30h-44v-30h-30v-44h30z" fill="#fff"/>' +
        I("team", 500, 520, 2.4) + I("team", 830, 530, 2.2) +
        tutLabel(670, 655, "PUNTO DE ENCUENTRO"), "#0d5c33", "#04240f");
    case "rcp-seguridad":
      return tutSceneWrap(signSVG("aviso", 700, 290, 2) + tutLabel(700, 545, "ZONA SEGURA"), "#45209e", "#170b38");
    case "rcp-respuesta":
      return tutSceneWrap(I("choke", 700, 290, 4.4) +
        '<text x="930" y="180" font-family="Anton,sans-serif" font-size="110" fill="#ffd54f">¿?</text>' +
        tutLabel(700, 560, "¿ESTÁS BIEN?"), "#45209e", "#170b38");
    case "rcp-respira":
      return tutSceneWrap(I("heart", 700, 280, 4.6) +
        '<path d="M430 470h150l34-70 52 130 38-60h220" fill="none" stroke="#7dffbe" stroke-width="16" stroke-linejoin="round"/>' +
        tutLabel(700, 610, "MIRA · ESCUCHA · SIENTE"), "#45209e", "#170b38");
    case "rcp-ventila":
      return tutSceneWrap(
        '<text x="700" y="330" text-anchor="middle" font-family="Anton,sans-serif" font-size="230" fill="#fff">30:2</text>' +
        '<path d="M420 430h560" stroke="#ffd54f" stroke-width="16" stroke-linecap="round"/>' +
        tutLabel(700, 545, "COMPRESIONES : VENTILACIONES"), "#45209e", "#170b38");
    case "evacua-ruta":
      return tutSceneWrap(
        '<path d="M240 600V360h340V180h380" fill="none" stroke="#7dffbe" stroke-width="30" stroke-dasharray="46 30" stroke-linecap="round"/>' +
        '<path d="M900 120l90 60-90 60z" fill="#7dffbe"/>' +
        '<rect x="150" y="520" width="180" height="130" fill="#37474f"/>' +
        I("exit", 980, 180, 2) + tutLabel(600, 640, "SIGUE LA RUTA VERDE"), "#0d5c33", "#04240f");
    case "evacua-humo":
      return tutSceneWrap(
        '<ellipse cx="560" cy="200" rx="300" ry="120" fill="rgba(210,220,230,.85)"/>' +
        '<ellipse cx="820" cy="150" rx="260" ry="105" fill="rgba(160,175,190,.85)"/>' +
        I("choke", 680, 470, 2.6) + tutLabel(680, 625, "AGÁCHATE: AIRE LIMPIO ABAJO"), "#37474f", "#0d1519");
    default:
      return tutSceneWrap(I("helmet", 700, 290, 4.4), "#263238", "#070d10");
  }
}
function quizStep(visual, h, choices, answer, ok, bad){
  return {visual:function(){ return tutScene(visual); }, h:h, p:"Toca la respuesta correcta.",
    quiz:{choices:choices, answer:answer, ok:ok, bad:bad}};
}

