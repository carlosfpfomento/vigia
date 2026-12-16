/* js/mundo/tareas.js : historia de fondo, misiones y equipo */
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

