/* js/secciones/rcp-contenido.js
   ---- RCP: Aprende (tutorial + práctica) y Emergencias (DEA + Heimlich) ---- */
function personPickerStep(){
  return {
    guide:false,
    visual:function(){ return '<div style="position:absolute;inset:0;background:radial-gradient(120% 130% at 50% 0%,#5b3ea8 0%,#241047 72%)"></div>'; },
    h:"Elige tu muñeco",
    p:"Cada edad se comprime distinto. Toca uno y a practicar.",
    hideNext:true,
    custom:function(visual, extra, api){
      var grid = document.createElement("div");
      grid.className = "tut-people";
      PEOPLE.forEach(function(person){
        var cfg = ANIM_CFG[person.id];
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tut-person" + (currentPerson.id === person.id ? " on" : "");
        b.innerHTML = munecoImg(person.id, "tut-person-photo") + "<b>" + esc(person.t) + "</b><small>" +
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
    {title:"Elige muñeco", steps:[personPickerStep()]},
    {title:"Antes", steps:[
      {guide:false,
       visual:function(){ return rcpAnimHTML(currentPerson); },
       h:"Antes de comprimir",
       p:"Cuatro cosas y a por el pecho del muñeco.",
       custom:function(visual){
         var stage = document.getElementById("animStage");
         if(stage){
           stage.classList.remove("playing"); stage.classList.add("paused");
           var warn = stage.querySelector(".warn");
           if(warn) warn.style.display = "none";
         }
         var chips = document.createElement("div");
         chips.className = "seq-chips";
         chips.innerHTML = "<span><b>1</b>Zona segura</span><span><b>2</b>¿Responde?</span>" +
           "<span><b>3</b>112 + DEA</span><span><b>4</b>¿Respira? 10 s</span>";
         visual.appendChild(chips);
       }}
    ]},
    {title:"Practica", steps:[
      {guide:false,
       visual:function(){ return rcpAnimHTML(currentPerson); },
       wire:function(){ wireAnim("rcp", ANIM_CFG[currentPerson.id].bpm); },
       h:"Mira las manos: " + p.t.toLowerCase(),
       p:cfg.technique + ", centro del pecho, " + cfg.label.split("·")[1].trim() +
         ", a " + cfg.bpm + "/min."},
      {guide:false,
       visual:function(){ return rcpAnimHTML(currentPerson) +
         '<div class="vital" id="vitalBox"></div>'; },
       h:"Ahora tú: 30 y 2",
       p:"Comprime al ritmo de " + cfg.bpm + "/min. Toca el botón, el pecho o Espacio.",
       custom:function(visual, extra, api){
         var stage = document.getElementById("animStage");
         if(stage){
           stage.classList.remove("playing");
           stage.classList.add("manual");
           stage.setAttribute("role", "button");
           stage.setAttribute("aria-label", "Pecho del muñeco: toca para comprimir");
         }
         vitalMount(document.getElementById("vitalBox"), cfg.bpm, true);
         var next = document.getElementById("tutNext");
         if(next) next.disabled = true;
         var btn = document.createElement("button");
         btn.type = "button";
         btn.id = "rcpPress";
         btn.className = "tut-btn next rcp-press";
         btn.style.setProperty("--beat", (60 / cfg.bpm) + "s");
         btn.innerHTML = "♥ Comprimir <span class=\"rcp-count\" id=\"rcpCount\">0<small>/30</small></span>";
         btn.dataset.title = "Comprimir";
         btn.dataset.desc = "Comprime el pecho del muñeco a " + cfg.bpm + " por minuto. En PC: Espacio.";
         var n = 0, vents = 0, good = 0, judged = 0, last = 0, done = false;
         function press(){
           if(done) return;
           if(stage){
             stage.classList.remove("user-press"); void stage.offsetWidth;
             stage.classList.add("user-press");
             setTimeout(function(){ stage.classList.remove("user-press"); }, 190);
           }
           buzz(12);
           if(n < 30){
             var now = performance.now();
             if(last){
               judged++;
               var ratio = (now - last) / (60000 / cfg.bpm);
               if(ratio >= 0.8 && ratio <= 1.25) good++;
             }
             last = now;
             n++;
             vitalPress();
             tone(720, 720, 0.06, "sine", 0.04);
             var count = document.getElementById("rcpCount");
             if(count) count.innerHTML = n + "<small>/30</small>";
             if(n === 30){
               btn.innerHTML = "Ventilar <span class=\"rcp-count\">0<small>/2</small></span>";
               api.feedback("¡30! Ahora 2 ventilaciones suaves, mirando que el pecho sube.", true);
               playSound("monitor");
             } else if(n % 10 === 0){
               api.feedback("¡Vas por " + n + "! Sigue el pulso del botón.", true);
             }
           } else if(vents < 2){
             vents++;
             tone(520, 660, 0.22, "sine", 0.05);
             btn.innerHTML = "Ventilar <span class=\"rcp-count\">" + vents + "<small>/2</small></span>";
             if(vents >= 2){
               done = true;
               btn.classList.add("done");
               btn.innerHTML = "✓ 30:2 completado";
               var pct = judged ? Math.round(good / judged * 100) : 100;
               api.feedback("¡Ciclo completo! Ritmo bueno en el " + pct + "% de las compresiones. " +
                 (pct >= 70 ? "¡Lo estás salvando!" : "Repite el ciclo hasta clavar el pulso."), pct >= 50);
               api.enableNext();
               playSound("success"); buzz([16, 40, 16]);
               if(next) next.focus({preventScroll:true});
             }
           }
         }
         btn.addEventListener("click", press);
         if(stage) stage.addEventListener("pointerdown", function(e){
           e.preventDefault(); press();
         });
         extra.appendChild(registerOpt(btn));
         btn.focus({preventScroll:true});
       }},
      {guide:false,
       visual:function(){ return rcpAnimHTML(currentPerson); },
       wire:function(){ wireAnim("rcp", ANIM_CFG[currentPerson.id].bpm); },
       h:"¡Ya sabes RCP!",
       p:"Repite 30:2 sin parar hasta que llegue ayuda o el DEA. ¿A por nota?",
       extraBtn:{label:"▶ Minijuego RCP", desc:"Practica al ritmo salvando al muñeco.",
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
       h:"DEA: enciende y escucha",
       p:"Parches: clavícula derecha y costado izquierdo. Al analizar y descargar, nadie toca.",
       extraBtn:{label:"▶ DEA contrarreloj", desc:"Practica la secuencia completa contra el reloj.",
         fn:function(){ miniKind = "dea"; view = "minijuego"; playSound("alarm"); renderView(true); }}},
      quizStep("proto-112", "El DEA dice «descarga recomendada». ¿Qué haces?",
       ["Sigo comprimiendo sin parar", "Me aparto, aviso y pulso el botón",
        "Quito los parches", "Apago el DEA"], 1,
       "¡Eso es! Apartarse y descargar.", "Nadie debe tocar a la persona en la descarga.")
    ]},
    {title:"Atragantamiento", steps:[
      {guide:false, visual:function(){ return chokeAnimHTML(); },
       wire:function(){ wireAnim("choke", 50); },
       h:"5 golpes y 5 compresiones",
       p:"Si tose, que tosa. Si no: inclínalo, 5 golpes entre omóplatos y 5 de Heimlich. Alterna y llama al 112.",
       extraBtn:{label:"▶ Heimlich por ritmo", desc:"Practica los 5 y 5 al compás hasta que salga el objeto.",
         fn:function(){ miniKind = "heimlich"; view = "minijuego"; playSound("horn"); renderView(true); }}},
      quizStep("proto-112", "Se atraganta, no tose y se pone azul. ¿Qué haces?",
       ["Darle agua", "5 golpes y 5 compresiones, y llamar al 112",
        "Meterle los dedos en la boca", "Esperar a que se le pase"], 1,
       "¡Perfecto! Golpes, compresiones y 112.", "Agua y dedos en la boca empeoran las cosas.")
    ]}
  ];
}

