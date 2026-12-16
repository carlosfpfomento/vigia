/* js/core/datos-secciones.js
   ================= Datos de las secciones ================= */
var MODES = [
  { id:"teoria", cls:"t-teoria", tag:"Modo principal", title:"Teoría", anim:"anim-diag", sound:"hammer",
    desc:"Un recorrido guiado: señales, EPIs, riesgos y protocolos.",
    c1:"#ff2e4d", c2:"#8f001b", banner:"¡A aprender!", icon:IC.book, img:"assets/imagen-78cf1d3d4b.webp",
    options:[
      {t:"Recorrido guiado", s:"Señales, EPIs, riesgos y protocolos, paso a paso y tocando", icon:"book", img:"assets/imagen-78cf1d3d4b.webp"},
      {t:"Mini práctica", s:"Comprueba lo aprendido con retos cortos", icon:"play", img:"assets/imagen-19b70e9f03.webp"}
    ]},
  { id:"rcp", cls:"t-rcp", tag:"Emergencias", title:"RCP", anim:"anim-pop", sound:"monitor",
    desc:"Practica con el muñeco: comprime, usa el DEA y actúa.",
    c1:"#7b4dff", c2:"#2c0f66", banner:"¡A salvar!", icon:IC.heart, img:"assets/imagen-b254b1b7bf.webp",
    options:[
      {t:"Aprende RCP", s:"Elige muñeco y a comprimir: 30 compresiones y 2 ventilaciones, practicando", icon:"heart", hero:true, img:"assets/imagen-b254b1b7bf.webp"},
      {t:"Emergencias", s:"DEA y atragantamiento, breve y a practicar", icon:"dea", img:"assets/imagen-242f227b96.webp"},
      {t:"Minijuego", s:"Comprime al ritmo y salva al muñeco, o reflejos", icon:"pad", img:"assets/imagen-19b70e9f03.webp"}
    ]},
  { id:"juegos", cls:"t-juegos", tag:"Práctica", title:"Minijuegos", anim:"anim-up", sound:"drill",
    desc:"Entrena, salva con el DEA, memoriza señales… y explora el Mundo VIGÍA.",
    c1:"#00c2a8", c2:"#004d40", banner:"¡A jugar!", icon:IC.pad, img:"assets/imagen-19b70e9f03.webp",
    options:[
      {t:"Entrena en la obra", s:"Detecta los riesgos y evacua por la ruta segura", icon:"search", lvl:"Observación + ruta", img:"assets/imagen-242f227b96.webp"},
      {t:"Esquiva las cajas", s:"Reflejos en el almacén: que no te caiga nada encima", icon:"box", lvl:"Reflejos", img:"assets/imagen-124863a2fa.webp"},
      {t:"DEA contrarreloj", s:"Enciende, pega los parches, apártate y descarga: 3 víctimas", icon:"dea", lvl:"Contrarreloj", img:"assets/imagen-b254b1b7bf.webp"},
      {t:"Memoria de señales", s:"Parejas de señales y EPI contra el reloj", icon:"sign", lvl:"Memoria", img:"assets/imagen-78cf1d3d4b.webp"},
      {t:"Heimlich por ritmo", s:"5 golpes y 5 compresiones abdominales al compás", icon:"choke", lvl:"Ritmo", img:"assets/imagen-242f227b96.webp"},
      {t:"Jefe final", s:"Combate por turnos: responde y esquiva sus ataques", icon:"exam", lvl:"★ Examen final", img:"assets/imagen-23aa2b4f62.jpg"},
      {t:"Mundo VIGÍA", s:"Aventura 2D: explora 6 zonas, habla con la gente, cumple misiones y aprueba tests de riesgos", icon:"pad", lvl:"★ Aventura 2D", img:"assets/imagen-708fd52337.png"}
    ]},
  { id:"test", cls:"t-test", tag:"Examen", title:"Tipo test", anim:"anim-side", sound:"beep",
    desc:"Un solo test: elige modo dentro y a responder.",
    c1:"#ffb300", c2:"#bf360c", banner:"¡A examinar!", icon:IC.exam, img:"assets/imagen-124863a2fa.webp",
    options:[
      {t:"Haz el test", s:"Rápida, completa, contrarreloj o repasar falladas: se elige dentro", icon:"exam", img:"assets/imagen-124863a2fa.webp"}
    ]},
  { id:"equipo", cls:"t-equipo", tag:"Grupo", title:"Equipo", anim:"anim-diag", sound:"clang",
    desc:"Personal del grupo y todo para clase, en dos sitios.",
    c1:"#2196f3", c2:"#0a2a6b", banner:"¡En equipo!", icon:IC.team, img:"assets/imagen-23aa2b4f62.jpg", options:[] },
  { id:"ajustes", cls:"t-ajustes", tag:"Opciones", title:"Ajustes", anim:"anim-side", sound:"saw",
    desc:"Galería con tu personaje y los ajustes básicos.",
    c1:"#546e7a", c2:"#102027", banner:"¡Listo!", icon:IC.gear, img:"assets/imagen-242f227b96.webp", options:[] }
];
var NAV = {
  teoria:{right:"rcp",down:"teoria",up:"teoria",left:"teoria"},
  rcp:{left:"teoria",down:"juegos",right:"rcp",up:"rcp"},
  juegos:{left:"teoria",right:"test",up:"rcp",down:"equipo"},
  test:{left:"juegos",up:"rcp",down:"ajustes",right:"test"},
  equipo:{left:"teoria",right:"ajustes",up:"juegos",down:"equipo"},
  ajustes:{left:"equipo",up:"test",down:"ajustes",right:"ajustes"}
};

/* Personas para la RCP: bustos de maniquí de entrenamiento
   (plástico brillante, costuras, articulaciones y peana) */
function personSVG(kind){
  var cfg = {
    bebe:{plastic:"#f3c39a",plasticD:"#d99a68",hair:"#4a3226",head:27,cy:42,shoulders:54,band:"#ff8fab"},
    nino:{plastic:"#eebd93",plasticD:"#cf9257",hair:"#3a2a4d",head:21,cy:34,shoulders:62,band:"#00b39b"},
    adolescente:{plastic:"#eebd93",plasticD:"#cf9257",hair:"#1d1d2b",head:19,cy:31,shoulders:60,band:"#ffb300"},
    adulto:{plastic:"#e8b98d",plasticD:"#c98a52",hair:"#3a2a4d",head:19,cy:30,shoulders:68,band:"#7b4dff"},
    mayor:{plastic:"#e6b48c",plasticD:"#c0834e",hair:"#cfd8dc",head:19,cy:30,shoulders:64,band:"#546e7a"}
  }[kind];
  var cx = 40, r = cfg.head, cy = cfg.cy, x = cx - cfg.shoulders / 2, shY = cy + r + 13;
  var grey = kind === "mayor";
  return '<svg viewBox="0 0 80 104" aria-hidden="true">' +
    '<ellipse cx="40" cy="100" rx="27" ry="5" fill="rgba(0,0,0,.35)"/>' +
    /* peana de entrenamiento con tornillos */
    '<path d="M14 98h52l-5-9H19z" fill="#263238"/><rect x="35" y="82" width="10" height="10" fill="#37474f"/>' +
    '<circle cx="20" cy="94" r="2.2" fill="#90a4ae"/><circle cx="60" cy="94" r="2.2" fill="#90a4ae"/>' +
    '<rect x="29" y="90" width="22" height="5" rx="2" fill="' + cfg.band + '"/>' +
    /* brazos cortados con articulación de bola */
    '<circle cx="' + (x + 2) + '" cy="' + (shY + 8) + '" r="8" fill="' + cfg.plasticD + '"/>' +
    '<circle cx="' + (x + cfg.shoulders - 2) + '" cy="' + (shY + 8) + '" r="8" fill="' + cfg.plasticD + '"/>' +
    '<circle cx="' + (x + 2) + '" cy="' + (shY + 8) + '" r="3" fill="#78909c"/>' +
    '<circle cx="' + (x + cfg.shoulders - 2) + '" cy="' + (shY + 8) + '" r="3" fill="#78909c"/>' +
    /* torso de plástico desnudo, con placa de pecho y costura */
    '<path d="M' + x + ' 86c0-20 3-34 12-42 6-5 14-7 28-7s22 2 28 7c9 8 12 22 12 42z" fill="' + cfg.plastic + '"/>' +
    '<path d="M' + x + ' 86c0-20 3-34 12-42 3-2 7-4 12-5-7 15-9 31-8 47z" fill="rgba(255,255,255,.38)"/>' +
    '<path d="M' + (x + cfg.shoulders) + ' 86c0-20-3-34-12-42-3-2-7-4-12-5 7 15 9 31 8 47z" fill="rgba(120,64,28,.22)"/>' +
    '<ellipse cx="40" cy="' + (shY + 22) + '" rx="17" ry="13" fill="none" stroke="rgba(140,84,40,.55)" stroke-width="1.8" stroke-dasharray="4 3"/>' +
    '<path d="M40 ' + (shY + 4) + 'v34M27 ' + (shY + 15) + 'q13 7 26 0" stroke="rgba(140,84,40,.4)" stroke-width="1.8" fill="none"/>' +
    '<path d="M24 ' + (shY + 2) + 'q-4 22-2 42" stroke="rgba(255,255,255,.4)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    /* cuello con anillo de costura y cabeza moldeada */
    '<rect x="33" y="' + (cy + r - 7) + '" width="14" height="15" rx="5" fill="' + cfg.plasticD + '"/>' +
    '<path d="M32 ' + (cy + r + 3) + 'h16" stroke="rgba(120,64,28,.55)" stroke-width="2"/>' +
    '<ellipse cx="' + (cx - r + 1) + '" cy="' + cy + '" rx="4.5" ry="7" fill="' + cfg.plastic + '"/>' +
    '<ellipse cx="' + (cx + r - 1) + '" cy="' + cy + '" rx="4.5" ry="7" fill="' + cfg.plastic + '"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + cfg.plastic + '"/>' +
    '<ellipse cx="' + (cx - r * 0.42) + '" cy="' + (cy - r * 0.42) + '" rx="' + (r * 0.34) + '" ry="' + (r * 0.2) +
      '" fill="rgba(255,255,255,.65)" transform="rotate(-24 ' + (cx - r * 0.42) + ' ' + (cy - r * 0.42) + ')"/>' +
    /* pelo moldeado en el plástico, con estrías */
    '<path d="M' + (cx - r) + ' ' + (cy - 1) + 'a' + r + ' ' + (r * 1.02) + ' 0 0 1 ' + (r * 2) + ' 0l-3-' +
      (r * 0.36) + 'q-' + (r * 0.5) + ' -' + (r * 0.3) + ' -' + r + ' -' + (r * 0.3) + 'q-' + (r * 0.5) +
      ' 0 -' + (r * 0.94) + ' ' + (r * 0.3) + 'z" fill="' + cfg.hair + '"/>' +
    '<path d="M' + (cx - r * 0.62) + ' ' + (cy - r * 0.52) + 'q' + (r * 0.62) + ' -' + (r * 0.34) + ' ' +
      (r * 1.24) + ' 0M' + (cx - r * 0.4) + ' ' + (cy - r * 0.78) + 'q' + (r * 0.4) + ' -' + (r * 0.22) +
      ' ' + (r * 0.8) + ' 0" stroke="rgba(255,255,255,.35)" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    (kind === "bebe" ? '<path d="M40 ' + (cy - r + 3) + 'c1-8 10-10 13-3" fill="none" stroke="' + cfg.hair + '" stroke-width="4" stroke-linecap="round"/>' : '') +
    (grey ? '<circle cx="' + (cx + r * 0.78) + '" cy="' + (cy - r * 0.74) + '" r="7" fill="#cfd8dc"/>' : '') +
    /* cara moldeada: párpados cerrados, nariz, boca de vía aérea */
    '<path d="M' + (cx - r * 0.52) + ' ' + (cy + 2) + 'q' + (r * 0.2) + ' ' + (r * 0.17) + ' ' + (r * 0.4) +
      ' 0M' + (cx + r * 0.12) + ' ' + (cy + 2) + 'q' + (r * 0.2) + ' ' + (r * 0.17) + ' ' + (r * 0.4) +
      ' 0" stroke="#7a4a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M' + cx + ' ' + (cy + 4) + 'q4 7-1 11" stroke="rgba(140,84,40,.75)" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="' + cx + '" cy="' + (cy + r * 0.64) + '" rx="' + (r * 0.17) + '" ry="' + (r * 0.11) + '" fill="#8a4a3a"/>' +
    '<circle cx="' + (cx - r * 0.62) + '" cy="' + (cy + r * 0.38) + '" r="' + (r * 0.17) + '" fill="#ff9d8a" opacity=".5"/>' +
    '<circle cx="' + (cx + r * 0.62) + '" cy="' + (cy + r * 0.38) + '" r="' + (r * 0.17) + '" fill="#ff9d8a" opacity=".5"/>' +
    (grey ? '<path d="M' + (cx - r * 0.55) + ' ' + (cy - r * 0.3) + 'h' + (r * 0.42) + 'M' + (cx + r * 0.13) +
      ' ' + (cy - r * 0.3) + 'h' + (r * 0.42) + '" stroke="#eceff1" stroke-width="3" stroke-linecap="round"/>' : '') +
    '</svg>';
}

