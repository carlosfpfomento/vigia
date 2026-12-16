/* js/core/datos-secciones.js
   ================= Datos de las secciones ================= */
var MODES = [
  { id:"teoria", cls:"t-teoria", tag:"Modo principal", title:"Teoría", anim:"anim-diag", sound:"hammer",
    desc:"Un recorrido guiado: señales, EPIs, riesgos y protocolos.",
    c1:"#ff2e4d", c2:"#8f001b", banner:"¡A aprender!", icon:IC.book,
    options:[
      {t:"Recorrido guiado", s:"Señales, EPIs, riesgos y protocolos, paso a paso y tocando", icon:"book"},
      {t:"Mini práctica", s:"Comprueba lo aprendido con retos cortos", icon:"play"}
    ]},
  { id:"rcp", cls:"t-rcp", tag:"Emergencias", title:"RCP", anim:"anim-pop", sound:"monitor",
    desc:"Aprende RCP, actúa en emergencias y practica al ritmo.",
    c1:"#7b4dff", c2:"#2c0f66", banner:"¡A salvar!", icon:IC.heart,
    options:[
      {t:"Aprende RCP", s:"Tutorial guiado: elige persona, mira y practica el ritmo", icon:"heart", hero:true},
      {t:"Emergencias", s:"DEA y atragantamiento, juntos y paso a paso", icon:"dea"},
      {t:"Minijuego", s:"Comprime al ritmo y salva a la víctima, o reflejos", icon:"pad"}
    ]},
  { id:"juegos", cls:"t-juegos", tag:"Práctica", title:"Minijuegos", anim:"anim-up", sound:"drill",
    desc:"Explora el Mundo VIGÍA, entrena, esquiva cajas… y vence al Jefe Final.",
    c1:"#00c2a8", c2:"#004d40", banner:"¡A jugar!", icon:IC.pad,
    options:[
      {t:"Entrena en la obra", s:"Detecta los riesgos y evacua por la ruta segura", icon:"search", lvl:"Observación + ruta"},
      {t:"Esquiva las cajas", s:"Reflejos en el almacén: que no te caiga nada encima", icon:"box", lvl:"Reflejos"},
      {t:"Jefe final", s:"Combate por turnos: responde y esquiva sus ataques", icon:"exam", lvl:"★ Examen final"},
      {t:"Mundo VIGÍA", s:"Aventura 2D: explora 6 zonas, habla con la gente, cumple misiones y aprueba tests de riesgos", icon:"pad", lvl:"★ Aventura 2D"}
    ]},
  { id:"test", cls:"t-test", tag:"Examen", title:"Tipo test", anim:"anim-side", sound:"beep",
    desc:"Un solo test: elige modo dentro y a responder.",
    c1:"#ffb300", c2:"#bf360c", banner:"¡A examinar!", icon:IC.exam,
    options:[
      {t:"Haz el test", s:"Rápida, completa, contrarreloj o repasar falladas: se elige dentro", icon:"exam"}
    ]},
  { id:"equipo", cls:"t-equipo", tag:"Grupo", title:"Equipo", anim:"anim-diag", sound:"clang",
    desc:"Personal del grupo y todo para clase, en dos sitios.",
    c1:"#2196f3", c2:"#0a2a6b", banner:"¡En equipo!", icon:IC.team, options:[] },
  { id:"ajustes", cls:"t-ajustes", tag:"Opciones", title:"Ajustes", anim:"anim-side", sound:"saw",
    desc:"Galería con tu personaje y los ajustes básicos.",
    c1:"#546e7a", c2:"#102027", banner:"¡Listo!", icon:IC.gear, options:[] }
];
var NAV = {
  teoria:{right:"rcp",down:"teoria",up:"teoria",left:"teoria"},
  rcp:{left:"teoria",down:"juegos",right:"rcp",up:"rcp"},
  juegos:{left:"teoria",right:"test",up:"rcp",down:"equipo"},
  test:{left:"juegos",up:"rcp",down:"ajustes",right:"test"},
  equipo:{left:"teoria",right:"ajustes",up:"juegos",down:"equipo"},
  ajustes:{left:"equipo",up:"test",down:"ajustes",right:"ajustes"}
};

/* Personas para la RCP */
function personSVG(kind){
  var skin="#f6c79b", skinD="#e0a173", hair="#3a2a4d";
  function face(cx,cy,r,old){
    return '<circle cx="'+(cx-r*0.36)+'" cy="'+cy+'" r="'+(r*0.11)+'" fill="#241047"/>' +
      '<circle cx="'+(cx+r*0.36)+'" cy="'+cy+'" r="'+(r*0.11)+'" fill="#241047"/>' +
      '<path d="M'+(cx-r*0.28)+' '+(cy+r*0.42)+'q'+(r*0.28)+' '+(r*0.22)+' '+(r*0.56)+' 0" stroke="#b96a4a" stroke-width="'+(r*0.13)+'" fill="none" stroke-linecap="round"/>' +
      '<circle cx="'+(cx-r*0.62)+'" cy="'+(cy+r*0.3)+'" r="'+(r*0.2)+'" fill="#ff9d8a" opacity=".65"/>' +
      '<circle cx="'+(cx+r*0.62)+'" cy="'+(cy+r*0.3)+'" r="'+(r*0.2)+'" fill="#ff9d8a" opacity=".65"/>' +
      (old ? '<path d="M'+(cx-r*0.55)+' '+(cy-r*0.32)+'h'+(r*0.4)+'M'+(cx+r*0.15)+' '+(cy-r*0.32)+'h'+(r*0.4)+'" stroke="#8a8aa0" stroke-width="'+(r*0.1)+'" stroke-linecap="round"/>' : '');
  }
  if(kind==="bebe") return '<svg viewBox="0 0 80 104" aria-hidden="true">' +
    '<ellipse cx="40" cy="100" rx="26" ry="5" fill="rgba(0,0,0,.25)"/>' +
    '<path d="M12 102c3-20 14-30 28-30s25 10 28 30z" fill="#ff8fab"/><path d="M12 102c3-20 14-30 28-30v30z" fill="#f2708f"/>' +
    '<circle cx="40" cy="48" r="26" fill="'+skin+'"/><path d="M14 48a26 26 0 0 1 52 0l-8-16H22z" fill="'+skinD+'" opacity=".35"/>' +
    '<path d="M40 22c1-9 12-11 15-3" fill="none" stroke="'+hair+'" stroke-width="5" stroke-linecap="round"/>' +
    face(40,48,20,false) + '<circle cx="40" cy="60" r="5" fill="#e56b8c"/></svg>';
  var cfg = {
    nino:{cloth:"#00b39b",clothD:"#00796b",hair:hair,head:17,cy:29,shoulders:64},
    adolescente:{cloth:"#ffb300",clothD:"#e65100",hair:"#14141f",head:15,cy:24,shoulders:58},
    adulto:{cloth:"#7b4dff",clothD:"#45209e",hair:hair,head:15,cy:23,shoulders:66},
    mayor:{cloth:"#546e7a",clothD:"#37474f",hair:"#cfd8dc",head:15,cy:23,shoulders:62}
  }[kind];
  var x = 40 - cfg.shoulders/2;
  return '<svg viewBox="0 0 80 104" aria-hidden="true">' +
    '<ellipse cx="40" cy="101" rx="27" ry="4.5" fill="rgba(0,0,0,.25)"/>' +
    '<path d="M'+x+' 102c1-30 9-46 '+(40-x)+' -48 10 0 19 6 24 16 4 8 6 19 7 32z" fill="'+cfg.cloth+'"/>' +
    '<path d="M40 54v48" stroke="'+cfg.clothD+'" stroke-width="4"/>' +
    '<path d="M29 56l11 13 11-13-5-4H34z" fill="#fff" opacity=".9"/>' +
    '<rect x="34" y="'+(cfg.cy+cfg.head-4)+'" width="12" height="14" rx="5" fill="'+skinD+'"/>' +
    '<circle cx="40" cy="'+cfg.cy+'" r="'+cfg.head+'" fill="'+skin+'"/>' +
    '<path d="M'+(40-cfg.head)+' '+(cfg.cy-2)+'a'+cfg.head+' '+cfg.head+' 0 0 1 '+(cfg.head*2)+' 0l-4-'+(cfg.head*0.62)+'H'+(40-cfg.head*0.72)+'z" fill="'+cfg.hair+'"/>' +
    face(40,cfg.cy+2,cfg.head*0.82,kind==="mayor") +
    (kind==="mayor" ? '<path d="M64 58v42M64 58a7 7 0 0 1 12 5" stroke="#8d6e63" stroke-width="5" fill="none" stroke-linecap="round"/>' : '') +
    '</svg>';
}
var PEOPLE = [
  {id:"bebe", t:"Bebé", s:"Menos de 1 año", steps:[
    "Comprueba si responde: tócale la planta del pie y háblale. Si no responde, grita pidiendo ayuda.",
    "Abre la vía aérea inclinando la cabeza solo un poco, a posición neutra.",
    "Da 5 ventilaciones suaves cubriendo su boca y nariz con tu boca.",
    "Comprime el centro del pecho con 2 dedos, unos 4 cm, a ritmo de 100-120 por minuto.",
    "Alterna 30 compresiones y 2 ventilaciones. Llama al 112 en cuanto puedas o pide que llamen."]},
  {id:"nino", t:"Niño", s:"De 1 a 8 años", steps:[
    "Comprueba si responde y grita pidiendo ayuda. Que alguien llame al 112.",
    "Abre la vía aérea inclinando la cabeza y elevando la barbilla.",
    "Da 5 ventilaciones de rescate, soplando hasta ver que el pecho sube.",
    "Comprime el centro del pecho con una mano, unos 5 cm, a 100-120 por minuto.",
    "Alterna 30 compresiones y 2 ventilaciones hasta que llegue ayuda o reaccione."]},
  {id:"adolescente", t:"Adolescente", s:"De 9 a 17 años", steps:[
    "Comprueba si responde: sacúdelo por los hombros y pregúntale en voz alta.",
    "Si no responde, que alguien llame al 112 y traiga un DEA.",
    "Comprime el centro del pecho con las dos manos, de 5 a 6 cm, a 100-120 por minuto.",
    "Alterna 30 compresiones y 2 ventilaciones si sabes ventilar.",
    "En cuanto llegue el DEA, enciéndelo y sigue sus instrucciones."]},
  {id:"adulto", t:"Adulto", s:"18 años o más", steps:[
    "Comprueba si responde y si respira con normalidad. Si no, actúa sin esperar.",
    "Llama al 112 o pide que llamen, y que traigan un DEA.",
    "Comprime el centro del pecho con las dos manos, de 5 a 6 cm, a 100-120 por minuto.",
    "Alterna 30 compresiones y 2 ventilaciones; si no ventilas, comprime sin parar.",
    "Usa el DEA en cuanto llegue y sigue sus órdenes de voz."]},
  {id:"mayor", t:"Persona mayor", s:"Edad avanzada", steps:[
    "Comprueba si responde y respira. Habla alto y claro, puede oír mal.",
    "Llama al 112 y pide un DEA; avisa de su edad y de cualquier medicación que veas.",
    "Comprime el centro del pecho con las dos manos, de 5 a 6 cm, a 100-120 por minuto. No dudes por miedo a hacer daño: comprimir es lo que salva.",
    "Alterna 30 compresiones y 2 ventilaciones si sabes ventilar.",
    "Coloca los parches del DEA en cuanto llegue y sigue sus instrucciones."]}
];
var RCP_INFO = {
  "Tutorial":{t:"Tutorial de RCP", s:"La secuencia completa", steps:[
    "Seguridad: comprueba que el lugar es seguro para ti y para la persona.",
    "Respuesta: sacúdela por los hombros y pregúntale «¿estás bien?» en voz alta.",
    "Ayuda: si no responde, grita pidiendo ayuda y que alguien llame al 112.",
    "Respiración: abre la vía aérea y mira, escucha y siente si respira con normalidad, máximo 10 segundos.",
    "Compresiones: si no respira, empieza 30 compresiones en el centro del pecho y 2 ventilaciones.",
    "DEA: en cuanto llegue, enciéndelo, coloca los parches y sigue sus instrucciones sin parar las compresiones más de lo necesario."]},
  "Uso DEA":{t:"Uso del DEA", s:"Desfibrilador externo automático", steps:[
    "Enciende el DEA en cuanto lo tengas: él te irá guiando con su voz.",
    "Descubre el pecho de la persona y sécalo si está mojado.",
    "Coloca los parches como indica el dibujo: uno bajo la clavícula derecha y otro en el costado izquierdo.",
    "Aléjate cuando analice el ritmo y cuando avise de la descarga. Nadie debe tocar a la persona.",
    "Tras la descarga, reanuda las compresiones de inmediato y sigue las órdenes del DEA."]},
  "Atragantamiento":{t:"Atragantamiento", s:"Si no puede respirar ni toser", steps:[
    "Anímale a toser si todavía puede: la tos es lo más eficaz.",
    "Si no puede respirar, inclínalo hacia delante y dale hasta 5 golpes secos entre los omóplatos con la palma de la mano.",
    "Si sigue igual, haz hasta 5 compresiones abdominales (maniobra de Heimlich): puño sobre el ombligo y tira hacia dentro y hacia arriba.",
    "Alterna 5 golpes y 5 compresiones. Llama al 112 si no se resuelve.",
    "Si pierde el conocimiento, túmbalo y empieza la RCP."]}
};

/* Equipo: personal editable (solo durante la sesión) */
var people = [
  {name:"Carlos", job:"Diseño"},
  {name:"Juan", job:"Programación"},
  {name:"Fernando", job:"Pruebas"}
];
var settings = { sound:true, vibration:true, calm:false, volume:0.7, menuStyle:"clasico" };
