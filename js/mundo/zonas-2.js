/* js/mundo/zonas.js : agua, lava y puentes (tiles pixel art) */
var MUNDO_TERRAIN = [
  {type:"water", x:1,  y:13, w:30, h:1.6, bridge:{x:14.4, y:12.8, w:3.2, h:2}, name:"canal de agua"},
  {type:"lava",  x:34, y:13, w:30, h:1.6, bridge:{x:47.4, y:12.8, w:3.2, h:2}, name:"canal de metal fundido"},
  {type:"water", x:67, y:13, w:30, h:1.6, bridge:{x:80.4, y:12.8, w:3.2, h:2}, name:"canal de agua"},
  {type:"water", x:44, y:36.4, w:6, h:2.2, bridge:null, name:"fuente del hospital"}
];
function mundoInRect(x,y,r,pad){
  pad = pad || 0;
  return x > r.x-pad && x < r.x+r.w+pad && y > r.y-pad && y < r.y+r.h+pad;
}
/* Decoración con los sprites de Carlos (equipo en paredes y bancos) */
var MUNDO_DECOR = [
  {x:13.2,y:29.2,w:1.7,h:1.5,sprite:"chaqueta"}, {x:19.4,y:29.2,w:1.3,h:1.9,sprite:"pantalon"},
  {x:24.8,y:32.6,w:1.5,h:0.8,sprite:"bota"}, {x:6.2,y:36.6,w:1.1,h:1.3,sprite:"escudo"},
  {x:55.4,y:5.2,w:1.2,h:1.1,sprite:"casco"}, {x:41.6,y:18.2,w:1,h:1.4,sprite:"guanteDelante"},
  {x:84.6,y:5.2,w:1.7,h:1.5,sprite:"chaquetaEspalda"}, {x:72.4,y:17.2,w:1.1,h:1.5,sprite:"guanteDetras"},
  {x:79.6,y:37.6,w:1.2,h:1.1,sprite:"cascoLado"}, {x:50.6,y:29.4,w:1.1,h:1.4,sprite:"cabeza"}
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

