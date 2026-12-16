
var MUNDO = null, mundoRAF = null, mundoResize = null;
function mundoNewState(){
  return {x:15.5, y:44.5, dir:"frente", moving:false, walkPhase:0, frame:0,
    hp:5, maxHp:5, quest:0, flags:{}, items:[], points:0, correct:0, wrong:0,
    keys:{}, camX:15.5, camY:44.5, respawn:{x:15.5,y:44.5}, invulnUntil:0,
    started:false, finished:false, startedAt:Date.now(), toastUntil:0, nearSpot:null, nearDoor:null,
    trail:[], lastTrail:0, musicOn:true, paused:false};
}
function mFlag(f){ return !!(MUNDO && MUNDO.flags[f]); }
function mundoSellos(){
  return ["selloObra","selloTaller","selloAlmacen","selloOficina","selloHospital"]
    .filter(function(f){ return mFlag(f); }).length;
}
function mundoCountFlags(list){ return list.filter(function(f){ return mFlag(f); }).length; }
function mundoObjective(){
  var q = MUNDO.quest;
  if(q === 0) return "Habla con Marta, la encargada de vestuarios";
  if(q === 1) return "Recoge tu casco del cofre brillante";
  if(q === 2) return "Sube a la Obra y habla con Paco, el capataz";
  if(q === 3) return "Inspecciona los 3 riesgos de la Obra (" +
    mundoCountFlags(["riesgoAndamio","riesgoCable","riesgoCarga"]) + "/3): andamio, cable y carga";
  if(q === 4) return "Vuelve con Paco a por el sello de la Obra";
  if(q === 5) return "Entra en el Taller y habla con Lucía";
  if(q === 6) return "En el Taller: revisa el taladro y encuentra las gafas (" +
    mundoCountFlags(["riesgoTaladro","gafas"]) + "/2)";
  if(q === 7) return "Vuelve con Lucía a por el sello del Taller";
  if(q === 8) return "Entra en el Almacén y habla con Omar";
  if(q === 9) return "En el Almacén: estantería, carretilla y chaleco (" +
    mundoCountFlags(["riesgoEstanteria","riesgoCarretilla","chaleco"]) + "/3)";
  if(q === 10) return "Vuelve con Omar a por el sello del Almacén";
  if(q === 11) return "Baja a la Oficina y habla con Sara";
  if(q === 12) return "Revisa los 3 puestos de la Oficina (" +
    mundoCountFlags(["puestoSilla","puestoPantalla","puestoCables"]) + "/3)";
  if(q === 13) return "Vuelve con Sara a por el sello de la Oficina";
  if(q === 14) return "Entra en el Hospital y habla con la doctora Nora";
  if(q === 15) return "Examen final: DEA, RCP, atragantamiento y botiquín (" +
    mundoCountFlags(["examDEA","examRCP","examAtrag","botiquin"]) + "/4)";
  if(q === 16) return "Entrega todo a la doctora Nora: ¡tu certificado te espera!";
  return "¡Certificado conseguido! Explora libremente o vuelve a Minijuegos";
}
function mundoGiveItem(id, name){
  if(MUNDO.items.indexOf(id) < 0){ MUNDO.items.push(id); MUNDO.points += 5; }
  MUNDO.flags[id] = true;
  playSound("success"); buzz([14,40,14]);
  mundoToast("¡Has conseguido: " + name + "!");
  mundoHUD();
}
function mundoGiveSello(flag, zoneName, nextQuest, doorName){
  MUNDO.flags[flag] = true;
  MUNDO.points += 25;
  MUNDO.quest = nextQuest;
  playSound("success"); buzz([18,50,18,50,30]);
  mundoToast("★ Sello de " + zoneName + " conseguido. Se abre: " + doorName);
  mundoHUD();
}


var MUNDO_STORY = [
  {at:0, title:"Capítulo 1 · El centro VIGÍA",
   text:"Hace años, un apagón dejó el centro a oscuras y un cable pelado casi provoca un incendio. El antiguo Vigía lo evitó recorriendo cada zona, sellando cada riesgo. Desde entonces, quien quiera el certificado debe repetir su ruta: cinco sellos, un examen y ninguna zona sin revisar."},
  {at:2, title:"Capítulo 2 · El casco",
   text:"Con el casco puesto ya eres, oficialmente, la persona que mira. Marta lo sabe: por eso te ha dado la ruta completa y no solo una zona."},
  {at:5, title:"Capítulo 3 · La Obra segura",
   text:"Paco guarda la foto del primer equipo en su caseta. Su sello no es un premio: es su firma diciendo «aquí se puede trabajar»."},
  {at:8, title:"Capítulo 4 · El Taller en orden",
   text:"Lucía dibuja la silueta de cada herramienta en su caja. El antiguo Vigía le enseñó que el orden también es un EPI."},
  {at:11, title:"Capítulo 5 · El Almacén despierto",
   text:"Omar perdió el chaleco el día del apagón y casi lo atropella una carretilla. Por eso su zona se revisa entera, pasillo a pasillo."},
  {at:14, title:"Capítulo 6 · La Oficina en silencio",
   text:"Sara descubrió que las lesiones de oficina no hacen ruido. Su sello protege espaldas y ojos, que también son del equipo."},
  {at:16, title:"Capítulo 7 · El examen",
   text:"La doctora Nora fue la enfermera que atendió al antiguo Vigía la noche del apagón. Su examen final es el último sello: saber salvar."},
  {at:17, title:"Final · Nuevo Vigía",
   text:"Cinco sellos, equipo completo y certificado en mano. El centro vuelve a tener Vigía, y la estrella del escudo ya lleva tu nombre."}
];
var MUNDO_MISSION_LIST = [
  "Habla con Marta, la encargada de vestuarios",
  "Recoge tu casco del cofre de los vestuarios",
  "Sube a la Obra y habla con Paco, el capataz",
  "Inspecciona andamio, cable y carga en la Obra",
  "Vuelve con Paco a por el sello de la Obra",
  "Entra en el Taller y habla con Lucía",
  "Revisa el taladro y encuentra las gafas",
  "Vuelve con Lucía a por el sello del Taller",
  "Entra en el Almacén y habla con Omar",
  "Estantería, carretilla y chaleco en el Almacén",
  "Vuelve con Omar a por el sello del Almacén",
  "Baja a la Oficina y habla con Sara",
  "Revisa silla, pantalla y cables de la Oficina",
  "Vuelve con Sara a por el sello de la Oficina",
  "Entra en el Hospital y habla con la doctora Nora",
  "Examen final: DEA, RCP, atragantamiento y botiquín",
  "Entrega todo a la doctora Nora",
  "¡Certificado de Vigía conseguido!"
];
var MUNDO_ITEMS = [
  {id:"casco", name:"Casco de seguridad", img:"assets/imagen-a98150acdb.png"},
  {id:"guantes", name:"Guantes de trabajo", img:"assets/imagen-45083e5280.png"},
  {id:"gafas", name:"Gafas de seguridad", img:"assets/imagen-c7b24e1569.png"},
  {id:"chaleco", name:"Chaleco reflectante", img:"assets/imagen-a52dc96ba0.png"},
  {id:"botas", name:"Botas de seguridad", img:"assets/imagen-7d34a6945b.png"},
  {id:"mascarilla", name:"Mascarilla", img:"assets/imagen-c7b24e1569.png"},
  {id:"botiquin", name:"Botiquín completo", img:"assets/imagen-d5050887bf.png"},
  {id:"tarjeta", name:"Tarjeta / certificado", img:"assets/imagen-62d71b694d.png"}
];
function mundoItemHave(it){
  if(it.id === "tarjeta") return !!(MUNDO && MUNDO.finished);
  return mFlag(it.id);
}
/* Objetivo actual para la estela guía de estrellitas */
var MUNDO_TARGET_BY_QUEST = ["marta","cofre-casco","paco",null,"paco","lucia",null,"lucia",
  "omar",null,"omar","sara",null,"sara","nora",null,"nora","trofeo"];
function mundoTargetSpot(){
  if(!MUNDO) return null;
  var id = MUNDO_TARGET_BY_QUEST[Math.min(MUNDO.quest, 17)];
  if(!id){
    var pending = MUNDO_SPOTS.filter(function(s){ return s.mark && s.mark() && s.kind === "object"; });
    if(pending.length){
      pending.sort(function(a,b){
        return Math.hypot(a.x-MUNDO.x,a.y-MUNDO.y) - Math.hypot(b.x-MUNDO.x,b.y-MUNDO.y);
      });
      return pending[0];
    }
    var chest = MUNDO_SPOTS.filter(function(s){ return s.kind === "chest" && s.mark && s.mark(); });
    return chest.length ? chest[0] : null;
  }
  for(var i=0;i<MUNDO_SPOTS.length;i++) if(MUNDO_SPOTS[i].id === id) return MUNDO_SPOTS[i];
  return null;
}

/* Al completar cada bloque de tarea, la misión avanza sola */
function mundoCheckObra(){
  mundoHUD();
  if(MUNDO.quest === 3 && mundoCountFlags(["riesgoAndamio","riesgoCable","riesgoCarga"]) === 3){
    MUNDO.quest = 4; mundoToast("¡Obra segura! Vuelve con Paco"); mundoHUD();
  }
}
function mundoCheckTaller(){
  mundoHUD();
  if(MUNDO.quest === 6 && mFlag("riesgoTaladro") && mFlag("gafas")){
    MUNDO.quest = 7; mundoToast("¡Taller listo! Vuelve con Lucía"); mundoHUD();
  }
}
function mundoCheckAlmacen(){
  mundoHUD();
  if(MUNDO.quest === 9 && mFlag("riesgoEstanteria") && mFlag("riesgoCarretilla") && mFlag("chaleco")){
    MUNDO.quest = 10; mundoToast("¡Almacén en orden! Vuelve con Omar"); mundoHUD();
  }
}
function mundoCheckOficina(){
  mundoHUD();
  if(MUNDO.quest === 12 && mundoCountFlags(["puestoSilla","puestoPantalla","puestoCables"]) === 3){
    MUNDO.quest = 13; mundoToast("¡Oficina ergonómica! Vuelve con Sara"); mundoHUD();
  }
}
function mundoCheckHospital(){
  mundoHUD();
  if(MUNDO.quest === 15 && mFlag("examDEA") && mFlag("examRCP") && mFlag("examAtrag") && mFlag("botiquin")){
    MUNDO.quest = 16; mundoToast("¡Examen aprobado! Entrega todo a la doctora Nora"); mundoHUD();
  }
}

