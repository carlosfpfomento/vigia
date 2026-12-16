/* js/secciones/rcp-fotos.js — muñecos de entrenamiento fotorrealistas */
var MUNECO_IMG = {
  bebe:"assets/imagen-78cf1d3d4b.webp",
  nino:"assets/imagen-19b70e9f03.webp",
  adolescente:"assets/imagen-124863a2fa.webp",
  adulto:"assets/imagen-b254b1b7bf.webp",
  mayor:"assets/imagen-242f227b96.webp"
};
var MUNECO_ALT = {
  bebe:"Muñeco de prácticas de bebé de plástico sobre esterilla, con dos dedos en el centro del pecho",
  nino:"Muñeco de prácticas infantil de plástico sobre esterilla, con una mano en el centro del pecho",
  adolescente:"Muñeco de prácticas adolescente de plástico sobre esterilla, con las dos manos en el centro del pecho",
  adulto:"Muñeco de prácticas adulto de plástico sobre esterilla, con las dos manos entrelazadas en el centro del pecho",
  mayor:"Muñeco de prácticas de persona mayor de plástico sobre esterilla, con las dos manos entrelazadas en el centro del pecho"
};
function munecoImg(id, cls){
  return '<img class="' + cls + '" src="' + MUNECO_IMG[id] + '" alt="' + esc(MUNECO_ALT[id]) + '" decoding="async">';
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

