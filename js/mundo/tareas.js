/* ---------- js/mundo/tareas.js : estado, misiones y objetivos ---------- */
var MUNDO = null, mundoRAF = null, mundoResize = null;
function mundoNewState(){
  return {x:15.5, y:44.5, dir:"frente", moving:false, walkPhase:0, frame:0,
    hp:5, maxHp:5, quest:0, flags:{}, items:[], points:0, correct:0, wrong:0,
    keys:{}, camX:15.5, camY:44.5, respawn:{x:15.5,y:44.5}, invulnUntil:0,
    started:false, finished:false, startedAt:Date.now(), toastUntil:0, nearSpot:null, nearDoor:null,
    trail:[], lastTrail:0, musicOn:true, paused:false,
    coins:0, xp:0, levelSeen:1, rpgLever:0, eventAt:0, eventIdx:0};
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
  if(MUNDO.items.indexOf(id) < 0){ MUNDO.items.push(id); MUNDO.points += 5; mundoGainXp(15); }
  MUNDO.flags[id] = true;
  playSound("success"); buzz([14,40,14]);
  mundoToast("¡Has conseguido: " + name + "!");
  mundoHUD();
}
function mundoGiveSello(flag, zoneName, nextQuest, doorName){
  MUNDO.flags[flag] = true;
  MUNDO.points += 25;
  mundoGainCoins(10); mundoGainXp(30);
  MUNDO.quest = nextQuest;
  playSound("success"); buzz([18,50,18,50,30]);
  mundoToast("★ Sello de " + zoneName + " conseguido. Se abre: " + doorName);
  mundoHUD();
}

