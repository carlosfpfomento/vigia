/* ---------- js/mundo/zonas.js : mapa y zonas ---------- */
var MUNDO_W = 98, MUNDO_H = 49;
var MUNDO_ZONES = [
  {id:"obra",       name:"La Obra",     x:0,  y:0,  w:32, h:24, kind:"dirt",   floor:"#8a6a44", alt:"#7d6040", hi:"#a8855c", lo:"#5f452c", label:"rgba(255,240,200,.20)"},
  {id:"taller",     name:"El Taller",   x:33, y:0,  w:32, h:24, kind:"metal",  floor:"#4c5a68", alt:"#455360", hi:"#6b7d8c", lo:"#303c46", label:"rgba(200,230,255,.18)"},
  {id:"almacen",    name:"El Almacén",  x:66, y:0,  w:32, h:24, kind:"concrete",floor:"#5c5568", alt:"#544e60", hi:"#7a7288", lo:"#3a3546", label:"rgba(230,220,255,.18)"},
  {id:"vestuarios", name:"Vestuarios",  x:0,  y:25, w:32, h:24, kind:"tile",   floor:"#3f6b58", alt:"#38604f", hi:"#5c8a72", lo:"#27473a", label:"rgba(210,255,230,.18)"},
  {id:"hospital",   name:"El Hospital", x:33, y:25, w:32, h:24, kind:"hospital",floor:"#b9c8cc", alt:"#aebfc4", hi:"#e6f0f2", lo:"#7e969e", label:"rgba(160,30,45,.20)"},
  {id:"oficina",    name:"La Oficina",  x:66, y:25, w:32, h:24, kind:"wood",   floor:"#8a5f3a", alt:"#7f5734", hi:"#a8794c", lo:"#5f3f24", label:"rgba(255,235,200,.18)"}
];
/* Puertas en los muros que separan zonas; cada una pide un sello */
var MUNDO_DOORS = [
  {id:"d-obra",    x:15, y:24, w:2, h:1, gate:"casco",        name:"Puerta a la Obra",
   locked:"Cerrada. Sin tu casco no entras en la Obra: recógelo en el cofre de los vestuarios."},
  {id:"d-taller",  x:32, y:11, w:1, h:2, gate:"selloObra",    name:"Puerta al Taller",
   locked:"Cerrada. Paco tiene la llave: termina su tarea en la Obra y te dará el sello."},
  {id:"d-almacen", x:65, y:11, w:1, h:2, gate:"selloTaller",  name:"Puerta al Almacén",
   locked:"Cerrada. Lucía tiene la llave: termina su tarea en el Taller y te dará el sello."},
  {id:"d-oficina", x:81, y:24, w:2, h:1, gate:"selloAlmacen", name:"Puerta a la Oficina",
   locked:"Cerrada. Omar tiene la llave: termina su tarea en el Almacén y te dará el sello."},
  {id:"d-hospital",x:65, y:36, w:1, h:2, gate:"selloOficina", name:"Puerta al Hospital",
   locked:"Cerrada. Sara tiene la llave: termina su tarea en la Oficina y te dará el sello."},
  {id:"d-atajo",   x:32, y:36, w:1, h:2, gate:null,           name:"Atajo a Vestuarios", locked:""}
];
function mundoDoorOpen(d){ return !d.gate || !!(MUNDO && MUNDO.flags[d.gate]); }
/* Muebles y obstáculos sólidos de cada zona: x,y,w,h en casillas */
function mObs(x,y,w,h,type,label,color){ return {x:x,y:y,w:w,h:h,type:type,label:label||"",color:color||"#8d6e63"}; }
var MUNDO_OBSTACLES = [
  /* Vestuarios */
  mObs(3,27,8,1.6,"locker","Taquillas","#546e7a"), mObs(21,27,8,1.6,"locker","Taquillas","#546e7a"),
  mObs(5,34,5,1.2,"bench","","#a1887f"), mObs(22,34,5,1.2,"bench","","#a1887f"),
  mObs(3,41,4,2.4,"plant","","#43a047"), mObs(26,41,3,2.4,"plant","","#43a047"),
  mObs(22,38,5,1.2,"bench","","#a1887f"), mObs(5,38,4,1.2,"bench","","#a1887f"),
  mObs(28,34,2.6,2.4,"plant","","#43a047"),
  /* Obra */
  mObs(3,3,7,3.4,"scaffold","Andamio","#90a4ae"), mObs(24,4,5,3,"crates","Material","#a1887f"),
  mObs(21,6,3.4,2,"load","Carga","#ffb300"), mObs(5,19,6,2,"crates","Ladrillos","#b08968"),
  mObs(24,18,4,2,"crates","","#a1887f"), mObs(17,20,4,2,"crates","","#b08968"),
  mObs(12,18,1,1,"cone","","#ff7043"),
  mObs(19,19,1,1,"cone","","#ff7043"), mObs(8,12,1,1,"cone","","#ff7043"),
  /* Taller */
  mObs(39,3,7,2.6,"machine","Taladro","#607d8b"), mObs(52,3,8,2.2,"bench","Banco de trabajo","#8d6e63"),
  mObs(36,16,6,2.2,"bench","","#8d6e63"), mObs(58,15,4,4,"shelf","Herramientas","#78909c"),
  mObs(45,19,7,2,"crates","Piezas","#a1887f"), mObs(36,8,4,2,"crates","","#a1887f"),
  /* Almacén */
  mObs(69,3,8,2.4,"shelf","Estantería","#7e57c2"), mObs(86,3,8,2.4,"shelf","Estantería","#7e57c2"),
  mObs(88,14,4,2.6,"forklift","Carretilla","#ffb300"), mObs(70,15,5,3,"crates","Cajas","#a1887f"),
  mObs(76,19,5,2,"crates","","#b08968"), mObs(83,16,4,2.4,"crates","","#a1887f"),
  /* Oficina */
  mObs(69,28,6,2,"desk","Puesto 1","#a1887f"), mObs(86,28,6,2,"desk","Puesto 2","#a1887f"),
  mObs(69,40,6,2,"desk","","#a1887f"), mObs(86,40,6,2,"desk","Puesto 3","#a1887f"),
  mObs(92,33,3,3,"plant","","#43a047"), mObs(68,33,2.6,3,"plant","","#43a047"),
  mObs(76,44,3,2.4,"plant","","#43a047"),
  /* Hospital */
  mObs(37,28,5,2.4,"bed","","#ffffff"), mObs(55,28,5,2.4,"bed","","#ffffff"),
  mObs(37,40,5,2.4,"bed","","#ffffff"), mObs(44,44,8,2,"desk","Recepción","#90caf9"),
  mObs(58,35,4,3,"shelf","Medicinas","#ef9a9a"),
  /* Exterior e interiores: casas, naturaleza y muebles */
  mObs(2,7,3.6,2.8,"house","Caseta de obra"), mObs(29,6.6,1.8,2.2,"tree"),
  mObs(28.2,16,2.2,1.4,"bush"), mObs(11.6,20.8,2.4,1.2,"flowers"), mObs(20.2,21.6,1.8,1.1,"rock"),
  mObs(30,19.6,1,1.8,"lamp"), mObs(12.2,3.6,1.2,1.4,"barrel"), mObs(27.6,21.8,3.4,1,"fence"),
  mObs(17,27,1.8,2.2,"wardrobe"), mObs(29.6,43.6,1,1.8,"lamp"),
  mObs(61.8,7.8,1.1,1.5,"extinguisher"), mObs(34.2,2.8,1.3,2,"ladder"), mObs(62.4,19.6,1.4,1.2,"toolbox"),
  mObs(94,9.6,1.4,1.6,"barrel"), mObs(67.2,9.8,1.4,1.6,"barrel"), mObs(94.4,19.4,1,1.8,"lamp"),
  mObs(76,34,3.6,1.9,"sofa"), mObs(93.2,27.6,1.6,2,"wardrobe"),
  mObs(36.6,33.6,3.4,1.8,"sofa"), mObs(62.2,27.6,1.1,1.5,"extinguisher")
];
