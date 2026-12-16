/* js/secciones/rcp-contenido.js
   ---- RCP: Aprende (tutorial + práctica) y Emergencias (DEA + Heimlich) ---- */
function personPickerStep(){
  return {
    guide:false,
    visual:function(){ return tutScene("rcp-respuesta"); },
    h:"¿A quién atiendes?",
    p:"Toca una persona: el ritmo y la técnica cambian según su edad.",
    hideNext:true,
    custom:function(visual, extra, api){
      var grid = document.createElement("div");
      grid.className = "tut-people";
      PEOPLE.forEach(function(person){
        var cfg = ANIM_CFG[person.id];
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tut-person" + (currentPerson.id === person.id ? " on" : "");
        b.innerHTML = personSVG(person.id) + "<b>" + esc(person.t) + "</b><small>" +
          cfg.bpm + "/min · " + esc(cfg.label) + "</small>";
        b.dataset.title = person.t;
        b.dataset.desc = person.s + ". " + cfg.technique + ", " + cfg.bpm + " por minuto.";
        b.addEventListener("click", function(){
          currentPerson = person;
          playSound("monitor"); buzz(16);
          tutNext();
        });
        grid.appendChild(registerOpt(b));
      });
      visual.appendChild(grid);
      var next = document.getElementById("tutNext");
      if(next) next.style.display = "none";
    }
  };
}
function aprendeRcpChapters(){
  var p = currentPerson, cfg = ANIM_CFG[p.id];
  return [
    {title:"Elige persona", steps:[personPickerStep()]},
    {title:"La secuencia", steps:[
      {visual:function(){ return tutScene("rcp-seguridad"); }, h:"1 · Zona segura",
       p:"Antes de tocar a nadie: que el lugar sea seguro para ti."},
      {visual:function(){ return tutScene("rcp-respuesta"); }, h:"2 · ¿Responde?",
       p:"Sacúdelo por los hombros y pregúntale en voz alta: «¿estás bien?»."},
      {visual:function(){ return tutScene("proto-112"); }, h:"3 · Grita y llama al 112",
       p:"Que alguien llame al 112 y traiga un DEA. Tú no te separes de la persona."},
      {visual:function(){ return tutScene("rcp-respira"); }, h:"4 · ¿Respira?",
       p:"Abre la vía aérea y mira, escucha y siente. Máximo 10 segundos."}
    ]},
    {title:"Comprime", steps:[
      {guide:false,
       visual:function(){ return rcpAnimHTML(currentPerson); },
       wire:function(){ wireAnim("rcp", ANIM_CFG[currentPerson.id].bpm); },
       h:"5 · Comprime así: " + p.t.toLowerCase(),
       p:cfg.technique + ", en el centro del pecho, " + cfg.label.split("·")[1].trim() +
         ", a " + cfg.bpm + " por minuto. Mira las manos."},
      {guide:false,
       visual:function(){ return rcpAnimHTML(currentPerson) +
         '<div class="vital" id="vitalBox" style="top:64px"></div>'; },
       h:"6 · Practica el ritmo",
       p:"Toca COMPRIMIR al ritmo de " + cfg.bpm + "/min y mira cómo reacciona: si aciertas, lo salvas.",
       custom:function(visual, extra, api){
         wireAnim("rcp", cfg.bpm);
         vitalMount(document.getElementById("vitalBox"), cfg.bpm, true);
         var btn = document.createElement("button");
         btn.type = "button";
         btn.className = "tut-btn next";
         btn.style.marginTop = "14px";
         btn.textContent = "♥ Comprimir";
         btn.dataset.title = "Comprimir";
         btn.dataset.desc = "Toca al ritmo de " + cfg.bpm + " por minuto.";
         var n = 0;
         btn.addEventListener("click", function(){
           vitalPress();
           n++;
           if(n >= 10) api.feedback("¡Buen ritmo! Ya puedes seguir.", true);
         });
         extra.appendChild(registerOpt(btn));
       }},
      {visual:function(){ return tutScene("rcp-ventila"); }, h:"7 · 30 compresiones, 2 ventilaciones",
       p:"Alterna 30 y 2. Si no sabes ventilar, comprime sin parar: también salva."},
      {visual:function(){ return tutScene("rcp-respira"); }, h:"¡Ya sabes RCP!",
       p:"No pares hasta que llegue ayuda, traigan el DEA o la persona reaccione.",
       extraBtn:{label:"▶ Minijuego RCP", desc:"Practica al ritmo salvando a la víctima.",
         fn:function(){ view = "rcpgame"; gamePhase = "person"; playSound("drill"); renderView(true); }},
       nextLabel:"Terminar ✓"}
    ]}
  ];
}
function emergenciasChapters(){
  return [
    {title:"DEA", steps:[
      {guide:false, visual:function(){ return deaAnimHTML(); },
       wire:function(){ wireAnim("dea", 110); },
       h:"DEA: enciéndelo y escucha",
       p:"El desfibrilador te habla y te guía. Enciéndelo en cuanto lo tengas."},
      {guide:false, visual:function(){ return deaAnimHTML(); },
       wire:function(){ wireAnim("dea", 110); },
       h:"Parches como en el dibujo",
       p:"Pecho descubierto y seco. Un parche bajo la clavícula derecha, otro en el costado izquierdo."},
      {guide:false, visual:function(){ return deaAnimHTML(); },
       wire:function(){ wireAnim("dea", 110); },
       h:"¡Apartarse! Nadie toca",
       p:"Cuando analice y cuando descargue, manos fuera. Luego, a comprimir otra vez."},
      quizStep("proto-112", "El DEA dice «descarga recomendada». ¿Qué haces?",
       ["Sigo comprimiendo sin parar", "Me aparto, aviso y pulso el botón",
        "Quito los parches", "Apago el DEA"], 1,
       "¡Eso es! Apartarse y descargar.", "Nadie debe tocar a la persona en la descarga.")
    ]},
    {title:"Atragantamiento", steps:[
      {guide:false, visual:function(){ return chokeAnimHTML(); },
       wire:function(){ wireAnim("choke", 50); },
       h:"Si tose, que tosa",
       p:"La tos es lo más eficaz. Anímale y vigila: si deja de toser, actúa."},
      {guide:false, visual:function(){ return chokeAnimHTML(); },
       wire:function(){ wireAnim("choke", 50); },
       h:"5 golpes en la espalda",
       p:"Inclínalo hacia delante y golpea seco entre los omóplatos con la palma."},
      {guide:false, visual:function(){ return chokeAnimHTML(); },
       wire:function(){ wireAnim("choke", 50); },
       h:"5 compresiones abdominales",
       p:"Puño sobre el ombligo, tira hacia dentro y hacia arriba. Alterna 5 y 5."},
      quizStep("proto-112", "Se atraganta, no tose y se pone azul. ¿Qué haces?",
       ["Darle agua", "5 golpes y 5 compresiones, y llamar al 112",
        "Meterle los dedos en la boca", "Esperar a que se le pase"], 1,
       "¡Perfecto! Golpes, compresiones y 112.", "Agua y dedos en la boca empeoran las cosas.")
    ]}
  ];
}
