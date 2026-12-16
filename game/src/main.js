// Jelajah Nusantara Kembar — Twin Archipelago Expedition
// 12 scenes x 12 differences = 144. Collect 12 expedition journal stamps;
// one golden difference per scene pays a bonus. Original code and art.
'use strict';
var cv = document.getElementById('cv'), ctx = cv.getContext('2d');
var LX = 16, RX = 652, PY = 96;
var G = {
  mode: 'title', scene: 0, found: {}, foundBy: [], completed: {},
  score: 0, sceneScore: 0, streak: 0, bestStreak: 0, mistakes: 0,
  lives: 5, hints: 3, timeLeft: 240, zoom: false, mouse: {x:640,y:400},
  toast: '', toastT: 0, hintIdx: -1, hintT: 0, wrongMark: null, wrongT: 0,
  reticle: null, frozen: false, t: 0, lastTs: 0, starsBy: {}, msg: ''
};
for (var i = 0; i < 12; i++) G.foundBy.push(0);
var panelCache = {};
function panelCanvas(si, side) {
  var key = si + '-' + side;
  if (!panelCache[key]) {
    var c = document.createElement('canvas'); c.width = PW; c.height = PH;
    paintScene(c.getContext('2d'), SCENES[si], side === 1);
    panelCache[key] = c;
  }
  return panelCache[key];
}
function foundCount() { return Object.keys(G.found).length; }
function totalFound() { return G.foundBy.reduce(function(a,b){return a+b;},0); }
function stamps() { return Object.keys(G.completed).length; }
function mult() { return 1 + Math.min(4, Math.floor(G.streak / 3)); }
function totalStars() { var s=0; for (var k in G.starsBy) s+=G.starsBy[k]; return s; }

/* ---------- sound (synth, no files) ---------- */
var AC = null;
function beep(freq, dur, type, vol, slide) {
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, AC.currentTime + dur);
    g.gain.setValueAtTime(vol || 0.12, AC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
    o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + dur);
  } catch (e) {}
}
function sfx(name) {
  if (name === 'find') { beep(880, .16, 'sine', .14, 1320); }
  else if (name === 'gold') { beep(1046, .2, 'triangle', .16, 1568); setTimeout(function(){beep(1568,.25,'triangle',.14,2093);},110); }
  else if (name === 'wrong') { beep(180, .25, 'sawtooth', .08, 110); }
  else if (name === 'hint') { beep(660, .3, 'sine', .1, 990); }
  else if (name === 'win') { [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){beep(f,.32,'triangle',.15);}, i*130); }); }
  else if (name === 'click') { beep(520, .07, 'sine', .07); }
}

/* ---------- flow ---------- */
function startScene(si) {
  G.scene = si; G.found = {}; G.sceneScore = 0; G.streak = 0;
  G.lives = 5; G.hints = 3; G.timeLeft = 240; G.hintIdx = -1; G.wrongMark = null; G.mistakesScene = 0;
  G.mode = 'play';
  G.toast = 'Scene ' + (si+1) + '/12 — ' + SCENES[si].name + '  •  find 12 differences!';
  G.toastT = 3.2;
  panelCanvas(si, 0); panelCanvas(si, 1);
}
function findDiff(idx, quiet) {
  if (G.found[idx]) return false;
  var d = SCENES[G.scene].diffs[idx];
  G.found[idx] = true; G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
  var pts = (d.golden ? 500 : 100) * mult();
  G.score += pts; G.sceneScore += pts;
  G.foundBy[G.scene] = Math.max(G.foundBy[G.scene], foundCount());
  if (G.hintIdx === idx) G.hintIdx = -1;
  G.toast = (d.golden ? '★ GOLDEN! ' : '✓ ') + d.label + '  +' + pts;
  G.toastT = 2.6;
  if (!quiet) sfx(d.golden ? 'gold' : 'find');
  if (foundCount() >= 12) completeScene();
  return true;
}
function completeScene() {
  var bonus = Math.ceil(G.timeLeft) * 5 + G.lives * 100 + G.hints * 50;
  G.score += bonus; G.sceneScore += bonus; G.bonus = bonus;
  var stars = G.mistakesScene === 0 && G.timeLeft > 90 ? 3 : (G.timeLeft > 35 ? 2 : 1);
  G.starsBy[G.scene] = Math.max(G.starsBy[G.scene] || 0, stars);
  G.completed[G.scene] = true; G.foundBy[G.scene] = 12;
  G.mode = stamps() >= 12 ? 'campaign' : 'sceneWin';
  sfx('win');
}
function clickPanel(px, py, side) {
  if (G.mode !== 'play') return;
  var diffs = SCENES[G.scene].diffs, best = -1, bestD = 1e9;
  diffs.forEach(function(d, idx) {
    if (G.found[idx]) return;
    var dist = Math.hypot(d.x - px, d.y - py);
    if (dist < bestD) { bestD = dist; best = idx; }
  });
  if (best >= 0 && bestD <= 42) { findDiff(best); return; }
  // wrong click: penalty
  G.mistakes++; G.mistakesScene = (G.mistakesScene || 0) + 1;
  G.lives--; G.timeLeft = Math.max(0, G.timeLeft - 10); G.streak = 0;
  G.wrongMark = {x: px, y: py, side: side}; G.wrongT = 1.1;
  G.toast = '✗ Not a difference — −10s, lives ' + Math.max(0,G.lives) + '/5';
  G.toastT = 2.2; sfx('wrong');
  if (G.lives <= 0 || G.timeLeft <= 0) { G.mode = 'gameOver'; G.msg = G.lives <= 0 ? 'Out of lives' : 'Time up'; }
}
function useHint() {
  if (G.mode !== 'play' || G.hints <= 0) { if (G.hints<=0){G.toast='No hints left this scene';G.toastT=2;} return; }
  var left = SCENES[G.scene].diffs.map(function(d,i){return i;}).filter(function(i){return !G.found[i];});
  if (!left.length) return;
  G.hints--; G.hintIdx = left[Math.floor(Math.random()*left.length)]; G.hintT = 3;
  G.toast = '💡 Hint: follow the pulsing ring (' + G.hints + ' hints left)';
  G.toastT = 2.4; sfx('hint');
}

/* ---------- drawing UI ---------- */
var buttons = [];
function button(id, x, y, w, h, label, col, sub) {
  buttons.push({id:id, x:x, y:y, w:w, h:h});
  rr(ctx, x, y, w, h, 12);
  ctx.fillStyle = grad(ctx, x, y, x, y+h, [[0, col], [1, shade(col)]]);
  ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.stroke();
  textOut(ctx, label, x+w/2, y+h/2 - (sub?8:0), Math.min(19, w/ (label.length*0.62)), '#ffffff');
  if (sub) text(ctx, sub, x+w/2, y+h/2+13, 12, 'rgba(255,255,255,.92)', 'center', '700', 'Verdana, sans-serif');
}
function shade(hex) {
  var n = parseInt(hex.slice(1), 16);
  var r = Math.max(0,(n>>16)-46), g = Math.max(0,((n>>8)&255)-46), b = Math.max(0,(n&255)-46);
  return 'rgb('+r+','+g+','+b+')';
}
function chip(x, y, w, label, value, col) {
  rr(ctx, x, y, w, 52, 12); ctx.fillStyle = 'rgba(8,32,48,.78)'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.stroke();
  text(ctx, label, x+w/2, y+14, 11, col, 'center', '800', 'Verdana, sans-serif');
  textOut(ctx, value, x+w/2, y+36, 21, '#ffffff');
}
function drawHUD() {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 92, [[0,'#123a52'],[1,'#0b283c']]); ctx.fillRect(0,0,1280,92);
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(0,90,1280,3);
  var sc = SCENES[G.scene];
  text(ctx, 'JELAJAH NUSANTARA KEMBAR', 18, 20, 17, '#ffd23f', 'left', '900', 'Verdana, sans-serif');
  text(ctx, sc.name + ' • ' + sc.region, 18, 46, (sc.name+sc.region).length>30?20:24, '#ffffff', 'left', '700');
  var starStr = ''; for (var s=0;s<5;s++) starStr += s<sc.stars?'★':'☆';
  text(ctx, 'Scene '+(G.scene+1)+'/12   Difficulty '+starStr, 18, 74, 16, '#a8e6ff', 'left', '700', 'Verdana, sans-serif');
  chip(392, 14, 128, 'FOUND HERE', foundCount()+' / 12', '#7ef0a0');
  chip(528, 14, 128, 'TOTAL FOUND', totalFound()+' / 144', '#ffd23f');
  chip(664, 14, 104, 'TIME', fmtTime(G.timeLeft), G.timeLeft<45?'#ff8a8a':'#a8e6ff');
  chip(776, 14, 118, 'SCORE', String(G.score), '#ffb3d9');
  chip(902, 14, 104, 'STREAK', G.streak+'  ×'+mult(), '#ffc46b');
  // lives hearts
  text(ctx, 'LIVES', 1032, 24, 11, '#ff9db0', 'center', '800', 'Verdana, sans-serif');
  var hearts=''; for (var h=0;h<5;h++) hearts += h<G.lives?'♥':'♡';
  textOut(ctx, hearts, 1046, 50, 20, '#ff5d7a');
  text(ctx, 'mistakes '+G.mistakes, 1032, 76, 12, '#cfe8f5', 'center', '700', 'Verdana, sans-serif');
  button('hint', 1086, 12, 86, 52, '💡 HINT', '#d97706', G.hints+' left');
  button('zoom', 1086, 68, 86, 20, G.zoom?'ZOOM ON':'ZOOM', G.zoom?'#159947':'#31556e');
  button('map', 1180, 12, 86, 52, '◎ MAP', '#2470d8', '12 scenes');
  button('pause', 1180, 68, 86, 20, 'PAUSE', '#31556e');
  // remaining pips under panels handled in journal strip
}
function drawPanels() {
  [LX, RX].forEach(function(px, side) {
    ctx.save();
    rr(ctx, px-3, PY-3, PW+6, PH+6, 14); ctx.fillStyle = '#0a2436'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = side ? '#ffd23f' : '#7ef0a0'; ctx.stroke();
    ctx.beginPath(); rr(ctx, px, PY, PW, PH, 10); ctx.clip();
    ctx.drawImage(panelCanvas(G.scene, side), px, PY);
    // found rings + numbered labels on BOTH twins
    var sc = SCENES[G.scene];
    Object.keys(G.found).forEach(function(k) {
      var d = sc.diffs[+k];
      ctx.beginPath(); ctx.arc(px+d.x, PY+d.y, 40, 0, Math.PI*2);
      ctx.lineWidth = 6; ctx.strokeStyle = d.golden ? '#ffd23f' : '#22e584'; ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(px+d.x, PY+d.y, 46, 0, Math.PI*2); ctx.stroke();
      circ(ctx, px+d.x+34, PY+d.y-34, 15, d.golden ? '#d97706' : '#0f766e');
      ctx.lineWidth=2; ctx.strokeStyle='#fff'; ctx.beginPath(); ctx.arc(px+d.x+34,PY+d.y-34,15,0,Math.PI*2); ctx.stroke();
      textOut(ctx, String(+k+1), px+d.x+34, PY+d.y-34, 15, '#ffffff');
    });
    if (G.hintIdx >= 0 && G.hintT > 0) {
      var hd = sc.diffs[G.hintIdx], pr = 44 + Math.sin(G.t*7)*10;
      ctx.beginPath(); ctx.arc(px+hd.x, PY+hd.y, pr, 0, Math.PI*2);
      ctx.lineWidth = 6; ctx.strokeStyle = '#ffdf3f'; ctx.stroke();
      ctx.beginPath(); ctx.arc(px+hd.x, PY+hd.y, pr+13, 0, Math.PI*2);
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,120,180,.9)'; ctx.stroke();
      textOut(ctx, '💡', px+hd.x, PY+hd.y-pr-14, 26, '#ffffff');
    }
    if (G.wrongMark && G.wrongT > 0 && G.wrongMark.side === side) {
      var w = G.wrongMark;
      ctx.strokeStyle = '#ff3355'; ctx.lineWidth = 8; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(px+w.x-20,PY+w.y-20); ctx.lineTo(px+w.x+20,PY+w.y+20);
      ctx.moveTo(px+w.x+20,PY+w.y-20); ctx.lineTo(px+w.x-20,PY+w.y+20); ctx.stroke();
      circ(ctx, px+w.x, PY+w.y, 30, null); ctx.lineWidth=4; ctx.beginPath(); ctx.arc(px+w.x,PY+w.y,30,0,Math.PI*2); ctx.stroke();
    }
    if (G.reticle && side === 0) {
      var r = G.reticle;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px+r.x, PY+r.y, 26, 0, Math.PI*2); ctx.stroke();
      line(ctx, px+r.x-36, PY+r.y, px+r.x-14, PY+r.y, '#ffd23f', 4);
      line(ctx, px+r.x+14, PY+r.y, px+r.x+36, PY+r.y, '#ffd23f', 4);
      line(ctx, px+r.x, PY+r.y-36, px+r.x, PY+r.y-14, '#ffd23f', 4);
      line(ctx, px+r.x, PY+r.y+14, px+r.x, PY+r.y+36, '#ffd23f', 4);
    }
    ctx.restore();
    // panel caption
    rr(ctx, px+10, PY+10, 164, 32, 16); ctx.fillStyle='rgba(8,32,48,.82)'; ctx.fill();
    ctx.lineWidth=2; ctx.strokeStyle=side?'#ffd23f':'#7ef0a0'; ctx.stroke();
    text(ctx, side ? '◉ TWIN B — changed' : '◎ TWIN A — original', px+92, PY+27, 13, '#ffffff', 'center', '800', 'Verdana, sans-serif');
  });
  // centre divider badge: remaining
  circ(ctx, 640, PY+PH/2, 44, '#0b283c');
  ctx.lineWidth=4; ctx.strokeStyle='#ffd23f'; ctx.beginPath(); ctx.arc(640,PY+PH/2,44,0,Math.PI*2); ctx.stroke();
  textOut(ctx, String(12-foundCount()), 640, PY+PH/2-12, 36, '#ffd23f');
  text(ctx, 'LEFT', 640, PY+PH/2+20, 13, '#ffffff', 'center', '900', 'Verdana, sans-serif');
  // toast
  if (G.toastT > 0 && G.toast) {
    ctx.font = '800 20px Verdana, sans-serif';
    var tw = Math.min(980, ctx.measureText(G.toast).width + 48);
    rr(ctx, 640-tw/2, PY+PH-52, tw, 42, 21); ctx.fillStyle='rgba(8,32,48,.92)'; ctx.fill();
    ctx.lineWidth=2; ctx.strokeStyle='#ffd23f'; ctx.stroke();
    text(ctx, G.toast, 640, PY+PH-30, 20, '#ffffff', 'center', '800', 'Verdana, sans-serif');
  }
  if (G.zoom && G.mode === 'play') drawZoom();
}
function drawZoom() {
  var mx = G.mouse.x, my = G.mouse.y, side = mx >= RX ? 1 : 0;
  var px = side ? RX : LX;
  if (mx < px || mx > px+PW || my < PY || my > PY+PH) return;
  var R = 112, Z = 2.2, sx = mx-px, sy = my-PY;
  ctx.save();
  ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI*2); ctx.clip();
  ctx.fillStyle = '#0b283c'; ctx.fillRect(mx-R,my-R,R*2,R*2);
  ctx.drawImage(panelCanvas(G.scene, side), sx-R/Z, sy-R/Z, (R*2)/Z, (R*2)/Z, mx-R, my-R, R*2, R*2);
  // rings inside lens
  Object.keys(G.found).forEach(function(k){
    var d = SCENES[G.scene].diffs[+k];
    ctx.beginPath(); ctx.arc(mx+(d.x-sx)*Z, my+(d.y-sy)*Z, 40*Z, 0, Math.PI*2);
    ctx.lineWidth=6; ctx.strokeStyle=d.golden?'#ffd23f':'#22e584'; ctx.stroke();
  });
  ctx.restore();
  ctx.lineWidth=7; ctx.strokeStyle='#ffd23f'; ctx.beginPath(); ctx.arc(mx,my,R,0,Math.PI*2); ctx.stroke();
  ctx.lineWidth=3; ctx.strokeStyle='#0b283c'; ctx.beginPath(); ctx.arc(mx,my,R+6,0,Math.PI*2); ctx.stroke();
  line(ctx, mx+R*0.72, my+R*0.72, mx+R*0.72+44, my+R*0.72+44, '#8a5a2d', 16);
  rr(ctx, mx-62, my-R-38, 124, 30, 15); ctx.fillStyle='rgba(8,32,48,.92)'; ctx.fill();
  text(ctx, '🔍 ZOOM ×2.2', mx, my-R-22, 15, '#ffd23f', 'center', '900', 'Verdana, sans-serif');
}
function drawJournal() {
  var y = 650;
  ctx.fillStyle = grad(ctx,0,y,0,800,[[0,'#173f57'],[1,'#0b283c']]); ctx.fillRect(0,y,1280,150);
  ctx.fillStyle='#ffd23f'; ctx.fillRect(0,y,1280,3);
  text(ctx, '✦ EXPEDITION JOURNAL — stamps '+stamps()+'/12  •  ★ '+totalStars()+'/36  •  best streak '+G.bestStreak, 18, y+24, 17, '#ffd23f', 'left', '900', 'Verdana, sans-serif');
  // found pips for this scene
  for (var p=0;p<12;p++) {
    var px = 976+p*26;
    circ(ctx, px, y+24, 10, G.found[p] ? (SCENES[G.scene].diffs[p].golden?'#ffd23f':'#22e584') : 'rgba(255,255,255,.18)');
    ctx.lineWidth=2; ctx.strokeStyle='rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(px,y+24,10,0,Math.PI*2); ctx.stroke();
    text(ctx, String(p+1), px, y+25, 10, G.found[p]?'#08304a':'#cfe8f5', 'center', '900', 'Verdana, sans-serif');
  }
  text(ctx, 'this scene →', 962, y+24, 13, '#a8e6ff', 'right', '700', 'Verdana, sans-serif');
  // 12 stamp slots
  SCENES.forEach(function(sc, i) {
    var x = 42 + i*68, cy = y+80, done = !!G.completed[i], cur = i===G.scene;
    buttons.push({id:'scene'+i, x:x-32, y:cy-38, w:64, h:86});
    circ(ctx, x, cy, 31, done ? '#ffd23f' : 'rgba(255,255,255,.10)');
    ctx.lineWidth = cur?5:3; ctx.strokeStyle = cur?'#7ef0a0':(done?'#fff3b8':'rgba(255,255,255,.45)');
    ctx.setLineDash(done?[]:[6,5]); ctx.beginPath(); ctx.arc(x,cy,31,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
    if (done) { textOut(ctx,'✓',x,cy-10,26,'#7a4d00'); text(ctx, sc.stamp, x, cy+14, 11, '#7a4d00','center','900','Verdana, sans-serif'); }
    else text(ctx, String(i+1), x, cy, 22, '#cfe8f5','center','900','Verdana, sans-serif');
    var st=''; for(var s=0;s<sc.stars;s++) st+='★';
    text(ctx, st, x, cy+44, 11, '#ffd23f','center','700','Verdana, sans-serif');
  });
  // scene map mini-grid (right)
  text(ctx, 'SCENE MAP — tap a stamp to travel', 1262, y+52, 13, '#a8e6ff','right','800','Verdana, sans-serif');
  text(ctx, '★ golden diff = +500   •   H hint  Z zoom  M map  P pause  R restart', 1262, y+78, 14, '#ffffff','right','700','Verdana, sans-serif');
  text(ctx, 'Click a difference on EITHER twin. Wrong click: −10s & −1 ♥.', 1262, y+104, 14, '#cfe8f5','right','700','Verdana, sans-serif');
  button('restart', 1120, y+114, 142, 30, '↻ RESTART SCENE', '#7a3a5e');
}

function overlayCard(w,h){
  ctx.fillStyle='rgba(5,22,36,.72)'; ctx.fillRect(0,0,1280,800);
  var x=640-w/2, y=400-h/2;
  rr(ctx,x+8,y+12,w,h,26); ctx.fillStyle='rgba(0,0,0,.4)'; ctx.fill();
  rr(ctx,x,y,w,h,26); ctx.fillStyle=grad(ctx,x,y,x,y+h,[[0,'#fff8e7'],[1,'#ffe9c9']]); ctx.fill();
  ctx.lineWidth=5; ctx.strokeStyle='#d97706'; ctx.stroke();
  return {x:x,y:y,w:w,h:h};
}
function drawTitle(){
  // live scene behind title card
  drawHUD(); drawPanels(); drawJournal();
  ctx.fillStyle='rgba(5,22,36,.55)'; ctx.fillRect(0,0,1280,800);
  var c=overlayCard(900,560);
  text(ctx,'JELAJAH NUSANTARA KEMBAR',640,c.y+62,44,'#0b3a52','center','900');
  text(ctx,'Twin Archipelago Expedition',640,c.y+104,27,'#b45309','center','700');
  textOut(ctx,'12 SCENES  •  144 DIFFERENCES  •  12 JOURNAL STAMPS',640,c.y+146,23,'#0f766e');
  text(ctx,'Two twin paintings of Indonesia — 12 details quietly change on Twin B.',640,c.y+186,19,'#33566e','center','700','Verdana, sans-serif');
  text(ctx,'Click a difference on either twin. One ★ GOLDEN difference per scene pays +500.',640,c.y+214,18,'#33566e','center','700','Verdana, sans-serif');
  text(ctx,'Wrong click −10s and −1 ♥  •  3 hints & zoom lens every scene  •  streaks multiply score ×5',640,c.y+242,17,'#7a4d2d','center','700','Verdana, sans-serif');
  SCENES.forEach(function(sc,i){
    var col=i%3, row=Math.floor(i/3), x=c.x+70+col*280, y=c.y+286+row*42;
    circ(ctx,x,y,15,'#0f766e'); text(ctx,String(i+1),x,y+1,14,'#ffffff','center','900','Verdana, sans-serif');
    text(ctx,sc.name,x+24,y,16,'#17324a','left','700','Verdana, sans-serif');
  });
  button('start',490,c.y+462,300,62,'▶  START EXPEDITION','#159947','12 scenes • 144 differences');
}
function drawSceneWin(){
  drawHUD(); drawPanels(); drawJournal();
  var sc=SCENES[G.scene], c=overlayCard(620,470);
  circ(ctx,640,c.y+92,58,'#ffd23f'); ctx.lineWidth=5; ctx.strokeStyle='#d97706'; ctx.setLineDash([8,6]);
  ctx.beginPath(); ctx.arc(640,c.y+92,58,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
  textOut(ctx,'✓',640,c.y+80,44,'#7a4d00'); text(ctx,sc.stamp,640,c.y+116,17,'#7a4d00','center','900','Verdana, sans-serif');
  text(ctx,'STAMP COLLECTED!  '+stamps()+'/12',640,c.y+176,30,'#0b3a52','center','900','Verdana, sans-serif');
  text(ctx,sc.name+' complete — 12/12 found',640,c.y+210,20,'#b45309','center','700','Verdana, sans-serif');
  var st=G.starsBy[G.scene]||1, ss=''; for(var s=0;s<3;s++) ss+=s<st?'★':'☆';
  textOut(ctx,ss,640,c.y+252,46,'#f5a623');
  text(ctx,'Scene score '+G.sceneScore+'  (time/lives/hints bonus +'+(G.bonus||0)+')',640,c.y+296,19,'#33566e','center','700','Verdana, sans-serif');
  text(ctx,'Total found '+totalFound()+'/144   •   Score '+G.score+'   •   Stars '+totalStars()+'/36',640,c.y+328,19,'#33566e','center','700','Verdana, sans-serif');
  var next=-1; for(var i=0;i<12;i++){ var j=(G.scene+1+i)%12; if(!G.completed[j]){next=j;break;} }
  if(next>=0) button('next',440,c.y+356,400,60,'▶ NEXT: '+(next+1)+'. '+SCENES[next].name,'#159947','Scene '+(next+1)+'/12 • 12 differences');
  G.nextScene=next;
}
function drawCampaign(){
  drawHUD(); drawPanels(); drawJournal();
  var c=overlayCard(760,500);
  textOut(ctx,'🏆',640,c.y+70,58,'#ffffff');
  text(ctx,'EXPEDITION COMPLETE!',640,c.y+132,40,'#0b3a52','center','900','Verdana, sans-serif');
  text(ctx,'12/12 stamps  •  144/144 differences  •  '+totalStars()+'/36 stars',640,c.y+176,23,'#b45309','center','800','Verdana, sans-serif');
  text(ctx,'Final score '+G.score+'   •   best streak '+G.bestStreak+'   •   mistakes '+G.mistakes,640,c.y+216,20,'#33566e','center','700','Verdana, sans-serif');
  SCENES.forEach(function(sc,i){
    var x=c.x+72+i*56, cy=c.y+282;
    circ(ctx,x,cy,25,'#ffd23f'); ctx.lineWidth=3; ctx.strokeStyle='#d97706'; ctx.setLineDash([6,4]);
    ctx.beginPath(); ctx.arc(x,cy,25,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
    text(ctx,'✓',x,cy-6,20,'#7a4d00','center','900','Verdana, sans-serif');
    text(ctx,sc.stamp,x,cy+12,9,'#7a4d00','center','900','Verdana, sans-serif');
  });
  button('again',470,c.y+346,340,60,'↻ PLAY AGAIN','#159947','fresh expedition, score reset');
  button('freeplay',470,c.y+418,340,48,'◎ FREE PLAY — PICK A SCENE','#2470d8');
}
function drawMap(){
  drawHUD(); drawPanels(); drawJournal();
  ctx.fillStyle='rgba(5,22,36,.78)'; ctx.fillRect(0,0,1280,800);
  var c=overlayCard(980,580);
  text(ctx,'◎ EXPEDITION MAP — 12 SCENES',640,c.y+52,34,'#0b3a52','center','900','Verdana, sans-serif');
  text(ctx,'Stamps '+stamps()+'/12  •  Total found '+totalFound()+'/144  •  Tap any scene to travel there',640,c.y+90,19,'#b45309','center','700','Verdana, sans-serif');
  SCENES.forEach(function(sc,i){
    var col=i%3,row=Math.floor(i/3),x=c.x+36+col*312,y=c.y+122+row*102;
    buttons.push({id:'scene'+i,x:x,y:y,w:296,h:88});
    rr(ctx,x,y,296,88,16); ctx.fillStyle=i===G.scene?'#d9f7e3':'#ffffff'; ctx.fill();
    ctx.lineWidth=3; ctx.strokeStyle=G.completed[i]?'#d97706':(i===G.scene?'#159947':'#b9cfdd'); ctx.stroke();
    circ(ctx,x+38,y+44,27,G.completed[i]?'#ffd23f':'#0f766e');
    text(ctx,G.completed[i]?'✓':String(i+1),x+38,y+45,22,G.completed[i]?'#7a4d00':'#ffffff','center','900','Verdana, sans-serif');
    text(ctx,sc.name,x+76,y+28,16,'#17324a','left','800','Verdana, sans-serif');
    var st=''; for(var s=0;s<5;s++) st+=s<sc.stars?'★':'☆';
    text(ctx,sc.region+'  '+st,x+76,y+54,14,'#b45309','left','700','Verdana, sans-serif');
    text(ctx,'found '+G.foundBy[i]+'/12',x+76,y+74,13,'#33566e','left','700','Verdana, sans-serif');
  });
  button('closeMap',540,c.y+512,200,48,'✕ CLOSE MAP','#31556e');
}
function drawSimpleOverlay(title,lines,btnId,btnLabel){
  drawHUD(); drawPanels(); drawJournal();
  var c=overlayCard(620,400);
  text(ctx,title,640,c.y+84,38,'#0b3a52','center','900','Verdana, sans-serif');
  lines.forEach(function(l,i){ text(ctx,l,640,c.y+142+i*36,20,'#33566e','center','700','Verdana, sans-serif'); });
  button(btnId,460,c.y+286,360,60,btnLabel,'#159947');
}
function draw(){
  buttons=[];
  ctx.fillStyle='#0b283c'; ctx.fillRect(0,0,1280,800);
  if(G.mode==='title') drawTitle();
  else if(G.mode==='sceneWin') drawSceneWin();
  else if(G.mode==='campaign') drawCampaign();
  else if(G.mode==='map') drawMap();
  else if(G.mode==='pause') drawSimpleOverlay('⏸ PAUSED',['Scene '+(G.scene+1)+'/12 — '+SCENES[G.scene].name,'Found '+foundCount()+'/12  •  Total '+totalFound()+'/144  •  Score '+G.score],'resume','▶ RESUME');
  else if(G.mode==='gameOver') drawSimpleOverlay('🧭 '+(G.msg||'Expedition paused'),['Scene '+(G.scene+1)+'/12 — '+SCENES[G.scene].name,'You found '+foundCount()+'/12 here. Retry with fresh time & lives.','Stamps '+stamps()+'/12  •  Total '+totalFound()+'/144  •  Score '+G.score],'retry','↻ RETRY THIS SCENE');
  else { drawHUD(); drawPanels(); drawJournal(); }
}
function tick(ts){
  var dt=G.lastTs?Math.min(0.05,(ts-G.lastTs)/1000):0; G.lastTs=ts;
  if(!G.frozen){
    G.t+=dt;
    if(G.toastT>0)G.toastT-=dt;
    if(G.hintT>0)G.hintT-=dt;
    if(G.wrongT>0)G.wrongT-=dt;
    if(G.mode==='play'){
      G.timeLeft-=dt;
      if(G.timeLeft<=0){ G.timeLeft=0; G.mode='gameOver'; G.msg='Time up'; }
    }
  }
  draw();
  requestAnimationFrame(tick);
}
/* ---------- input ---------- */
function toGame(e){
  var r=cv.getBoundingClientRect();
  return {x:(e.clientX-r.left)*1280/r.width, y:(e.clientY-r.top)*800/r.height};
}
function pressButton(id){
  sfx('click');
  if(id==='start'){ G.score=0;G.mistakes=0;G.bestStreak=0; startScene(0); }
  else if(id==='hint') useHint();
  else if(id==='zoom'){ G.zoom=!G.zoom; G.toast=G.zoom?'🔍 Zoom lens ON — move over a twin':'Zoom lens OFF'; G.toastT=1.8; }
  else if(id==='map'){ if(G.mode==='play'||G.mode==='campaign') G.mode='map'; }
  else if(id==='closeMap'){ G.mode='play'; }
  else if(id==='pause'){ if(G.mode==='play')G.mode='pause'; }
  else if(id==='resume'){ G.mode='play'; }
  else if(id==='restart'||id==='retry'){ startScene(G.scene); }
  else if(id==='next'){ if(G.nextScene>=0) startScene(G.nextScene); }
  else if(id==='again'){ G.completed={};G.starsBy={};G.foundBy=G.foundBy.map(function(){return 0;});G.score=0;G.mistakes=0;G.bestStreak=0; startScene(0); }
  else if(id==='freeplay'){ G.mode='map'; }
  else if(id.indexOf('scene')===0){ var si=+id.slice(5); if(si!==G.scene||G.mode==='map') startScene(si); }
}
cv.addEventListener('pointermove',function(e){ G.mouse=toGame(e); });
cv.addEventListener('pointerdown',function(e){
  var p=toGame(e); G.mouse=p;
  for(var i=buttons.length-1;i>=0;i--){ var b=buttons[i];
    if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){ pressButton(b.id); return; } }
  if(G.mode!=='play')return;
  if(p.x>=LX&&p.x<=LX+PW&&p.y>=PY&&p.y<=PY+PH) clickPanel(p.x-LX,p.y-PY,0);
  else if(p.x>=RX&&p.x<=RX+PW&&p.y>=PY&&p.y<=PY+PH) clickPanel(p.x-RX,p.y-PY,1);
});
window.addEventListener('keydown',function(e){
  var k=e.key;
  if(k==='Enter'){
    if(G.mode==='title')pressButton('start');
    else if(G.mode==='sceneWin')pressButton('next');
    else if(G.mode==='pause')pressButton('resume');
    else if(G.mode==='gameOver')pressButton('retry');
    else if(G.mode==='play'&&G.reticle)clickPanel(G.reticle.x,G.reticle.y,0);
  }
  else if(k==='h'||k==='H')useHint();
  else if(k==='z'||k==='Z')pressButton('zoom');
  else if(k==='m'||k==='M'){ if(G.mode==='map')G.mode='play'; else if(G.mode==='play')G.mode='map'; }
  else if(k==='p'||k==='P'||k==='Escape'){ if(G.mode==='play')G.mode='pause'; else if(G.mode==='pause'||G.mode==='map')G.mode='play'; }
  else if(k==='r'||k==='R'){ if(G.mode==='play'||G.mode==='pause'||G.mode==='gameOver')startScene(G.scene); }
  else if(k.indexOf('Arrow')===0){
    e.preventDefault();
    if(!G.reticle)G.reticle={x:306,y:270};
    var step=e.shiftKey?8:28;
    if(k==='ArrowLeft')G.reticle.x=clamp(G.reticle.x-step,10,PW-10);
    if(k==='ArrowRight')G.reticle.x=clamp(G.reticle.x+step,10,PW-10);
    if(k==='ArrowUp')G.reticle.y=clamp(G.reticle.y-step,10,PH-10);
    if(k==='ArrowDown')G.reticle.y=clamp(G.reticle.y+step,10,PH-10);
  }
});
/* test hooks (also handy for debugging) */
window.__game={
  state:function(){return {mode:G.mode,scene:G.scene,found:foundCount(),remaining:12-foundCount(),total:totalFound(),score:G.score,streak:G.streak,hintsLeft:G.hints,lives:G.lives,timeLeft:G.timeLeft,zoomOn:G.zoom,stamps:stamps(),stars:totalStars(),mistakes:G.mistakes};},
  diffs:function(){return SCENES[G.scene].diffs.map(function(d){return {x:d.x,y:d.y,label:d.label,golden:!!d.golden};});},
  find:function(i){return findDiff(i);},
  findAll:function(){for(var i=0;i<12;i++)if(!G.found[i])findDiff(i,true);},
  setScene:function(i){startScene(i);},
  setTime:function(s){G.timeLeft=s;},
  freeze:function(b){G.frozen=!!b;},
  zoomAt:function(x,y,side){G.zoom=true;G.mouse={x:(side?RX:LX)+x,y:PY+y};},
  start:function(){pressButton('start');}
};
panelCanvas(0,0); panelCanvas(0,1);
requestAnimationFrame(tick);
