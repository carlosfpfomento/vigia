/* js/secciones/equipo.js
   ---- Equipo: personal, información y código ---- */
function copyText(text, btn){
  var done = function(){
    var old = btn.textContent;
    btn.textContent = "¡Copiado!";
    playSound("clang"); buzz(14);
    setTimeout(function(){ btn.textContent = old; }, 1600);
  };
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text); done(); });
  } else { fallbackCopy(text); done(); }
}
function fallbackCopy(text){
  var ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand("copy"); }catch(e){}
  document.body.removeChild(ta);
}
function initials(name, job){
  var src = (name || "").trim() || (job || "").trim();
  if(!src) return "?";
  return src.split(/\s+/).slice(0,2).map(function(w){ return w.charAt(0).toUpperCase(); }).join("");
}
function renderEquipo(){
  setHead("Equipo", screenMode.desc);
  if(equipoTab === "menu"){
    optsEl.className = "opts";
    optsEl.innerHTML = "";
    var grid = document.createElement("div");
    grid.className = "subgrid count-2";
    [{t:"Personal", s:"Nombre y trabajo de cada persona, editables", icon:"team", tab:"personal", tag:"El grupo", img:"assets/imagen-23aa2b4f62.jpg"},
     {t:"Para clase", s:"Información de la app y código explicado, juntos", icon:"doc", tab:"clase", tag:"Bitácora y exposición", img:"assets/imagen-124863a2fa.webp"}
    ].forEach(function(o, i){
      grid.appendChild(subPanel(o, i, o.tag, null, function(){
        equipoTab = o.tab; playSound("clang"); buzz(12); renderView(true);
      }, i === 0));
    });
    optsEl.appendChild(grid);
    setOpt(0, false);
    return;
  }
  optsEl.className = "opts opts-equipo";
  optsEl.innerHTML = "";
  if(equipoTab === "personal"){ renderPersonal(); setOpt(0, false); return; }
  /* Para clase: información + código en el mismo sitio */
  var tabs = document.createElement("div");
  tabs.className = "tabs";
  [["info","Información de la app"],["codigo","Código explicado"]].forEach(function(t){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tab" + ((equipoTab === t[0] || (equipoTab === "clase" && t[0] === "info")) ? " on" : "");
    b.textContent = t[1];
    b.dataset.title = "Para clase · " + t[1];
    b.dataset.desc = t[0] === "info" ? "Toda la información de las categorías en texto, listo para copiar."
      : "Los bloques reales del código de la página, explicados en sencillo.";
    b.addEventListener("click", function(){
      equipoTab = t[0]; playSound("clang"); buzz(10); renderView(false);
    });
    tabs.appendChild(registerOpt(b));
  });
  optsEl.appendChild(tabs);
  if(equipoTab === "codigo") renderCode(); else renderInfo();
  setOpt(0, false);
}
function renderPersonal(){
  var colors = [["#2196f3","#0a2a6b","team"],["#00b39b","#004d40","gear"],["#ff7043","#bf360c","search"],
                ["#7b4dff","#2c0f66","heart"],["#ffb300","#bf360c","bolt"],["#546e7a","#102027","helmet"]];
  var split = document.createElement("div");
  split.className = "people-split";
  people.forEach(function(p, i){
    var c = colors[i % colors.length];
    var panel = document.createElement("div");
    panel.className = "person-split";
    panel.style.setProperty("--i", i);
    panel.style.background = "linear-gradient(160deg," + c[0] + " 0%," + c[1] + " 88%)";
    panel.innerHTML = svgIcon(c[2], "ps-ico") +
      '<span class="ps-num">Persona ' + (i + 1) + '</span>' +
      '<div class="ps-body">' +
        '<div class="ps-avatar" style="color:' + c[1] + '" aria-hidden="true">' + esc(initials(p.name, p.job)) + '</div>' +
        '<div class="ps-fields">' +
          '<label for="pname' + i + '">Nombre</label>' +
          '<input id="pname' + i + '" maxlength="30" placeholder="Escribe el nombre" value="' + esc(p.name) + '" autocomplete="off">' +
          '<label for="pjob' + i + '">Trabajo</label>' +
          '<input id="pjob' + i + '" class="job" maxlength="30" placeholder="Su trabajo en el equipo" value="' + esc(p.job) + '" autocomplete="off">' +
        '</div></div>';
    split.appendChild(panel);
    var nameIn = panel.querySelector("#pname" + i), jobIn = panel.querySelector("#pjob" + i);
    var avatar = panel.querySelector(".ps-avatar");
    nameIn.addEventListener("input", function(){ p.name = nameIn.value; avatar.textContent = initials(p.name, p.job); });
    jobIn.addEventListener("input", function(){ p.job = jobIn.value; avatar.textContent = initials(p.name, p.job); });
    nameIn.dataset.title = "Nombre · " + (p.name || "Persona " + (i + 1));
    nameIn.dataset.desc = "Toca el panel para agrandarlo y edita el nombre.";
    jobIn.dataset.title = "Trabajo";
    jobIn.dataset.desc = "Edita su trabajo en el equipo: diseño, programación, pruebas…";
    panel.addEventListener("pointerenter", function(){
      split.querySelectorAll(".person-split").forEach(function(el){ el.classList.remove("active"); });
      panel.classList.add("active");
    });
    registerOpt(nameIn); registerOpt(jobIn);
  });
  optsEl.appendChild(split);
  if(people.length < 6){
    var add = document.createElement("button");
    add.type = "button"; add.className = "addperson people-add";
    add.textContent = "+ Añadir persona";
    add.dataset.title = "Añadir persona";
    add.dataset.desc = "Añade otro panel diagonal al equipo.";
    add.addEventListener("click", function(){
      people.push({name:"", job:""});
      playSound("hammer"); renderView(false);
      var inputs = optsEl.querySelectorAll("input");
      if(inputs.length) inputs[inputs.length - 2].focus({preventScroll:true});
    });
    optsEl.appendChild(registerOpt(add));
  }
}
function docPanel(title, sub, bodyHTML, copyLabel, getText){
  var panel = document.createElement("div");
  panel.className = "docpanel rise";
  panel.innerHTML = '<div class="dhead">' + LOGO_SVG +
    '<div><h2>' + esc(title) + '</h2><small>' + esc(sub) + '</small></div>' +
    '<button type="button" class="copybtn">' + esc(copyLabel) + '</button></div>' +
    '<div class="docbody">' + bodyHTML + '</div>';
  optsEl.appendChild(panel);
  var btn = panel.querySelector(".copybtn");
  btn.dataset.title = copyLabel;
  btn.dataset.desc = sub;
  btn.addEventListener("click", function(){ copyText(getText(), btn); });
  registerOpt(btn);
  return panel;
}
function renderInfo(){
  docPanel("VIGÍA — Información de la app",
    "Todo lo que contiene, en texto claro. Cópialo para clase o la bitácora.",
    '<pre class="info">' + esc(appInfoText()) + '</pre>',
    "Copiar texto",
    function(){ return appInfoText(); });
}
function renderCode(){
  var html = CODE_BLOCKS.map(function(b, i){
    return '<div class="codeblock"><div class="chead"><b>' + esc(b.title) + '</b>' +
      '<button type="button" class="copybtn" data-block="' + i + '">Copiar bloque</button></div>' +
      '<p>' + esc(b.explain) + '</p><pre>' + esc(b.code) + '</pre></div>';
  }).join("");
  var panel = docPanel("Código explicado",
    "Bloques reales de esta página, explicados en sencillo.",
    html, "Copiar todo", function(){ return codeAllText(); });
  panel.querySelectorAll("[data-block]").forEach(function(btn){
    btn.dataset.title = "Copiar bloque";
    btn.dataset.desc = "Copia este bloque de código con su explicación.";
    btn.addEventListener("click", function(){
      var b = CODE_BLOCKS[Number(btn.getAttribute("data-block"))];
      copyText(b.title + "\n" + b.explain + "\n\n" + b.code, btn);
    });
    registerOpt(btn);
  });
}
