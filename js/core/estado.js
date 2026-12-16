/* js/core/estado.js
   ================= Estado y referencias ================= */
var current = "teoria";
var screenMode = null, view = "options", optIndex = 0, optEls = [], equipoTab = "menu";
var menuEl = document.getElementById("menu");
var screenEl = document.getElementById("screen");
var optsEl = document.getElementById("opts");
var readyEl = document.getElementById("ready");
var tileEls = {};
function modeById(id){ return MODES.filter(function(m){ return m.id === id; })[0]; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

