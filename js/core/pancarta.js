/* js/core/pancarta.js
   ================= Pancarta ================= */
function choose(name){
  stopAnimTimers();
  var banner = document.getElementById("readyBanner");
  banner.style.setProperty("--c1", screenMode.c1);
  banner.style.setProperty("--c2", screenMode.c2);
  document.getElementById("readyTitle").textContent = screenMode.banner;
  document.getElementById("readyText").textContent = name;
  readyEl.classList.add("open");
  playSound(screenMode.sound);
  setTimeout(function(){ playSound("hammer"); }, 160);
  buzz([25, 40, 60]);
  document.getElementById("readyBtn").focus({preventScroll:true});
}
function closeReady(){
  readyEl.classList.remove("open");
  playSound("clang");
  if(optEls[optIndex]) optEls[optIndex].focus({preventScroll:true});
}
document.getElementById("readyBtn").addEventListener("click", closeReady);
readyEl.addEventListener("click", function(e){ if(e.target === readyEl) closeReady(); });

document.addEventListener("keyup", function(e){
  if(view === "mundo") mundoKeyUp(e.key);
  if(e.key === " " && view === "rcpgame" && typeof gameRelease === "function") gameRelease();
  if(view === "boss" && BOSS && BOSS.keys){
    var dirMap = {ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",
                  ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down"};
    if(dirMap[e.key]) BOSS.keys[dirMap[e.key]] = false;
  }
});
/* ============================================================
   MUNDO VIGÍA — aventura 2D de explorar (estilo Undertale)
   Código partido por temas para separarlo luego en archivos:
     js/mundo/zonas.js    -> mapa, zonas, puertas y objetos
     js/mundo/npc.js      -> personajes, diálogos y preguntas
     js/mundo/tareas.js   -> misiones en cadena y objetivos
     js/mundo/mundo.js    -> motor: movimiento, cámara y dibujo
   ============================================================ */

