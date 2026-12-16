/* js/core/menu.js
   ================= Menú principal ================= */
MODES.forEach(function(m){
  var b = document.createElement("button");
  b.type = "button";
  b.className = "tile " + m.cls + (m.img ? " has-photo" : "");
  b.style.setProperty("--p1", m.c1);
  b.style.setProperty("--p2", m.c2);
  b.setAttribute("aria-label", m.title + ". " + m.desc);
  b.innerHTML = (m.img ? '<img class="tile-photo" src="' + m.img + '" alt="" decoding="async">' : '') +
    '<span class="shine"></span><span class="inner">' +
    '<span class="tag">' + m.tag + '</span>' +
    '<h2>' + m.title + '</h2><p>' + m.desc + '</p></span>';
  b.style.setProperty("--i", MODES.indexOf(m));
  b.addEventListener("pointerenter", function(e){
    if(e.pointerType === "mouse"){ setCurrent(m.id); playSound("tap"); }
  });
  b.addEventListener("focus", function(){ setCurrent(m.id); });
  b.addEventListener("click", function(){ setCurrent(m.id); openScreen(m); });
  menuEl.appendChild(b);
  tileEls[m.id] = b;
});
function setCurrent(id){
  current = id;
  MODES.forEach(function(m){ tileEls[m.id].classList.toggle("active", m.id === id); });
  var m = modeById(id);
  document.getElementById("descTitle").textContent = m.title;
  document.getElementById("descText").textContent = m.desc;
}
setCurrent("teoria");

