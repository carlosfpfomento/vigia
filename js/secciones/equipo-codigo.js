/* js/secciones/equipo-codigo.js
   ================= Código explicado (bloques reales de esta página) ================= */
var CODE_BLOCKS = [
  { title:"1 · Estructura HTML de la página y el menú",
    explain:"La página es un solo archivo HTML. Arriba va la cabecera con el logo VIGÍA en SVG, en el centro la rejilla de paneles del menú (se rellena con JavaScript) y abajo la barra negra que describe la categoría seleccionada. Debajo hay una pantalla de categoría que se abre encima y una pancarta de confirmación. Todo lo demás (opciones, fichas, textos) lo genera el JavaScript dentro de estos huecos.",
    code:
'<div class="stage">\n' +
'  <header>\n' +
'    <div class="logo">  <!-- arco casco + latido ECG en SVG -->\n' +
'      <svg viewBox="0 0 64 64">...</svg>\n' +
'      <div class="brand"><span class="name">VIGÍA</span>\n' +
'        <small>prevención y primeros auxilios</small></div>\n' +
'    </div>\n' +
'  </header>\n' +
'  <nav class="menu" id="menu"></nav>   <!-- paneles: los crea el JS -->\n' +
'  <footer><div class="desc">...</div></footer>\n' +
'</div>\n' +
'<section class="screen" id="screen">  <!-- pantalla de cada categoría -->\n' +
'  <div class="head"><button class="back">← Volver</button>...</div>\n' +
'  <div class="opts" id="opts"></div>  <!-- aquí va cada submenú -->\n' +
'</section>' },
  { title:"2 · CSS del menú Smash y móvil estático",
    explain:"La rejilla usa CSS Grid con zonas con nombre: Teoría ocupa la columna grande de la izquierda y el resto se reparte como en Smash Bros Ultimate. Cada panel está inclinado con transform: skewX(-5deg) y recortado en diagonal con clip-path, con textura de semitonos. En móvil (max-width:720px) la rejilla cambia de forma y se quitan transiciones, zoom y brillo: el menú queda totalmente estático y fijo a pantalla completa.",
    code:
'.menu{display:grid;gap:16px;\n' +
'  grid-template-columns:1.55fr 1fr 1fr;\n' +
'  grid-template-rows:1.15fr 1fr .62fr;\n' +
'  grid-template-areas:"teoria rcp rcp"\n' +
'                      "teoria juegos test"\n' +
'                      "teoria equipo ajustes"}\n' +
'.tile{transform:skewX(-5deg);\n' +
'  clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,\n' +
'                    100% 100%,20px 100%,0 calc(100% - 20px))}\n' +
'@media (max-width:720px){   /* móvil estático */\n' +
'  .tile{transition:none}\n' +
'  .tile.active{transform:skewX(-5deg)}  /* sin zoom */\n' +
'  .tile .shine{display:none}\n' +
'}' },
  { title:"3 · JavaScript de navegación y apertura de categorías",
    explain:"Un mapa NAV dice qué panel hay a cada lado de cada uno, así las flechas y WASD se mueven por la rejilla igual que en un mando. Enter abre la categoría seleccionada y Esc vuelve. Al abrir, openScreen pinta la pantalla con los colores de la categoría, pone su animación de entrada y llama a la función que dibuja su submenú con el mismo sistema de paneles inclinados del menú principal, cambiando solo el color de la categoría.",
    code:
'var NAV = {\n' +
'  teoria:{right:"rcp", down:"teoria", ...},\n' +
'  rcp:{left:"teoria", down:"juegos", ...},\n' +
'  juegos:{left:"teoria", right:"test", up:"rcp", down:"equipo"},\n' +
'  ...\n' +
'};\n' +
'document.addEventListener("keydown", function(e){\n' +
'  if(screenMode && e.key === "Escape") goBack();\n' +
'  else if(dir){ setCurrent(NAV[current][dir], true); }\n' +
'  else if(e.key === "Enter") openScreen(modeById(current));\n' +
'});\n' +
'function openScreen(m){\n' +
'  screenEl.style.setProperty("--c1", m.c1);\n' +
'  screenEl.className = "screen open mode-" + m.id + " " + m.anim;\n' +
'  renderView();  // dibuja el submenú unificado de la categoría\n' +
'}' },
  { title:"4 · Datos de las secciones",
    explain:"Todo el contenido vive en una lista de datos llamada MODES: cada categoría guarda su título, descripción, colores, icono, sonido y sus opciones. El menú y los submenús se construyen leyendo esta lista, así cambiar un texto o una opción es tocar una línea. Por ejemplo, RCP solo tiene Tutorial, Empezar, Uso DEA y Atragantamiento, y Tipo test tiene Rápida, Completa, Repasar falladas y Contrarreloj.",
    code:
'{ id:"rcp", title:"RCP", sound:"monitor",\n' +
'  desc:"Reanimación cardiopulmonar...",\n' +
'  options:[\n' +
'    {t:"Tutorial", s:"Aprende la secuencia completa", icon:"cross"},\n' +
'    {t:"Empezar", s:"Elige a quién atiendes", icon:"play"},\n' +
'    {t:"Uso DEA", s:"Enciende y coloca los parches", icon:"dea"},\n' +
'    {t:"Atragantamiento", s:"Golpes y Heimlich", icon:"choke"}\n' +
'  ]},\n' +
'{ id:"test", title:"Tipo test", sound:"beep", options:[\n' +
'    {t:"Rápida", ...}, {t:"Completa", ...},\n' +
'    {t:"Repasar falladas", ...}, {t:"Contrarreloj", ...} ]}' },
  { title:"5 · Sonidos de obra con WebAudio",
    explain:"No hay archivos de sonido: se sintetizan con la Web Audio API. Un martillazo es un golpe de ruido grave más una nota que cae; el taladro es una onda de sierra que sube de tono con ruido agudo; el golpe metálico suma varias notas agudas que se apagan; el pitido de camión son dos pitidos cuadrados. Cada categoría tiene el suyo y el AudioContext se desbloquea con el primer toque, como exige el móvil.",
    code:
'var SOUNDS = {\n' +
'  hammer:function(){  // martillazo\n' +
'    noise(0.07,"lowpass",900,0.22);\n' +
'    tone(190,65,0.16,"sine",0.2);\n' +
'  },\n' +
'  drill:function(){   // taladro\n' +
'    tone(85,150,0.28,"sawtooth",0.07);\n' +
'    noise(0.28,"highpass",1800,0.045);\n' +
'  },\n' +
'  beep:function(){    // camión marcha atrás\n' +
'    tone(960,960,0.11,"square",0.05);\n' +
'    tone(960,960,0.11,"square",0.05,0.17);\n' +
'  }\n' +
'};\ndocument.addEventListener("pointerdown", ensureAudio);' },
  { title:"6 · Animaciones y movimiento reducido",
    explain:"Las animaciones usan solo transform, opacity y clip-path para ir fluidas. El logo se dibuja al entrar y su latido ECG pulsa; cada categoría entra con un barrido distinto (diagonal, desde abajo, zoom o lateral) y las opciones aparecen escalonadas con un pequeño retraso por elemento. El menú principal en móvil no se anima. Si se activa Movimiento reducido en Ajustes, la clase calm apaga todas las animaciones.",
    code:
'.screen.anim-diag{animation:wipeDiag .42s}\n' +
'@keyframes wipeDiag{\n' +
'  from{clip-path:polygon(0 0,0 0,-35% 100%,-35% 100%)}\n' +
'  to{clip-path:polygon(0 0,135% 0,100% 100%,0 100%)}}\n' +
'.rise{animation:rise .45s both;animation-delay:var(--d)}\n' +
'/* en JS: cada opción lleva style="--d:0.06s" escalonado */\n' +
'body.calm *{animation-duration:.01ms!important;\n' +
'            transition-duration:.01ms!important}' },
  { title:"7 · Ajustes y datos de la sesión",
    explain:"Los ajustes (sonido, vibración, movimiento reducido) y las fichas de Personal viven en variables de JavaScript durante la sesión: al tocar un interruptor cambia el valor y se aplica al momento. La información de la app y el código explicado se pueden copiar con un botón usando el portapapeles, para pegarlos en la bitácora o en la presentación.",
    code:
'var settings = { sound:true, vibration:true, calm:false, volume:0.7 };\n' +
'var people = [\n' +
'  {name:"", job:"Diseño"},\n' +
'  {name:"", job:"Programación"},\n' +
'  {name:"", job:"Pruebas"}\n' +
'];\n' +
'function copyText(text, btn){\n' +
'  navigator.clipboard.writeText(text).then(function(){\n' +
'    btn.textContent = "¡Copiado!";\n' +
'  });\n' +
'}' }
];
function codeAllText(){
  var out = ["VIGÍA — código explicado", ""];
  CODE_BLOCKS.forEach(function(b){
    out.push(b.title); out.push(b.explain); out.push(""); out.push(b.code); out.push(""); out.push("---"); out.push("");
  });
  return out.join("\n");
}

