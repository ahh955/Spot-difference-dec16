// Jelajah Nusantara Kembar — painterly helpers (original code).
'use strict';
var PW = 612, PH = 540;
function mulberry(seed){ var a = seed >>> 0; return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
function lerp(a,b,t){ return a+(b-a)*t; }
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function circ(c,x,y,r,fill){ c.beginPath(); c.arc(x,y,r,0,Math.PI*2); if(fill){ c.fillStyle=fill; c.fill(); } }
function ell(c,x,y,rx,ry,fill,rot){ c.beginPath(); c.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2); if(fill){ c.fillStyle=fill; c.fill(); } }
function poly(c,pts,fill){ c.beginPath(); c.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) c.lineTo(pts[i][0],pts[i][1]); c.closePath(); if(fill){ c.fillStyle=fill; c.fill(); } }
function line(c,x1,y1,x2,y2,col,w){ c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.strokeStyle=col; c.lineWidth=w||2; c.lineCap='round'; c.stroke(); }
function grad(c,x0,y0,x1,y1,stops){ var g=c.createLinearGradient(x0,y0,x1,y1); for(var i=0;i<stops.length;i++) g.addColorStop(stops[i][0],stops[i][1]); return g; }
function shadow(c,x,y,rx,ry,a){ ell(c,x,y,rx,ry,'rgba(10,30,25,'+(a||0.28)+')'); }
function text(c,s,x,y,size,col,align,weight,font){ c.font=(weight||'700')+' '+size+'px '+(font||'Georgia, "Times New Roman", serif'); c.textAlign=align||'left'; c.textBaseline='middle'; c.fillStyle=col; c.fillText(s,x,y); }
function textOut(c,s,x,y,size,col,align,weight){ c.font=(weight||'800')+' '+size+'px Verdana, Geneva, sans-serif'; c.textAlign=align||'center'; c.textBaseline='middle'; c.lineWidth=Math.max(2,size/9); c.strokeStyle='rgba(8,25,35,.85)'; c.strokeText(s,x,y); c.fillStyle=col; c.fillText(s,x,y); }

// A soft painterly cloud: layered translucent puffs with a lit top.
function cloud(c,x,y,s,tint,seed){
  var rnd=mulberry(seed||7);
  for(var i=0;i<9;i++){
    var px=x+(rnd()-0.5)*s*1.7, py=y+(rnd()-0.5)*s*0.42, r=s*(0.32+rnd()*0.34);
    var g=c.createRadialGradient(px,py-r*0.35,r*0.1,px,py,r);
    g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(0.65,tint||'rgba(235,245,255,.82)'); g.addColorStop(1,'rgba(220,235,250,0)');
    c.fillStyle=g; c.beginPath(); c.arc(px,py,r,0,Math.PI*2); c.fill();
  }
}
function bird(c,x,y,s,col,flap){
  c.strokeStyle=col; c.lineWidth=Math.max(2,s*0.14); c.lineCap='round';
  var f=(flap===undefined?0.35:flap)*s;
  c.beginPath(); c.moveTo(x-s,y+f*0.4); c.quadraticCurveTo(x-s*0.45,y-f,x,y); c.quadraticCurveTo(x+s*0.45,y-f,x+s,y+f*0.4); c.stroke();
  ell(c,x,y+s*0.08,s*0.28,s*0.16,col);
}
function tree(c,x,y,h,leaf,trunk,seed){
  var rnd=mulberry(seed||11);
  shadow(c,x,y+4,h*0.34,h*0.07,0.25);
  c.fillStyle=trunk||'#5a3a22';
  poly(c,[[x-h*0.045,y],[x-h*0.02,y-h*0.55],[x+h*0.02,y-h*0.55],[x+h*0.05,y]],trunk||'#5a3a22');
  line(c,x,y-h*0.45,x-h*0.22,y-h*0.68,trunk||'#5a3a22',h*0.045);
  line(c,x,y-h*0.5,x+h*0.24,y-h*0.72,trunk||'#5a3a22',h*0.04);
  for(var i=0;i<16;i++){
    var px=x+(rnd()-0.5)*h*0.78, py=y-h*(0.62+rnd()*0.34), r=h*(0.16+rnd()*0.17);
    var g=c.createRadialGradient(px-r*0.3,py-r*0.4,r*0.15,px,py,r);
    g.addColorStop(0,leaf[0]); g.addColorStop(1,leaf[1]);
    c.fillStyle=g; c.beginPath(); c.arc(px,py,r,0,Math.PI*2); c.fill();
  }
}
function palm(c,x,y,h,lean,leaf){
  shadow(c,x,y+4,h*0.3,h*0.06,0.25);
  c.strokeStyle='#6b4a2a'; c.lineWidth=h*0.055; c.lineCap='round';
  c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+lean*h*0.25,y-h*0.55,x+lean*h*0.5,y-h); c.stroke();
  var tx=x+lean*h*0.5, ty=y-h;
  for(var i=0;i<8;i++){
    var a=-Math.PI*0.95+i*(Math.PI*0.95/7);
    c.strokeStyle=leaf||'#1e9e57'; c.lineWidth=h*0.035;
    c.beginPath(); c.moveTo(tx,ty);
    c.quadraticCurveTo(tx+Math.cos(a)*h*0.42,ty+Math.sin(a)*h*0.3-h*0.12,tx+Math.cos(a)*h*0.62,ty+Math.sin(a)*h*0.42+h*0.16);
    c.stroke();
  }
  circ(c,tx-5,ty+7,6,'#7a4d1f'); circ(c,tx+6,ty+8,6,'#8a5a24');
}
function flowers(c,x,y,w,cols,seed,n){
  var rnd=mulberry(seed||3);
  for(var i=0;i<(n||26);i++){
    var px=x+(rnd()-0.5)*w, py=y+(rnd()-0.5)*22, r=3+rnd()*4;
    line(c,px,py+9,px,py,'#1c7a3d',2);
    for(var p=0;p<5;p++){ var a=p/5*Math.PI*2; circ(c,px+Math.cos(a)*r*0.75,py+Math.sin(a)*r*0.75,r*0.62,cols[i%cols.length]); }
    circ(c,px,py,r*0.42,'#fff3a6');
  }
}
function grassTufts(c,x,y,w,seed,col,n){
  var rnd=mulberry(seed||5);
  c.strokeStyle=col||'#2fae5f'; c.lineWidth=2; c.lineCap='round';
  for(var i=0;i<(n||40);i++){
    var px=x+(rnd()-0.5)*w, py=y+(rnd()-0.5)*26, h=9+rnd()*15;
    c.beginPath(); c.moveTo(px,py); c.quadraticCurveTo(px-3,py-h*0.6,px-6-rnd()*5,py-h); c.stroke();
    c.beginPath(); c.moveTo(px,py); c.quadraticCurveTo(px+3,py-h*0.6,px+6+rnd()*5,py-h*0.9); c.stroke();
  }
}
function speckles(c,x,y,w,h,seed,cols,n,size){
  var rnd=mulberry(seed||9);
  for(var i=0;i<(n||120);i++){ c.globalAlpha=0.12+rnd()*0.25; circ(c,x+rnd()*w,y+rnd()*h,1+rnd()*(size||3),cols[i%cols.length]); }
  c.globalAlpha=1;
}
function waterSparkle(c,x,y,w,h,seed,col){
  var rnd=mulberry(seed||13);
  c.lineCap='round';
  for(var i=0;i<70;i++){
    var px=x+rnd()*w, py=y+rnd()*h, len=8+rnd()*34*(0.4+(py-y)/Math.max(1,h));
    c.globalAlpha=0.18+rnd()*0.5; c.strokeStyle=col||'#ffffff'; c.lineWidth=1.5+rnd()*2;
    c.beginPath(); c.moveTo(px,py); c.lineTo(px+len,py); c.stroke();
  }
  c.globalAlpha=1;
}
function ridge(c,baseY,amp,col,seed,snow){
  var rnd=mulberry(seed); var pts=[[0,baseY]]; var peaks=[];
  for(var x=0;x<=PW;x+=34){ var y=baseY-amp*(0.35+rnd()*0.85); pts.push([x,y]); peaks.push([x,y]); }
  pts.push([PW,baseY]);
  poly(c,pts,col);
  // sunlit faces
  for(var i=1;i<peaks.length-1;i++){
    if(peaks[i][1]<peaks[i-1][1]&&peaks[i][1]<peaks[i+1][1]){
      poly(c,[[peaks[i][0],peaks[i][1]],[peaks[i][0]+22,peaks[i][1]+amp*0.42],[peaks[i][0]+3,peaks[i][1]+amp*0.5]],'rgba(255,255,255,.16)');
      if(snow) poly(c,[[peaks[i][0]-13,peaks[i][1]+15],[peaks[i][0],peaks[i][1]],[peaks[i][0]+14,peaks[i][1]+16],[peaks[i][0]+5,peaks[i][1]+10],[peaks[i][0]-4,peaks[i][1]+13]],'rgba(255,255,255,.92)');
    }
  }
}
function starShape(c,x,y,r,col,rot){
  c.beginPath();
  for(var i=0;i<10;i++){ var a=(rot||-Math.PI/2)+i*Math.PI/5, rad=i%2?r*0.45:r; var px=x+Math.cos(a)*rad, py=y+Math.sin(a)*rad; if(i===0)c.moveTo(px,py); else c.lineTo(px,py); }
  c.closePath(); c.fillStyle=col; c.fill();
}
function fmtTime(s){ s=Math.max(0,Math.ceil(s)); var m=Math.floor(s/60), r=s%60; return m+':'+(r<10?'0':'')+r; }
