/* js/core/rendimiento.js : pausa todo cuando la pestaña no se ve */
document.addEventListener("visibilitychange", function(){
  document.body.classList.toggle("page-hidden", document.hidden);
  if(audioCtx){
    if(document.hidden) audioCtx.suspend();
    else if(settings.sound) audioCtx.resume();
  }
  if(document.hidden && typeof MUNDO !== "undefined" && MUNDO) MUNDO.keys = {};
  if(document.hidden && typeof mundoStopMusic === "function") mundoStopMusic();
  if(!document.hidden && view === "mundo" && typeof mundoStartMusic === "function") mundoStartMusic();
});

