
/* js/core/iconos.js
   ================= Iconos SVG reutilizables ================= */
var IC = {
  book:'<path d="M50 22C42 14 30 11 16 13v64c14-2 26 1 34 9 8-8 20-11 34-9V13c-14-2-26 1-34 9z" fill="#fff"/><path d="M50 22v64" stroke="#d90027" stroke-width="5"/><path d="M24 28c7-1 13 0 18 3M24 40c7-1 13 0 18 3M58 31c5-3 11-4 18-3M58 43c5-3 11-4 18-3" stroke="#d90027" stroke-width="4" stroke-linecap="round" fill="none"/>',
  heart:'<path d="M50 88S12 62 12 34a19 19 0 0 1 38-6 19 19 0 0 1 38 6c0 28-38 54-38 54z" fill="#fff"/><path d="M18 50h16l6-14 9 26 6-12h27" stroke="#5e35b1" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  pad:'<path d="M28 34h44a24 24 0 0 1 22 34l-6 12a10 10 0 0 1-16 3l-8-8H36l-8 8a10 10 0 0 1-16-3L6 68a24 24 0 0 1 22-34z" fill="#fff"/><path d="M30 48v16M22 56h16" stroke="#00796b" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="50" r="5" fill="#e4002b"/><circle cx="78" cy="60" r="5" fill="#ffb300"/>',
  exam:'<rect x="24" y="12" width="52" height="78" rx="7" fill="#fff"/><rect x="39" y="6" width="22" height="14" rx="4" fill="#e65100"/><path d="M34 38l6 6 12-13M34 62l6 6 12-13" stroke="#2e7d32" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 38h10M58 62h10" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>',
  team:'<circle cx="36" cy="34" r="15" fill="#fff"/><path d="M8 86c2-18 13-27 28-27s26 9 28 27z" fill="#fff"/><circle cx="70" cy="38" r="12" fill="#bbdefb"/><path d="M58 86c1-14 9-22 20-23 9 1 15 8 16 23z" fill="#bbdefb"/>',
  gear:'<path d="M50 12l6 13 14-4 3 14 14 3-4 14 11 9-11 9 4 14-14 3-3 14-14-4-6 13-6-13-14 4-3-14-14-3 4-14L9 61l11-9-4-14 14-3 3-14 14 4z" fill="#fff"/><circle cx="50" cy="50" r="14" fill="#263238"/>',
  sign:'<path d="M50 10L92 84H8z" fill="#ffd54f" stroke="#14141f" stroke-width="6" stroke-linejoin="round"/><path d="M50 38v22" stroke="#14141f" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="72" r="5" fill="#14141f"/>',
  helmet:'<path d="M18 62a32 32 0 0 1 64 0z" fill="#ffb300"/><rect x="42" y="22" width="16" height="18" rx="4" fill="#ff8f00"/><rect x="8" y="62" width="84" height="11" rx="5" fill="#e65100"/>',
  factory:'<path d="M12 88V44l24 14V44l24 14V30h16v58z" fill="#546e7a"/><rect x="66" y="14" width="12" height="24" fill="#37474f"/><circle cx="28" cy="72" r="6" fill="#ffd54f"/><circle cx="48" cy="72" r="6" fill="#ffd54f"/>',
  protocol:'<rect x="18" y="14" width="64" height="72" rx="8" fill="#fff"/><path d="M42 30h16v10h10v16H58v10H42V56H32V40h10z" fill="#e4002b"/>',
  cross:'<path d="M38 14h24v24h24v24H62v24H38V62H14V38h24z" fill="#e4002b"/>',
  play:'<circle cx="50" cy="50" r="40" fill="#e4002b"/><path d="M42 32l26 18-26 18z" fill="#fff"/>',
  dea:'<rect x="16" y="24" width="68" height="56" rx="10" fill="#ff7043"/><path d="M54 32L38 56h12l-6 18 20-26H52z" fill="#fff"/><path d="M34 24a16 12 0 0 1 32 0" fill="none" stroke="#37474f" stroke-width="7"/>',
  choke:'<circle cx="50" cy="26" r="15" fill="#ffb74d"/><path d="M22 90c3-22 14-33 28-33s25 11 28 33z" fill="#7b4dff"/><path d="M34 62l16 10 16-10" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>',
  search:'<circle cx="42" cy="42" r="26" fill="#b2dfdb" stroke="#fff" stroke-width="7"/><path d="M62 62l24 24" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M42 28v18" stroke="#e4002b" stroke-width="8" stroke-linecap="round"/><circle cx="42" cy="56" r="4.5" fill="#e4002b"/>',
  exit:'<rect x="12" y="16" width="76" height="52" rx="8" fill="#2e7d32"/><path d="M28 42h34M50 28l16 14-16 14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 84h32" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  box:'<path d="M50 12l36 18v40L50 88 14 70V30z" fill="#a1887f"/><path d="M14 30l36 18 36-18M50 48v40" stroke="#5d4037" stroke-width="6" fill="none"/><path d="M32 21l36 18" stroke="#d7ccc8" stroke-width="7"/>',
  bolt:'<path d="M56 6L24 56h20l-8 38 34-52H49z" fill="#ffb300" stroke="#e65100" stroke-width="4" stroke-linejoin="round"/>',
  doc:'<rect x="24" y="10" width="52" height="80" rx="6" fill="#fff" stroke="#b9a888" stroke-width="4"/><path d="M34 32h32M34 46h32M34 60h20" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>',
  redo:'<path d="M78 50a28 28 0 1 1-8-20" fill="none" stroke="#e65100" stroke-width="10" stroke-linecap="round"/><path d="M72 12v22H50" fill="none" stroke="#e65100" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
  timer:'<circle cx="50" cy="56" r="34" fill="#fff" stroke="#37474f" stroke-width="7"/><path d="M50 38v18l13 9M38 12h24M50 12v10" stroke="#e4002b" stroke-width="7" fill="none" stroke-linecap="round"/>',
  sound:'<path d="M14 40h14l22-18v56L28 60H14z" fill="#fff"/><path d="M60 34a20 20 0 0 1 0 32M70 24a32 32 0 0 1 0 52" stroke="#ffd54f" stroke-width="7" fill="none" stroke-linecap="round"/>',
  vibe:'<rect x="34" y="12" width="32" height="76" rx="8" fill="#fff"/><path d="M18 34v32M82 34v32M8 42v16M92 42v16" stroke="#ffd54f" stroke-width="7" stroke-linecap="round"/>',
  calm:'<path d="M14 66c14-26 24 8 36-18 10-22 22 4 36-14" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="84" r="6" fill="#ffd54f"/>',
  full:'<path d="M14 38V14h24M62 14h24v24M86 62v24H62M38 86H14V62" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
  chair:'<path d="M30 8h40v34H30z" fill="#c98a4b"/><rect x="38" y="16" width="24" height="18" fill="#8d5a2b"/><rect x="18" y="48" width="64" height="14" rx="4" fill="#00b39b"/><path d="M26 62v30M74 62v30" stroke="#8d5a2b" stroke-width="9" stroke-linecap="round"/>',
  code:'<path d="M36 28L14 50l22 22M64 28l22 22-22 22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 20L44 80" stroke="#ffd54f" stroke-width="8" stroke-linecap="round"/>'
};
function svgIcon(name, cls){
  return '<svg class="' + (cls || "oico") + '" viewBox="0 0 100 100" aria-hidden="true">' + IC[name] + '</svg>';
}
var LOGO_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true">' +
  '<path d="M8 36a24 24 0 0 1 48 0" fill="none" stroke="#14294d" stroke-width="3.5" stroke-linecap="round"/>' +
  '<path d="M4 38h56" stroke="#14294d" stroke-width="3.5" stroke-linecap="round"/>' +
  '<path d="M8 50h13l5-8 8 14 6-6h16" fill="none" stroke="#ff5a4e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

