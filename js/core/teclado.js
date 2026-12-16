/* js/core/teclado.js
   ================= Teclado ================= */
document.addEventListener("keydown", function(e){
  var k = e.key;
  var intro = document.getElementById("equipoIntro");
  if(intro && intro.classList.contains("play")){ hideEquipoIntro(); if(k !== "Escape") return; }
  var typing = document.activeElement && document.activeElement.tagName === "INPUT";
  if(readyEl.classList.contains("open")){
    if(k === "Escape" || k === "Enter" || k === " "){ e.preventDefault(); closeReady(); }
    return;
  }
  if(screenMode){
    if(k === "Escape" && view === "mundo"){ mundoKeyDown(k, e); return; }
    if(k === "Escape"){ e.preventDefault(); if(typing) document.activeElement.blur(); goBack(); return; }
    if(view === "minijuego"){ miniKey(k, e); return; }
    if(view === "tutorial"){
      if(k === " "){
        var rp = document.getElementById("rcpPress");
        if(rp){ e.preventDefault(); if(!e.repeat) rp.click(); return; }
      }
      if(k === "ArrowRight"){ e.preventDefault();
        var nb = document.getElementById("tutNext");
        if(nb && !nb.disabled) nb.click(); }
      else if(k === "ArrowLeft"){ e.preventDefault(); tutPrev(); }
      else if(k >= "1" && k <= "4"){
        var chs = document.querySelectorAll(".tut-choice");
        if(chs[Number(k) - 1]) chs[Number(k) - 1].click();
      }
      return;
    }
    if(view === "testflow"){
      if(k >= "1" && k <= "4"){
        var tcs = document.querySelectorAll(".tut-choice");
        if(tcs[Number(k) - 1]) tcs[Number(k) - 1].click();
      } else if(k === "ArrowRight" || k === "Enter"){
        var tn = document.getElementById("testNext");
        if(tn && !tn.disabled){ e.preventDefault(); tn.click(); }
      }
      return;
    }
    if(view === "boss"){
      if(BOSS && BOSS.phase === "dodge" && BOSS.keys){
        var dirMap = {ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",
                      ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down"};
        if(dirMap[k]){ e.preventDefault(); BOSS.keys[dirMap[k]] = true; }
      } else if(k >= "1" && k <= "4"){
        var bcs = document.querySelectorAll(".tut-choice");
        if(bcs[Number(k) - 1]) bcs[Number(k) - 1].click();
      }
      return;
    }
    if(view === "juego"){
      if(k === "ArrowLeft" || k === "a" || k === "A"){ e.preventDefault(); if(dodge && dodge.move) dodge.move(-1); }
      else if(k === "ArrowRight" || k === "d" || k === "D"){ e.preventDefault(); if(dodge && dodge.move) dodge.move(1); }
      else if(k === " "){ e.preventDefault();
        var ds = document.getElementById("dodgeStart") || document.getElementById("dodgeRetry");
        if(ds && ds.offsetParent !== null) ds.click(); }
      return;
    }
    if(view === "mundo"){ mundoKeyDown(k, e); return; }
    if(view === "rcpgame"){
      if(k === "Shift"){ e.preventDefault(); gameCrouch(); }
      else if(k === " "){ e.preventDefault(); if(!e.repeat) gamePress(); }
      return;
    }
    if(view === "personaje"){
      if(k === "ArrowRight"){ e.preventDefault(); charTurn(1); }
      else if(k === "ArrowLeft"){ e.preventDefault(); charTurn(-1); }
      else if(k === "ArrowUp"){ e.preventDefault(); charSetDir("espalda"); }
      else if(k === "ArrowDown"){ e.preventDefault(); charSetDir("frente"); }
      else if(k === " "){ e.preventDefault(); charToggleWalk(); }
      return;
    }
    if(view === "muebles"){
      if(k === "ArrowRight"){ e.preventDefault(); furnChange(1); }
      else if(k === "ArrowLeft"){ e.preventDefault(); furnChange(-1); }
      else if(k === "a" || k === "A"){ furnRotate(-18); }
      else if(k === "d" || k === "D"){ furnRotate(18); }
      return;
    }
    if(typing) return;
    if(k === "ArrowDown" || k === "ArrowRight" || k === "s" || k === "S" || k === "d" || k === "D"){
      e.preventDefault();
      setOpt(Math.min(optIndex + 1, optEls.length - 1), true);
      if(optEls[optIndex]) optEls[optIndex].focus({preventScroll:true});
    } else if(k === "ArrowUp" || k === "ArrowLeft" || k === "w" || k === "W" || k === "a" || k === "A"){
      e.preventDefault();
      setOpt(Math.max(optIndex - 1, 0), true);
      if(optEls[optIndex]) optEls[optIndex].focus({preventScroll:true});
    } else if(k >= "1" && k <= "9" && view === "options" && screenMode.id !== "equipo" && optEls[Number(k) - 1]){
      setOpt(Number(k) - 1, false);
      optEls[optIndex].click();
    }
    return;
  }
  var dir = {ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",
             a:"left",d:"right",w:"up",s:"down",A:"left",D:"right",W:"up",S:"down"}[k];
  if(dir){
    e.preventDefault();
    var next = NAV[current][dir];
    if(next !== current) playSound("tap");
    setCurrent(next);
    tileEls[next].focus({preventScroll:true});
  } else if((k === "Enter" || k === " ") && document.activeElement === document.body){
    e.preventDefault();
    openScreen(modeById(current));
  }
});
