/* js/secciones/teoria.js */
function renderTeoria(){
  setHead("Teoría", screenMode.desc);
  renderGeneric(["Paso a paso", "A practicar"], function(o){
    if(o.t === "Mini práctica") startTutorial("Teoría · Mini práctica", teoriaPracticeChapters);
    else startTutorial("Teoría", teoriaChapters);
  });
  setOpt(0, false);
}
