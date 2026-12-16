/* js/minijuegos/entrena-en-la-obra.js
   ---- Minijuegos: entrena en la obra (detectar + evacuar) ---- */
var HAZARDS = [
  {x:18, y:34, icon:"box", label:"Cajas inestables"},
  {x:42, y:26, icon:"bolt", label:"Cable pelado"},
  {x:66, y:32, icon:"helmet", label:"Sin casco en la obra"},
  {x:86, y:44, icon:"sign", label:"Señal tapada"},
  {x:30, y:58, icon:"search", label:"Charco junto a enchufes"},
  {x:74, y:62, icon:"factory", label:"Máquina sin resguardo"}
];
function entrenaChapters(){
  return [
    {title:"Detecta el riesgo", steps:[
      {guide:false,
       visual:function(){
         var items = HAZARDS.map(function(hz, i){
           return '<div style="position:absolute;left:' + hz.x + '%;top:' + hz.y +
             '%;transform:translate(-50%,-50%);width:clamp(76px,15vmin,150px)">' +
             svgIcon(hz.icon, "") + '</div>';
         }).join("");
         return '<div style="position:absolute;inset:0;background:linear-gradient(180deg,#3a4a63 0 62%,#22304a 62.2% 100%)">' +
           '<div style="position:absolute;left:0;right:0;top:62%;height:8px;background:#ffd54f"></div>' +
           items + '</div>';
       },
       h:"Encuentra los 6 riesgos",
       p:"Toca cada peligro escondido en la escena. Van marcados con un círculo.",
       custom:function(visual, extra, api){
         var found = 0;
         var next = document.getElementById("tutNext");
         next.disabled = true;
         api.feedback("Encontrados: 0 de 6", true);
         HAZARDS.forEach(function(hz){
           var b = document.createElement("button");
           b.type = "button";
           b.className = "hotspot";
           b.style.left = hz.x + "%";
           b.style.top = hz.y + "%";
           b.setAttribute("aria-label", "Posible riesgo");
           b.dataset.title = "Posible riesgo";
           b.dataset.desc = "Toca si crees que aquí hay un peligro.";
           b.addEventListener("click", function(){
             if(b.classList.contains("found")) return;
             b.classList.add("found");
             b.textContent = "✓";
             found++;
             playSound("success"); buzz(14);
             api.feedback("¡" + hz.label + "! Encontrados: " + found + " de 6", true);
             if(found >= HAZARDS.length){
               api.enableNext();
               api.feedback("¡Los 6! Ojo de vigía. A evacuar.", true);
               next.focus({preventScroll:true});
             }
           });
           visual.appendChild(registerOpt(b));
         });
       }}
    ]},
    {title:"Evacuación exprés", steps:[
      {visual:function(){ return tutScene("proto-alarma"); }, h:"¡Suena la alarma!",
       p:"Estás en el taller. Sal con calma y sin ascensor."},
      quizStep("evacua-ruta", "¿Por dónde sales?",
        ["Por la ruta verde señalizada", "Por el atajo del almacén", "Espero a que pare", "En ascensor"], 0,
        "¡Eso es! Ruta verde, siempre.", "La ruta señalizada es la segura."),
      quizStep("evacua-humo", "Hay humo en el pasillo. ¿Cómo avanzas?",
        ["De pie y corriendo", "Agachado, cerca del suelo", "Con los ojos cerrados", "Vuelvo atrás"], 1,
        "¡Bien! Abajo el aire está limpio.", "El humo sube: agáchate."),
      {visual:function(){ return tutScene("proto-encuentro"); }, h:"¡Fuera y a salvo!",
       p:"Punto de encuentro y a contar que no falta nadie. Entrenamiento superado.",
       nextLabel:"Terminar ✓"}
    ]}
  ];
}

