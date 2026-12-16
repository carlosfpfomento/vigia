/* js/core/sonidos.js
   ================= Sonidos de obra (WebAudio, sin archivos) ================= */
var audioCtx = null, noiseBuf = null, masterGain = null;
function audioOut(ctx){
  if(!masterGain){
    masterGain = ctx.createGain();
    var comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20; comp.ratio.value = 8; comp.attack.value = 0.004; comp.release.value = 0.18;
    masterGain.connect(comp); comp.connect(ctx.destination);
  }
  masterGain.gain.value = settings.volume * 0.9;
  return masterGain;
}
function vary(v){ return v * (0.94 + Math.random() * 0.12); }
function ensureAudio(){
  if(!settings.sound) return null;
  try{
    if(!audioCtx){
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var len = audioCtx.sampleRate;
      noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for(var i=0;i<len;i++) d[i] = Math.random()*2-1;
    }
    if(audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }catch(e){ return null; }
}
function tone(freqA, freqB, dur, type, vol, delay){
  var ctx = ensureAudio(); if(!ctx) return;
  var t = ctx.currentTime + (delay || 0);
  var o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || "sine";
  o.frequency.setValueAtTime(freqA, t);
  if(freqB) o.frequency.exponentialRampToValueAtTime(Math.max(freqB,1), t + dur);
  g.gain.setValueAtTime(vol || 0.08, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(audioOut(ctx));
  o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, filterType, freq, vol, delay, freqEnd){
  var ctx = ensureAudio(); if(!ctx) return;
  var t = ctx.currentTime + (delay || 0);
  var src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
  var f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.setValueAtTime(freq, t);
  if(freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
  var g = ctx.createGain();
  g.gain.setValueAtTime(vol || 0.1, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(audioOut(ctx));
  src.start(t); src.stop(t + dur + 0.02);
}
var SOUNDS = {
  hammer:function(){ /* martillazo sordo y corto */
    noise(0.05,"lowpass",620,0.13); tone(vary(150),58,0.13,"sine",0.12);
  },
  drill:function(){ /* taladro breve y suave */
    tone(vary(78),128,0.2,"triangle",0.05); noise(0.2,"bandpass",1400,0.028,0,2200);
  },
  saw:function(){ /* sierra lejana, sin chirrido */
    noise(0.26,"bandpass",1100,0.04,0,1700); tone(210,330,0.26,"triangle",0.022);
  },
  clang:function(){ /* golpe metálico amortiguado */
    [392,587,880].forEach(function(f,i){ tone(vary(f),f*0.99,0.3-i*0.06,"sine",0.045-i*0.01); });
    noise(0.03,"bandpass",2200,0.03);
  },
  beep:function(){ /* marcha atrás de camión, volumen bajo */
    tone(740,740,0.1,"sine",0.035); tone(740,740,0.1,"sine",0.035,0.16);
  },
  monitor:function(){ /* pitido de monitor cómodo */
    tone(660,660,0.1,"sine",0.05); tone(660,660,0.1,"sine",0.05,0.2);
  },
  zap:function(){ /* DEA: aviso y descarga suaves */
    tone(520,520,0.09,"sine",0.05); noise(0.14,"lowpass",1600,0.07,0.1); tone(180,70,0.18,"sine",0.07,0.1);
  },
  tap:function(){ /* clic de menú tipo Smash + correa de casco */
    noise(0.025,"bandpass",2600,0.035); tone(vary(520),380,0.05,"triangle",0.035);
  },
  helmet:function(){ noise(0.04,"bandpass",1800,0.05); tone(300,190,0.07,"triangle",0.05,0.03); },
  horn:function(){ tone(233,233,0.32,"triangle",0.045); tone(294,294,0.32,"triangle",0.035); },
  heartbeat:function(){ tone(58,44,0.14,"sine",0.14); tone(52,40,0.12,"sine",0.1,0.17); },
  success:function(){ [523,659,784].forEach(function(f,i){ tone(f,f,0.16,"triangle",0.05,i*0.09); }); },
  fail:function(){ tone(220,164,0.24,"triangle",0.05); },
  alarm:function(){ tone(587,587,0.14,"sine",0.04); tone(440,440,0.14,"sine",0.04,0.17); }
};
function playSound(name){ if(settings.sound && SOUNDS[name]) SOUNDS[name](); }
function buzz(ms){ if(settings.vibration && navigator.vibrate) navigator.vibrate(ms); }
document.addEventListener("pointerdown", function(){ ensureAudio(); }, {passive:true});

