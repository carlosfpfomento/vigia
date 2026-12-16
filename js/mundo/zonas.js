/* ---------- js/mundo/zonas.js : mapa y zonas ---------- */
var MUNDO_W = 98, MUNDO_H = 49;
var MUNDO_ZONES = [
  {id:"obra",       name:"La Obra",     x:0,  y:0,  w:32, h:24, floor:"#c9a877", alt:"#c2a06e", label:"rgba(90,58,20,.30)"},
  {id:"taller",     name:"El Taller",   x:33, y:0,  w:32, h:24, floor:"#9fb4c4", alt:"#97acbd", label:"rgba(30,55,80,.30)"},
  {id:"almacen",    name:"El Almacén",  x:66, y:0,  w:32, h:24, floor:"#b8a6c9", alt:"#b09ec2", label:"rgba(62,40,95,.30)"},
  {id:"vestuarios", name:"Vestuarios",  x:0,  y:25, w:32, h:24, floor:"#a8c8b0", alt:"#a0c1a8", label:"rgba(25,80,45,.30)"},
  {id:"hospital",   name:"El Hospital", x:33, y:25, w:32, h:24, floor:"#e8eef2", alt:"#e0e8ee", label:"rgba(160,30,45,.28)"},
  {id:"oficina",    name:"La Oficina",  x:66, y:25, w:32, h:24, floor:"#e6d3a8", alt:"#e0ca9e", label:"rgba(110,80,20,.30)"}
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
  mObs(58,35,4,3,"shelf","Medicinas","#ef9a9a")
];
/* Peligros en el suelo: pisarlos quita vida */
var MUNDO_HAZARDS = [
  {id:"cable",  x:20, y:16, w:4, h:1.6, type:"cable",  fixedBy:"riesgoCable",
   msg:"¡Un cable pelado! Te ha dado un calambrazo. Inspecciónalo y responde para arreglarlo."},
  {id:"charco", x:52, y:16, w:4, h:1.8, type:"puddle", fixedBy:null,
   msg:"¡Charco junto a las máquinas! Resbalón y golpe. Rodea los charcos."},
  {id:"aceite", x:76, y:16.4, w:4, h:1.6, type:"oil",  fixedBy:null,
   msg:"¡Aceite en el suelo! Resbalón y golpe. En el almacén, mira dónde pisas."}
];
function mundoZoneAt(x,y){
  for(var i=0;i<MUNDO_ZONES.length;i++){
    var z = MUNDO_ZONES[i];
    if(x >= z.x && x < z.x + z.w && y >= z.y && y < z.y + z.h) return z;
  }
  return null;
}
function mundoIsWallTile(tx,ty){
  if(tx < 0 || ty < 0 || tx >= MUNDO_W || ty >= MUNDO_H) return true;
  var onDivider = (tx === 32 || tx === 65 || ty === 24);
  if(!onDivider) return false;
  for(var i=0;i<MUNDO_DOORS.length;i++){
    var d = MUNDO_DOORS[i];
    if(tx >= d.x && tx < d.x + d.w && ty >= d.y && ty < d.y + d.h) return !mundoDoorOpen(d);
  }
  return true;
}
