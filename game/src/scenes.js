// 12 Indonesian expedition scenes, each painted twice; 12 differences per scene.
// Positions sit on a jittered expedition grid so every difference is big,
// readable and reachable by mouse, touch or keyboard reticle.
'use strict';
var DIFF_GRID = [[82,72],[306,54],[528,70],[70,188],[542,184],[176,252],[438,246],[96,352],[516,356],[148,466],[312,482],[468,464]];
function D(type,label){ return {type:type,label:label}; }
var SCENES = [
 {name:'Kawah Ijen Crater Lake',region:'East Java',stars:2,seed:101,land:'crater',ground:'lake',gold:4,
  sky:['#173f66','#2e8fa3','#bfe8d8'],sun:[486,86,34,'#fff2b8'],far:'#2b6f7e',mid:'#1d5c4d',stamp:'IJEN',
  diffs:[D('kite','turquoise kite / orange kite'),D('birdbig','white egret / dark raven'),D('balloon','pink balloon / yellow balloon'),
   D('lantern','lit amber lantern / teal lantern'),D('flag','red flag / blue flag'),D('smoke','white steam puff / no steam'),
   D('sign','trail sign 12 / trail sign 21'),D('flowerpot','red blooms / violet blooms'),D('boat','white sail / red sail'),
   D('buoy','red buoy / green buoy'),D('fish','leaping fish / no fish'),D('basket','oranges / purple mangosteens')]},
 {name:'Borobudur at Dawn',region:'Central Java',stars:2,seed:202,land:'borobudur',ground:'field',gold:5,
  sky:['#2b2a63','#c65d7b','#ffd9a0'],sun:[306,150,44,'#ffe9a8'],far:'#5b4a7a',mid:'#38604c',stamp:'BORO',
  diffs:[D('birdbig','white dove / dark crow'),D('kite','orange kite / turquoise kite'),D('balloon','yellow balloon / pink balloon'),
   D('flag','blue flag / red flag'),D('lantern','teal lantern / lit amber lantern'),D('gong','golden gong / bronze gong'),
   D('banner','red-white bunting / blue-white bunting'),D('flowerpot','violet blooms / red blooms'),D('umbrella','red-white umbrella / blue-white umbrella'),
   D('deer','small deer / no deer'),D('basket','purple fruit / oranges'),D('sign','gate sign 7 / gate sign 9')]},
 {name:'Bali Rice Terraces',region:'Bali',stars:3,seed:303,land:'terraces',ground:'terraces',gold:6,
  sky:['#1b6fb8','#63c7e8','#e6f7d9'],sun:[92,78,36,'#fff6bf'],far:'#3d8a6d',mid:'#2e7d4f',stamp:'BALI',
  diffs:[D('kite','orange kite / violet kite'),D('birdbig','white egret / dark raven'),D('cloudpuff','small white cloud / grey cloud'),
   D('flag','red flag / yellow flag'),D('umbrella','blue-white umbrella / red-white umbrella'),D('buffalo','buffalo with horns / no buffalo'),
   D('sign','terrace sign 12 / terrace sign 21'),D('flowerpot','pink blooms / yellow blooms'),D('boat','white sail / teal sail'),
   D('fish','leaping fish / no fish'),D('basket','oranges / green limes'),D('lantern','lit amber lantern / pink lantern')]},
 {name:'Komodo Island',region:'East Nusa Tenggara',stars:3,seed:404,land:'komodo',ground:'savanna',gold:5,
  sky:['#1668a8','#5fc3e8','#ffe9bb'],sun:[520,82,38,'#fff3b0'],far:'#8a7a4a',mid:'#6f8f3f',stamp:'KOMODO',
  diffs:[D('birdbig','white sea eagle / dark eagle'),D('kite','turquoise kite / orange kite'),D('balloon','pink balloon / teal balloon'),
   D('flag','yellow flag / red flag'),D('umbrella','red-white umbrella / green-white umbrella'),D('dragonegg','white eggs / no eggs'),
   D('sign','ranger sign 4 / ranger sign 9'),D('flowerpot','yellow blooms / red blooms'),D('boat','red sail / white sail'),
   D('turtle','sea turtle / no turtle'),D('basket','green limes / oranges'),D('buoy','green buoy / red buoy')]},
 {name:'Raja Ampat Lagoon',region:'West Papua',stars:4,seed:505,land:'karst',ground:'lagoon',gold:8,
  sky:['#0f5f9e','#38b6d9','#d8f6e3'],sun:[306,70,34,'#fff8c9'],far:'#1e7a72',mid:'#14665a',stamp:'AMPAT',
  diffs:[D('birdbig','white gull / dark frigatebird'),D('kite','violet kite / orange kite'),D('balloon','teal balloon / pink balloon'),
   D('flag','blue flag / yellow flag'),D('lantern','pink lantern / lit amber lantern'),D('umbrella','green-white umbrella / red-white umbrella'),
   D('sign','jetty sign 12 / jetty sign 21'),D('flowerpot','red blooms / pink blooms'),D('boat','teal sail / red sail'),
   D('fish','leaping fish / no fish'),D('turtle','sea turtle / no turtle'),D('buoy','red buoy / yellow buoy')]},
 {name:'Yogyakarta Palace Street',region:'Yogyakarta',stars:3,seed:606,land:'palace',ground:'street',gold:4,
  sky:['#31549e','#7fb2e0','#ffe3b3'],sun:[528,76,34,'#fff0ae'],far:'#5a6f9e',mid:'#7a5a43',stamp:'JOGJA',
  diffs:[D('kite','orange kite / turquoise kite'),D('birdbig','white dove / dark crow'),D('balloon','yellow balloon / violet balloon'),
   D('banner','red-white bunting / green-white bunting'),D('flag','red flag / blue flag'),D('lamp','lit street lamp / dark lamp'),
   D('sign','street sign 7 / street sign 9'),D('flowerpot','violet blooms / yellow blooms'),D('cart','red cart awning / teal cart awning'),
   D('deer','small deer / no deer'),D('basket','oranges / purple fruit'),D('drum','red drum / blue drum')]},
 {name:'Bandung Flower Market',region:'West Java',stars:2,seed:707,land:'market',ground:'market',gold:7,
  sky:['#3a6fb5','#9fd3e8','#fff0c9'],sun:[84,74,34,'#fff6bf'],far:'#4a7a8a',mid:'#5c8a52',stamp:'BDG',
  diffs:[D('balloon','pink balloon / yellow balloon'),D('kite','turquoise kite / orange kite'),D('birdbig','white dove / dark crow'),
   D('banner','blue-white bunting / red-white bunting'),D('umbrella','red-white umbrella / violet-white umbrella'),D('flag','yellow flag / blue flag'),
   D('sign','market sign 12 / market sign 21'),D('flowerpot','red blooms / violet blooms'),D('cart','teal cart awning / red cart awning'),
   D('basket','pink roses / yellow roses'),D('lantern','lit amber lantern / teal lantern'),D('butterfly','orange butterfly / blue butterfly')]},
 {name:'Makassar Phinisi Harbour',region:'South Sulawesi',stars:3,seed:808,land:'phinisi',ground:'harbour',gold:8,
  sky:['#274b8f','#e88a5a','#ffd9a0'],sun:[306,132,42,'#ffe6a3'],far:'#4a5f8a',mid:'#31556e',stamp:'MKS',
  diffs:[D('birdbig','white gull / dark gull'),D('kite','orange kite / violet kite'),D('balloon','teal balloon / yellow balloon'),
   D('flag','red flag / yellow flag'),D('lantern','lit amber lantern / pink lantern'),D('banner','red-white bunting / blue-white bunting'),
   D('sign','dock sign 4 / dock sign 9'),D('flowerpot','yellow blooms / pink blooms'),D('boat','white sail / red sail'),
   D('buoy','yellow buoy / red buoy'),D('fish','leaping fish / no fish'),D('basket','oranges / green limes')]},
 {name:'Lake Toba',region:'North Sumatra',stars:3,seed:909,land:'toba',ground:'lake',gold:5,
  sky:['#1d5f9e','#6fc3e0','#e2f4d8'],sun:[96,80,36,'#fff6bf'],far:'#3a7a6d',mid:'#2c6e4e',stamp:'TOBA',
  diffs:[D('kite','violet kite / turquoise kite'),D('birdbig','white egret / dark raven'),D('cloudpuff','small white cloud / grey cloud'),
   D('flag','blue flag / red flag'),D('umbrella','green-white umbrella / blue-white umbrella'),D('buffalo','buffalo with horns / no buffalo'),
   D('sign','pier sign 7 / pier sign 9'),D('flowerpot','pink blooms / red blooms'),D('boat','red sail / teal sail'),
   D('fish','leaping fish / no fish'),D('basket','green limes / oranges'),D('lantern','teal lantern / lit amber lantern')]},
 {name:'Bromo Sea of Sand',region:'East Java',stars:4,seed:1010,land:'bromo',ground:'sand',gold:5,
  sky:['#232a5e','#b85a7a','#ffc98a'],sun:[512,92,40,'#ffe9a8'],far:'#6a5570',mid:'#8a6a52',stamp:'BROMO',
  diffs:[D('birdbig','white dove / dark crow'),D('kite','orange kite / turquoise kite'),D('balloon','yellow balloon / pink balloon'),
   D('flag','red flag / yellow flag'),D('smoke','white steam puff / no steam'),D('horse','brown horse / no horse'),
   D('sign','viewpoint sign 12 / viewpoint sign 21'),D('flowerpot','violet blooms / red blooms'),D('jeep','red jeep / teal jeep'),
   D('deer','small deer / no deer'),D('basket','oranges / purple fruit'),D('lamp','lit lamp / dark lamp')]},
 {name:'Jakarta Old Town',region:'Jakarta',stars:3,seed:1111,land:'oldtown',ground:'canal',gold:4,
  sky:['#2e5f9e','#8fc7e8','#ffe9c0'],sun:[84,76,34,'#fff3b0'],far:'#5a7a9e',mid:'#8a6a52',stamp:'JKT',
  diffs:[D('kite','turquoise kite / orange kite'),D('birdbig','white dove / dark crow'),D('balloon','pink balloon / teal balloon'),
   D('banner','red-white bunting / blue-white bunting'),D('flag','blue flag / red flag'),D('lamp','lit canal lamp / dark lamp'),
   D('sign','canal sign 4 / canal sign 9'),D('flowerpot','yellow blooms / violet blooms'),D('boat','teal sail / white sail'),
   D('buoy','red buoy / green buoy'),D('basket','purple fruit / oranges'),D('drum','blue drum / red drum')]},
 {name:'Papua Rainforest River',region:'Papua',stars:5,seed:1212,land:'rainforest',ground:'river',gold:9,
  sky:['#14506e','#3fae8a','#d9f2c9'],sun:[306,66,32,'#fff8c9'],far:'#1e6e52',mid:'#145c3d',stamp:'PAPUA',
  diffs:[D('birdbig','white cockatoo / dark hornbill'),D('butterfly','blue butterfly / orange butterfly'),D('kite','violet kite / orange kite'),
   D('lantern','lit amber lantern / teal lantern'),D('flag','yellow flag / red flag'),D('monkey','monkey on branch / no monkey'),
   D('sign','river sign 7 / river sign 9'),D('flowerpot','red blooms / yellow blooms'),D('boat','white sail / red sail'),
   D('fish','leaping fish / no fish'),D('turtle','river turtle / no turtle'),D('basket','green limes / pink roses')]}
];
SCENES.forEach(function(sc,si){
  sc.diffs.forEach(function(d,i){
    var jx=((sc.seed*(i+3))%57)-28, jy=((sc.seed*(i+7))%37)-18;
    d.x=clamp(DIFF_GRID[i][0]+jx,46,PW-46); d.y=clamp(DIFF_GRID[i][1]+jy,42,PH-42);
    d.golden=(i===sc.gold);
  });
});

/* ---------- difference props: alt=false left twin, alt=true right twin ---------- */
function drawProp(c,type,x,y,alt){
  c.save(); c.translate(x,y);
  var A=alt;
  if(type==='flag'){
    shadow(c,0,34,26,6,0.25); line(c,0,34,0,-34,'#5a3a22',5);
    poly(c,[[0,-34],[42,-24],[0,-12]],A?'#2470d8':'#e63946');
    poly(c,[[0,-34],[42,-24],[0,-24]],'rgba(255,255,255,.35)');
    circ(c,0,-36,5,'#ffd23f');
  } else if(type==='kite'){
    var col=A?'#14b8a6':'#ff7b1c'; if(A&&x>400)col='#8b5cf6';
    poly(c,[[0,-34],[26,0],[0,38],[-26,0]],col);
    poly(c,[[0,-34],[26,0],[0,0]],'rgba(255,255,255,.45)');
    line(c,-26,0,26,0,'rgba(0,0,0,.25)',2); line(c,0,-34,0,38,'rgba(0,0,0,.25)',2);
    c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.moveTo(0,38); c.quadraticCurveTo(14,54,-4,68); c.stroke();
    circ(c,8,52,4,'#ffd23f'); circ(c,-2,64,4,'#e63946');
  } else if(type==='balloon'){
    var bc=A?'#ffd23f':'#ff5d8f'; if(A&&x<150)bc='#2ec4b6';
    shadow(c,0,42,20,5,0.2);
    var g=c.createRadialGradient(-10,-16,4,0,-4,34); g.addColorStop(0,'#ffffff'); g.addColorStop(0.35,bc); g.addColorStop(1,bc);
    ell(c,0,-6,27,33,g); poly(c,[[-5,26],[5,26],[0,36]],bc);
    c.strokeStyle='rgba(40,40,60,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,36); c.quadraticCurveTo(10,50,0,64); c.stroke();
    ell(c,-10,-18,7,12,'rgba(255,255,255,.75)',-0.4);
  } else if(type==='birdbig'){
    var col2=A?'#263238':'#ffffff';
    ell(c,0,4,30,15,col2,-0.15); circ(c,27,-8,11,col2);
    poly(c,[[36,-10],[52,-5],[36,-1]],'#ffb703');
    circ(c,30,-11,3,A?'#ffd23f':'#17324a');
    c.fillStyle=col2; c.beginPath(); c.moveTo(-6,0); c.quadraticCurveTo(-34,-38,-52,-30); c.quadraticCurveTo(-30,-6,-14,10); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(2,-2); c.quadraticCurveTo(10,-40,34,-44); c.quadraticCurveTo(28,-12,14,6); c.closePath(); c.fill();
    poly(c,[[-28,6],[-52,16],[-30,18]],col2);
    if(!A){ c.strokeStyle='rgba(90,130,160,.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(-40,-28); c.quadraticCurveTo(-20,-18,-8,2); c.stroke(); }
  } else if(type==='cloudpuff'){
    cloud(c,0,0,34,A?'rgba(150,160,175,.9)':'rgba(240,248,255,.95)',A?99:17);
    if(A) speckles(c,-34,8,68,26,4,['#5a7a9e'],16,2);
  } else if(type==='lantern'){
    line(c,0,-44,0,-24,'#3a2a1a',3);
    var lc=A?'#14b8a6':'#ffb703'; if(A&&y>300)lc='#ff5d8f';
    if(!A){ var gl=c.createRadialGradient(0,0,4,0,0,52); gl.addColorStop(0,'rgba(255,200,60,.75)'); gl.addColorStop(1,'rgba(255,200,60,0)'); circ(c,0,0,52,gl); }
    ell(c,0,0,24,30,lc); ell(c,0,0,13,29,'rgba(255,255,255,.35)');
    c.strokeStyle='rgba(90,40,10,.55)'; c.lineWidth=2;
    [-16,0,16].forEach(function(dx){ c.beginPath(); c.ellipse(0,0,Math.abs(dx)+4,30,0,0,Math.PI*2); c.stroke(); });
    rr(c,-13,-34,26,8,3); c.fillStyle='#7a2d12'; c.fill(); rr(c,-13,27,26,8,3); c.fill();
    line(c,0,35,0,50,'#e63946',3); circ(c,0,53,4,'#ffd23f');
  } else if(type==='lamp'){
    shadow(c,0,40,24,6,0.25); line(c,0,40,0,-26,'#263238',6);
    poly(c,[[-16,-26],[16,-26],[9,-44],[-9,-44]],'#37474f');
    if(!A){ var gl2=c.createRadialGradient(0,-18,3,0,-18,54); gl2.addColorStop(0,'rgba(255,220,110,.9)'); gl2.addColorStop(1,'rgba(255,220,110,0)'); circ(c,0,-18,54,gl2); }
    circ(c,0,-18,13,A?'#90a4ae':'#ffe082'); circ(c,-4,-23,4,'rgba(255,255,255,.9)');
    rr(c,-14,34,28,8,3); c.fillStyle='#263238'; c.fill();
  } else if(type==='sign'){
    shadow(c,0,38,28,6,0.25); line(c,-14,38,-14,-8,'#5a3a22',6); line(c,14,38,14,-8,'#5a3a22',6);
    rr(c,-36,-40,72,46,8); c.fillStyle=A?'#0f766e':'#b45309'; c.fill();
    c.lineWidth=3; c.strokeStyle='#fff7d6'; c.stroke();
    var num=(x>400?'4':'12'); if(y>300)num='7';
    var altNum=(num==='12'?'21':(num==='7'?'9':'9'));
    textOut(c,A?altNum:num,0,-17,30,'#ffffff','center','900');
    poly(c,[[22,12],[36,17],[22,22]],'#fff7d6');
  } else if(type==='flowerpot'){
    shadow(c,0,36,30,7,0.25);
    poly(c,[[-24,2],[24,2],[17,36],[-17,36]],'#b5522d'); rr(c,-28,-6,56,12,4); c.fillStyle='#8a3a1f'; c.fill();
    var cols=A?['#8b5cf6','#ff5d8f','#ffd23f']:['#e63946','#ff8fa3','#ffffff'];
    if(A&&x>400)cols=['#ffd23f','#ff9f1c','#fff3a6'];
    flowers(c,0,-22,64,cols,Math.floor(x+y),20);
    grassTufts(c,0,-4,52,8,'#1c7a3d',18);
  } else if(type==='umbrella'){
    shadow(c,4,42,38,7,0.28); line(c,0,42,6,-16,'#5a3a22',5);
    var uc=A?'#2470d8':'#e63946'; if(A&&x<200)uc='#159947'; if(A&&y>300)uc='#8b5cf6';
    for(var i=0;i<6;i++){ var a1=Math.PI+i*Math.PI/6,a2=Math.PI+(i+1)*Math.PI/6;
      c.beginPath(); c.moveTo(6,-16); c.arc(6,-16,48,a1,a2); c.closePath(); c.fillStyle=i%2?'#fff8e7':uc; c.fill(); }
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=2; c.beginPath(); c.arc(6,-16,48,Math.PI,0); c.stroke();
    line(c,6,-16,6,-56,'#5a3a22',4); circ(c,6,-58,5,'#ffd23f');
  } else if(type==='boat'){
    shadow(c,0,30,44,8,0.3);
    poly(c,[[-44,12],[44,12],[30,32],[-30,32]],'#7a3a1f');
    rr(c,-44,6,88,9,4); c.fillStyle='#a85a2d'; c.fill();
    line(c,0,8,0,-52,'#4a2c14',5);
    var sc2=A?'#e63946':'#fff8e7'; if(A&&y>300)sc2='#14b8a6';
    poly(c,[[3,-50],[3,4],[40,4]],sc2); poly(c,[[-3,-42],[-3,4],[-32,4]],A?'#fff8e7':'#ffd23f');
    poly(c,[[0,-52],[24,-46],[0,-39]],'#e63946');
    circ(c,-18,20,5,'#ffd23f'); circ(c,2,20,5,'#ffd23f'); circ(c,22,20,5,'#ffd23f');
  } else if(type==='buoy'){
    ell(c,0,26,36,9,'rgba(255,255,255,.45)');
    var bc2=A?'#16a34a':'#e63946'; if(A&&x>400)bc2='#ffd23f';
    poly(c,[[-24,24],[24,24],[14,-8],[-14,-8]],bc2);
    rr(c,-18,2,36,10,3); c.fillStyle='#ffffff'; c.fill();
    line(c,0,-8,0,-30,'#37474f',4); circ(c,0,-36,9,A?'#e63946':'#ffd23f'); circ(c,-3,-39,3,'#fff');
  } else if(type==='fish'){
    ell(c,0,30,42,9,'rgba(255,255,255,.5)');
    if(!A){
      c.save(); c.rotate(-0.5);
      ell(c,0,0,34,15,'#ff9f1c'); ell(c,-4,4,26,9,'#ffd23f');
      poly(c,[[28,0],[50,-18],[50,18]],'#e63946');
      poly(c,[[-4,-12],[12,-28],[16,-8]],'#14b8a6');
      circ(c,-20,-4,5,'#17324a'); circ(c,-22,-6,2,'#fff');
      c.restore();
      speckles(c,-36,12,72,24,21,['#ffffff'],18,3);
    } else {
      c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3;
      c.beginPath(); c.arc(0,26,30,Math.PI*1.08,Math.PI*1.92); c.stroke();
      c.beginPath(); c.arc(0,28,18,Math.PI*1.08,Math.PI*1.92); c.stroke();
    }
  } else if(type==='turtle'){
    shadow(c,0,24,40,8,0.3);
    ell(c,0,2,38,24,'#2e7d4f'); ell(c,0,-2,30,18,'#57a773');
    c.fillStyle='rgba(20,70,40,.55)'; [[-18,-10],[2,-14],[20,-8],[-8,4],[14,6]].forEach(function(p){ell(c,p[0],p[1],9,6,'rgba(20,70,40,.55)');});
    line(c,-30,-8,30,-8,'rgba(20,70,40,.6)',2); line(c,0,-20,0,14,'rgba(20,70,40,.6)',2);
    if(!A){ circ(c,44,-4,11,'#7fbf6a'); circ(c,48,-8,3,'#17324a');
      ell(c,-34,20,14,7,'#7fbf6a',0.6); ell(c,30,22,14,7,'#7fbf6a',-0.6); }
    else { circ(c,-44,-4,11,'#7fbf6a'); circ(c,-48,-8,3,'#17324a');
      ell(c,34,20,14,7,'#7fbf6a',-0.6); ell(c,-30,22,14,7,'#7fbf6a',0.6); }
  } else if(type==='basket'){
    shadow(c,0,34,34,7,0.25);
    poly(c,[[-34,-2],[34,-2],[26,34],[-26,34]],'#a86a2d');
    c.strokeStyle='rgba(90,50,15,.65)'; c.lineWidth=3;
    [-18,0,18].forEach(function(dx){ line(c,dx,-2,dx*0.75,34,'rgba(90,50,15,.65)',3); });
    line(c,-32,12,32,12,'rgba(90,50,15,.65)',3); line(c,-29,24,29,24,'rgba(90,50,15,.65)',3);
    var fc=A?['#7c3aed','#a855f7','#5b21b6']:['#ff8c1a','#ffb703','#ff6b1a'];
    if(A&&x<200)fc=['#84cc16','#a3e635','#65a30d']; if(A&&y>420)fc=['#ff5d8f','#ff8fa3','#e63946'];
    [[-20,-12],[0,-20],[20,-12],[-10,-6],[12,-6]].forEach(function(p,i){ circ(c,p[0],p[1],13,fc[i%3]); circ(c,p[0]-4,p[1]-5,4,'rgba(255,255,255,.65)'); ell(c,p[0]+6,p[1]-13,7,4,'#1c7a3d',-0.5); });
  } else if(type==='banner'){
    c.strokeStyle='#3a2a1a'; c.lineWidth=3; c.beginPath(); c.moveTo(-52,-26); c.quadraticCurveTo(0,-6,52,-26); c.stroke();
    var cols2=A?['#2470d8','#ffffff','#2470d8','#ffffff','#2470d8']:['#e63946','#ffffff','#e63946','#ffffff','#e63946'];
    if(A&&x<200)cols2=['#159947','#ffffff','#159947','#ffffff','#159947'];
    for(var i2=0;i2<5;i2++){ var bx=-42+i2*21, by=-22+Math.sin((i2+0.5)/5*Math.PI)*10;
      poly(c,[[bx,by],[bx+18,by+2],[bx+9,by+28]],cols2[i2]); }
  } else if(type==='deer'||type==='horse'||type==='buffalo'){
    shadow(c,0,36,42,8,0.28);
    if(A){ grassTufts(c,0,34,80,31,'#2fae5f',26); flowers(c,0,26,70,['#ff8fa3','#ffd23f','#ffffff'],32,12); }
    else {
      var body=type==='buffalo'?'#4a3a32':(type==='horse'?'#8a4a22':'#b06a35');
      ell(c,0,0,40,20,body);
      line(c,-26,14,-30,36,body,7); line(c,-12,16,-10,36,body,7); line(c,18,16,16,36,body,7); line(c,30,12,36,36,body,7);
      if(type==='buffalo'){
        ell(c,42,-6,18,15,body); circ(c,50,-12,4,'#fff');
        c.strokeStyle='#e8dcc3'; c.lineWidth=6; c.beginPath(); c.arc(38,-20,18,Math.PI*0.9,Math.PI*1.75); c.stroke();
        c.beginPath(); c.arc(52,-20,15,Math.PI*1.25,Math.PI*2.05); c.stroke();
        ell(c,0,-16,26,12,'#5d4a3d');
      } else {
        poly(c,[[30,-8],[48,-30],[58,-24],[42,4]],body);
        ell(c,56,-27,15,9,body,0.5); circ(c,60,-31,3,'#17324a');
        if(type==='horse'){ poly(c,[[34,-14],[46,-36],[52,-30],[42,-6]],'#3a2412'); poly(c,[[-38,-6],[-54,18],[-40,16]],'#3a2412'); }
        else { c.strokeStyle='#e8dcc3'; c.lineWidth=4; c.beginPath(); c.moveTo(48,-34); c.lineTo(40,-54); c.moveTo(46,-44); c.lineTo(32,-50); c.moveTo(54,-34); c.lineTo(62,-54); c.moveTo(57,-45); c.lineTo(70,-50); c.stroke();
          circ(c,-14,-4,5,'rgba(255,255,255,.75)'); circ(c,8,4,5,'rgba(255,255,255,.75)'); circ(c,20,-8,4,'rgba(255,255,255,.75)'); }
      }
    }
  } else if(type==='cart'){
    shadow(c,0,40,48,8,0.28);
    rr(c,-42,-2,84,34,6); c.fillStyle='#8a5a2d'; c.fill();
    var ac=A?'#14b8a6':'#e63946';
    for(var i3=0;i3<5;i3++){ c.fillStyle=i3%2?'#fff8e7':ac; c.beginPath(); c.moveTo(-48+i3*19,-4); c.lineTo(-38+i3*19,-34); c.lineTo(-19+i3*19,-34); c.lineTo(-29+i3*19,-4); c.closePath(); c.fill(); }
    circ(c,-26,38,12,'#263238'); circ(c,-26,38,5,'#cfd8dc'); circ(c,28,38,12,'#263238'); circ(c,28,38,5,'#cfd8dc');
    flowers(c,0,12,70,['#ff5d8f','#ffd23f','#8b5cf6'],44,14);
  } else if(type==='drum'){
    shadow(c,0,36,34,7,0.25);
    var dc=A?'#2470d8':'#c62828';
    poly(c,[[-28,-24],[28,-24],[22,34],[-22,34]],dc);
    ell(c,0,-24,28,10,'#fff3d6'); ell(c,0,-24,18,6,'#e8d5ae');
    c.strokeStyle='#ffd23f'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-8); c.lineTo(0,12); c.lineTo(26,-8); c.moveTo(-24,14); c.lineTo(0,30); c.lineTo(24,14); c.stroke();
    line(c,-30,-44,-8,-26,'#8a5a2d',5); line(c,32,-46,10,-26,'#8a5a2d',5);
    circ(c,-32,-46,6,'#ffd23f'); circ(c,34,-48,6,'#ffd23f');
  } else if(type==='gong'){
    shadow(c,0,42,40,7,0.25);
    line(c,-40,42,-40,-38,'#6a2d12',7); line(c,40,42,40,-38,'#6a2d12',7); line(c,-46,-38,46,-38,'#6a2d12',8);
    var gg=c.createRadialGradient(-10,-14,6,0,2,42); gg.addColorStop(0,A?'#d7a05a':'#ffe082'); gg.addColorStop(1,A?'#8a5a24':'#d99a16');
    circ(c,0,2,38,gg); circ(c,0,2,24,'rgba(255,255,255,.22)'); circ(c,0,2,12,A?'#6a4218':'#b57a0a');
  } else if(type==='smoke'){
    if(!A){ cloud(c,0,-6,36,'rgba(255,255,255,.95)',55); cloud(c,18,-30,26,'rgba(245,250,255,.9)',56); }
    else { speckles(c,-30,-24,60,44,57,['#ffffff'],10,2); }
  } else if(type==='dragonegg'||type==='monkey'){
    if(type==='dragonegg'){
      shadow(c,0,30,44,8,0.25); ell(c,0,26,48,14,'#8a6a42');
      if(!A){ [[-24,8],[0,-2],[24,8],[-11,16],[13,16]].forEach(function(p){ ell(c,p[0],p[1],15,20,'#fff8e7'); ell(c,p[0]-5,p[1]-7,5,8,'rgba(200,180,140,.6)'); }); }
      else grassTufts(c,0,24,80,61,'#6f8f3f',22);
    } else {
      line(c,-52,26,52,10,'#5a3a22',9);
      if(!A){ ell(c,0,-4,20,24,'#7a4a2a'); circ(c,0,-34,16,'#8a5a35'); ell(c,0,-30,11,10,'#e8c39a');
        circ(c,-5,-36,3,'#17324a'); circ(c,5,-36,3,'#17324a'); ell(c,0,-25,6,4,'#c98a5a');
        circ(c,-17,-34,7,'#8a5a35'); circ(c,17,-34,7,'#8a5a35');
        line(c,-16,8,-34,26,'#7a4a2a',8); line(c,16,8,32,24,'#7a4a2a',8);
        c.strokeStyle='#7a4a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(16,14); c.quadraticCurveTo(48,26,44,-12); c.stroke(); }
      else { flowers(c,0,8,76,['#ff5d8f','#ffd23f'],62,12); }
    }
  } else if(type==='jeep'){
    shadow(c,0,34,52,8,0.3);
    var jc=A?'#0f766e':'#c62828';
    rr(c,-50,-8,100,30,8); c.fillStyle=jc; c.fill();
    rr(c,-28,-34,58,30,7); c.fillStyle=jc; c.fill();
    rr(c,-22,-29,22,20,4); c.fillStyle='#bfe8f5'; c.fill(); rr(c,4,-29,20,20,4); c.fill();
    rr(c,-50,-2,100,8,3); c.fillStyle='rgba(255,255,255,.35)'; c.fill();
    circ(c,-32,26,14,'#1c262b'); circ(c,-32,26,6,'#cfd8dc'); circ(c,34,26,14,'#1c262b'); circ(c,34,26,6,'#cfd8dc');
    circ(c,46,4,6,'#ffe082'); rr(c,-54,8,10,12,3); c.fillStyle='#37474f'; c.fill();
  } else if(type==='butterfly'){
    var wc=A?'#2470d8':'#ff7b1c'; if(A&&y<150)wc='#14b8a6';
    ell(c,-24,-14,26,16,wc,-0.55); ell(c,24,-14,26,16,wc,0.55);
    ell(c,-20,14,20,13,A?'#8b5cf6':'#ffd23f',0.5); ell(c,20,14,20,13,A?'#8b5cf6':'#ffd23f',-0.5);
    circ(c,-26,-16,6,'rgba(255,255,255,.8)'); circ(c,26,-16,6,'rgba(255,255,255,.8)');
    ell(c,0,0,7,26,'#263238'); circ(c,0,-28,8,'#263238');
    c.strokeStyle='#263238'; c.lineWidth=3; c.beginPath(); c.moveTo(-3,-34); c.quadraticCurveTo(-18,-52,-26,-50); c.moveTo(3,-34); c.quadraticCurveTo(18,-52,26,-50); c.stroke();
    circ(c,-27,-50,4,'#ffd23f'); circ(c,27,-50,4,'#ffd23f');
  }
  c.restore();
}

/* ---------- scene painting ---------- */
function paintScene(c,sc,alt){
  var rnd=mulberry(sc.seed);
  // sky + sun glow
  c.fillStyle=grad(c,0,0,0,PH,[[0,sc.sky[0]],[0.55,sc.sky[1]],[1,sc.sky[2]]]); c.fillRect(0,0,PW,PH);
  var sg=c.createRadialGradient(sc.sun[0],sc.sun[1],6,sc.sun[0],sc.sun[1],150);
  sg.addColorStop(0,'rgba(255,244,190,.95)'); sg.addColorStop(0.35,'rgba(255,220,150,.45)'); sg.addColorStop(1,'rgba(255,220,150,0)');
  circ(c,sc.sun[0],sc.sun[1],150,sg); circ(c,sc.sun[0],sc.sun[1],sc.sun[2],sc.sun[3]);
  circ(c,sc.sun[0]-sc.sun[2]*0.3,sc.sun[1]-sc.sun[2]*0.3,sc.sun[2]*0.55,'rgba(255,255,255,.55)');
  for(var i=0;i<6;i++) cloud(c,50+rnd()*520,34+rnd()*120,26+rnd()*30,'rgba(235,245,255,.8)',sc.seed+i*17);
  for(var b=0;b<7;b++) bird(c,60+rnd()*490,52+rnd()*110,9+rnd()*8,'rgba(20,45,65,.75)',0.3+rnd()*0.3);
  ridge(c,300,150,sc.far,sc.seed+31,sc.land==='bromo'||sc.land==='crater');
  c.fillStyle='rgba(255,255,255,.16)'; c.fillRect(0,238,PW,44); // mist band
  ridge(c,356,105,sc.mid,sc.seed+47,false);
  paintGround(c,sc);
  paintLandmark(c,sc);
  // foreground framing: foliage corners, rocks, flowers — grounds the picture
  var fr=mulberry(sc.seed+91);
  for(var f=0;f<14;f++){ var fx=f<7?fr()*120:PW-fr()*120; ell(c,fx,PH-8-fr()*36,34+fr()*30,20+fr()*16,f%2?'rgba(13,77,45,.92)':'rgba(22,110,60,.92)'); }
  grassTufts(c,90,PH-24,180,sc.seed+3,'#1e9e57',34); grassTufts(c,PW-90,PH-24,180,sc.seed+4,'#1e9e57',34);
  flowers(c,110,PH-30,170,['#ff5d8f','#ffd23f','#ffffff','#ff8fa3'],sc.seed+5,18);
  flowers(c,PW-110,PH-30,170,['#8b5cf6','#ffd23f','#ff8fa3'],sc.seed+6,18);
  speckles(c,0,300,PW,240,sc.seed+8,['#ffffff','#17324a','#ffd23f'],90,2.4);
  // the 12 differences (golden gets a soft glint so its bonus hunt is fair)
  sc.diffs.forEach(function(d){
    if(d.golden){ var gg=c.createRadialGradient(d.x,d.y,4,d.x,d.y,58); gg.addColorStop(0,'rgba(255,215,64,.5)'); gg.addColorStop(1,'rgba(255,215,64,0)'); circ(c,d.x,d.y,58,gg); }
    drawProp(c,d.type,d.x,d.y,alt);
    if(d.golden) starShape(c,d.x+34,d.y-38,11,'#ffd23f');
  });
  // vignette + inner frame
  var vg=c.createRadialGradient(PW/2,PH/2,PH*0.42,PW/2,PH/2,PH*0.86);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(5,20,30,.34)');
  c.fillStyle=vg; c.fillRect(0,0,PW,PH);
}
function paintGround(c,sc){
  var g=sc.ground, y0=330;
  if(g==='lake'||g==='lagoon'||g==='harbour'||g==='canal'||g==='river'){
    var cols=g==='lagoon'?['#19b8c9','#0b7ea8','#075e86']:(g==='harbour'?['#2e7fa8','#175a82','#0d3f63']:['#35b6c9','#1488a8','#0b5e7e']);
    if(g==='canal')cols=['#3aa6a0','#1d7a7e','#12565e']; if(g==='river')cols=['#2fbfae','#148a7e','#0b5e5e'];
    c.fillStyle=grad(c,0,y0,0,PH,[[0,cols[0]],[0.5,cols[1]],[1,cols[2]]]); c.fillRect(0,y0,PW,PH-y0);
    // sun reflection column
    for(var i=0;i<26;i++){ var yy=y0+8+i*8, w=14+((i*37)%70); c.globalAlpha=0.35; rr(c,sc.sun[0]-w/2+((i*53)%25)-12,yy,w,4,2); c.fillStyle='#fff3b8'; c.fill(); }
    c.globalAlpha=1;
    waterSparkle(c,10,y0+14,PW-20,PH-y0-30,sc.seed+21,'#ffffff');
    ell(c,PW/2,y0+4,PW*0.52,12,'rgba(255,255,255,.28)');
    if(g==='canal'||g==='river'){ // banks
      poly(c,[[0,y0],[150,y0+26],[90,PH],[0,PH]],'#3d7a4a'); poly(c,[[PW,y0],[PW-150,y0+26],[PW-90,PH],[PW,PH]],'#356e42');
      grassTufts(c,70,PH-60,130,sc.seed+22,'#2fae5f',30); grassTufts(c,PW-70,PH-60,130,sc.seed+23,'#2fae5f',30);
    }
  } else if(g==='terraces'){
    var bands=['#8be04e','#57c84e','#2fae5f','#7ed957','#3fbf72','#a8e063'];
    for(var t=0;t<7;t++){ var yy2=318+t*34;
      c.beginPath(); c.moveTo(0,yy2);
      for(var x=0;x<=PW;x+=48) c.quadraticCurveTo(x+24,yy2+16+((x+t*31)%23),x+48,yy2+((x*3+t*17)%13));
      c.lineTo(PW,PH); c.lineTo(0,PH); c.closePath();
      c.fillStyle=grad(c,0,yy2,0,yy2+44,[[0,bands[t%6]],[1,'#1e7a3d']]); c.fill();
      c.strokeStyle='rgba(220,255,210,.75)'; c.lineWidth=3; c.beginPath(); c.moveTo(0,yy2);
      for(var x2=0;x2<=PW;x2+=48) c.quadraticCurveTo(x2+24,yy2+16+((x2+t*31)%23),x2+48,yy2+((x2*3+t*17)%13));
      c.stroke();
      waterSparkle(c,20,yy2+8,PW-40,20,sc.seed+t*7,'#eaffea');
    }
  } else if(g==='sand'){
    c.fillStyle=grad(c,0,y0,0,PH,[[0,'#c9a876'],[0.55,'#a9825c'],[1,'#7d5c3e']]); c.fillRect(0,y0,PW,PH-y0);
    var rnd=mulberry(sc.seed+33);
    for(var d=0;d<9;d++){ c.strokeStyle='rgba(90,60,35,.4)'; c.lineWidth=4; c.beginPath(); var dy=y0+26+d*22; c.moveTo(0,dy); c.quadraticCurveTo(PW*0.3,dy-18-rnd()*14,PW*0.55,dy); c.quadraticCurveTo(PW*0.8,dy+14,PW,dy-6); c.stroke(); }
    speckles(c,0,y0,PW,PH-y0,sc.seed+34,['#5d4630','#e8d0a0','#3a3a3a'],260,3);
    for(var r=0;r<12;r++){ var rx=rnd()*PW, ry=y0+30+rnd()*170; poly(c,[[rx-16,ry+8],[rx-6,ry-10-rnd()*10],[rx+12,ry-6],[rx+18,ry+8]],'#6a5a4a'); }
  } else if(g==='street'||g==='market'){
    c.fillStyle=grad(c,0,y0,0,PH,[[0,'#9a8a76'],[1,'#5d5042']]); c.fillRect(0,y0,PW,PH-y0);
    poly(c,[[150,PH],[252,y0],[360,y0],[462,PH]],'#7d6f5c'); // perspective road
    c.strokeStyle='rgba(255,240,200,.75)'; c.lineWidth=5; c.setLineDash([22,18]);
    c.beginPath(); c.moveTo(306,y0+8); c.lineTo(306,PH); c.stroke(); c.setLineDash([]);
    speckles(c,0,y0,PW,PH-y0,sc.seed+35,['#ffffff','#3a322a'],150,2.6);
    poly(c,[[0,y0],[150,y0],[150,PH],[0,PH]],'rgba(70,110,60,.55)'); poly(c,[[PW,y0],[462,y0],[462,PH],[PW,PH]],'rgba(70,110,60,.55)');
  } else { // field / savanna
    var fc=g==='savanna'?['#c9b25e','#9a9a45','#6f7d33']:['#69c24e','#3f9e4d','#24703a'];
    c.fillStyle=grad(c,0,y0,0,PH,[[0,fc[0]],[0.55,fc[1]],[1,fc[2]]]); c.fillRect(0,y0,PW,PH-y0);
    var rnd2=mulberry(sc.seed+36);
    for(var p=0;p<10;p++){ ell(c,rnd2()*PW,y0+26+rnd2()*180,60+rnd2()*90,13+rnd2()*14,p%2?'rgba(255,255,210,.18)':'rgba(20,80,35,.2)'); }
    grassTufts(c,PW/2,PH-70,PW-60,sc.seed+37,g==='savanna'?'#b8a84e':'#2fae5f',70);
    flowers(c,PW/2,PH-46,PW-120,['#ffffff','#ffd23f','#ff8fa3'],sc.seed+38,22);
  }
}
function house(c,x,y,w,h,wall,roof){
  shadow(c,x+w/2,y+h,w*0.62,9,0.28);
  rr(c,x,y,w,h,4); c.fillStyle=wall; c.fill();
  poly(c,[[x-10,y+4],[x+w/2,y-h*0.52],[x+w+10,y+4]],roof);
  poly(c,[[x+w/2,y-h*0.52],[x+w+10,y+4],[x+w/2,y+4]],'rgba(0,0,0,.18)');
  rr(c,x+w*0.4,y+h*0.42,w*0.2,h*0.58,3); c.fillStyle='#4a2c14'; c.fill();
  rr(c,x+w*0.12,y+h*0.24,w*0.18,h*0.26,3); c.fillStyle='#ffe9a8'; c.fill();
  rr(c,x+w*0.7,y+h*0.24,w*0.18,h*0.26,3); c.fillStyle='#bfe8f5'; c.fill();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.strokeRect(x+w*0.12,y+h*0.24,w*0.18,h*0.26); c.strokeRect(x+w*0.7,y+h*0.24,w*0.18,h*0.26);
}
function paintLandmark(c,sc){
  var L=sc.land;
  if(L==='crater'){
    poly(c,[[56,356],[206,150],[306,118],[406,150],[556,356]],grad(c,0,118,0,356,[[0,'#7a6a5e'],[0.5,'#4f5e55'],[1,'#2c4a3e']]));
    poly(c,[[306,118],[406,150],[556,356],[380,356]],'rgba(0,0,0,.22)');
    ell(c,306,168,118,34,'#2b2b2b'); ell(c,306,164,104,28,'#19d3c5'); ell(c,282,158,58,15,'#7ef0dd');
    waterSparkle(c,220,146,170,30,71,'#ffffff');
    for(var i=0;i<7;i++) cloud(c,238+i*24,128-(i%3)*16,17,'rgba(255,255,255,.9)',80+i);
    tree(c,86,392,110,['#3fae6a','#145c3d'],'#4a2c14',81); tree(c,530,398,120,['#57c84e','#1c6e42'],'#4a2c14',82);
    palm(c,452,430,96,-0.5); palm(c,150,436,88,0.5);
  } else if(L==='borobudur'){
    shadow(c,306,392,230,22,0.3);
    var tiers=[[150,352,312,40],[178,318,256,38],[206,286,200,36],[232,256,148,34],[254,228,104,32]];
    tiers.forEach(function(t,i){ rr(c,t[0],t[1],t[2],t[3],6); c.fillStyle=['#6a5a4e','#756352','#7d6a58','#85725e','#8d7a66'][i]; c.fill();
      c.fillStyle='rgba(255,220,170,.35)'; c.fillRect(t[0],t[1],t[2],6);
      for(var s=0;s<6-i;s++){ var sx=t[0]+26+s*(t[2]-44)/Math.max(1,5-i); ell(c,sx,t[1]-4,13,16,'#5d4f43'); poly(c,[[sx-3,t[1]-26],[sx+3,t[1]-26],[sx,t[1]-38]],'#4a3e34'); circ(c,sx,t[1]-8,3,'rgba(0,0,0,.5)'); } });
    ell(c,306,214,44,34,'#8d7a66'); poly(c,[[298,188],[314,188],[306,142]],'#5d4f43'); circ(c,306,140,6,'#ffd23f');
    poly(c,[[282,392],[330,392],[318,300],[294,300]],'#4a3e34');
    tree(c,74,410,128,['#3fae6a','#145c3d'],'#4a2c14',83); tree(c,540,414,118,['#57c84e','#1c6e42'],'#4a2c14',84);
    palm(c,140,448,92,0.45); palm(c,478,452,98,-0.45);
  } else if(L==='terraces'){
    poly(c,[[176,330],[306,132],[436,330]],grad(c,0,132,0,330,[[0,'#5d8a72'],[1,'#2c5e46']]));
    poly(c,[[306,132],[436,330],[340,330]],'rgba(0,0,0,.2)');
    cloud(c,306,150,30,'rgba(255,255,255,.9)',85);
    house(c,262,300,88,52,'#fff3d6','#8a3a1f');
    palm(c,96,420,132,0.55); palm(c,516,424,138,-0.55); palm(c,196,462,96,0.4); palm(c,424,466,100,-0.4);
    tree(c,306,392,84,['#8be04e','#2e7d4f'],'#4a2c14',86);
  } else if(L==='komodo'){
    poly(c,[[30,356],[190,220],[360,356]],'#a89a55'); poly(c,[[250,356],[430,196],[582,356]],'#8f8a4a');
    poly(c,[[430,196],[582,356],[470,356]],'rgba(0,0,0,.18)');
    tree(c,96,400,104,['#9ab84e','#5d7d33'],'#6a4a22',87); tree(c,522,404,96,['#b8c45e','#6f8f3f'],'#6a4a22',88);
    // the dragon, big and grounded centre-stage
    shadow(c,306,442,140,16,0.34);
    poly(c,[[392,384],[492,424],[398,424]],'#39412a');
    ell(c,300,398,112,34,'#39412a');
    ell(c,300,388,98,26,'#5f6e3e');
    c.lineWidth=4;c.strokeStyle='rgba(30,38,20,.85)';c.beginPath();c.ellipse(300,396,112,34,0,0,Math.PI*2);c.stroke();
    speckles(c,212,372,180,44,89,['#39412a','#8a9a5e','#c9b98a'],80,4);
    ell(c,182,382,44,25,'#4c5836',-0.15); poly(c,[[148,374],[106,390],[150,402]],'#39412a');
    circ(c,172,372,6,'#ffd23f'); circ(c,172,372,3,'#17324a');
    line(c,118,394,92,400,'#c62828',4); line(c,92,400,80,392,'#c62828',3); line(c,92,400,80,408,'#c62828',3);
    [[228,424],[272,430],[340,430],[380,422]].forEach(function(p){ line(c,p[0],p[1]-20,p[0]-8,p[1]+12,'#39412a',15); ell(c,p[0]-14,p[1]+14,17,7,'#2c331f'); });
    for(var s2=0;s2<9;s2++) poly(c,[[224+s2*22,372],[235+s2*22,346],[246+s2*22,372]],'#39412a');
  } else if(L==='karst'){
    [[118,356,86,190],[306,372,110,236],[492,356,82,172]].forEach(function(k,i){
      poly(c,[[k[0]-k[2],k[1]],[k[0]-k[2]*0.55,k[1]-k[3]*0.62],[k[0]-k[2]*0.2,k[1]-k[3]],[k[0]+k[2]*0.34,k[1]-k[3]*0.9],[k[0]+k[2]*0.72,k[1]-k[3]*0.5],[k[0]+k[2],k[1]]],
        grad(c,0,k[1]-k[3],0,k[1],[[0,'#2e9e6a'],[0.6,'#1c7a52'],[1,'#0f5c42']]));
      poly(c,[[k[0]+k[2]*0.34,k[1]-k[3]*0.9],[k[0]+k[2]*0.72,k[1]-k[3]*0.5],[k[0]+k[2],k[1]],[k[0]+k[2]*0.3,k[1]]],'rgba(0,0,0,.2)');
      ell(c,k[0],k[1]+8,k[2]*1.05,13,'rgba(255,255,255,.4)');
      tree(c,k[0]-18,k[1]-k[3]+34,62,['#57c84e','#145c3d'],'#4a2c14',90+i);
    });
    palm(c,66,452,104,0.5); palm(c,548,456,110,-0.5);
  } else if(L==='palace'){
    // split gate (candi bentar) centre
    shadow(c,306,398,150,16,0.3);
    poly(c,[[196,398],[216,208],[252,176],[268,398]],'#8a4a35'); poly(c,[[416,398],[396,208],[360,176],[344,398]],'#7d4230');
    poly(c,[[216,208],[252,176],[258,250],[228,268]],'#a85a40'); poly(c,[[396,208],[360,176],[354,250],[384,268]],'#96503a');
    for(var t2=0;t2<5;t2++){ rr(c,214+t2*3,300-t2*26,44-t2*5,10,3); c.fillStyle='rgba(255,220,180,.4)'; c.fill(); rr(c,354-t2*3,300-t2*26,44-t2*5,10,3); c.fill(); }
    house(c,36,286,118,96,'#fff3d6','#7a2d12'); house(c,458,286,118,96,'#ffe9c9','#8a3a1f');
    tree(c,176,430,112,['#3fae6a','#145c3d'],'#4a2c14',94); tree(c,442,434,104,['#57c84e','#1c6e42'],'#4a2c14',95);
    palm(c,306,452,84,0.35);
  } else if(L==='market'){
    var stalls=[[44,'#e63946'],[196,'#14b8a6'],[348,'#ff9f1c'],[468,'#8b5cf6']];
    stalls.forEach(function(s,i){
      var x=s[0], w=i===3?104:132;
      shadow(c,x+w/2,404,w*0.58,12,0.28);
      rr(c,x,318,w,82,6); c.fillStyle='#fff6e0'; c.fill();
      for(var a=0;a<6;a++){ c.fillStyle=a%2?'#fff8e7':s[1]; c.beginPath(); c.moveTo(x-8+a*(w+16)/6,322); c.lineTo(x+6+a*(w+16)/6,282); c.lineTo(x+24+a*(w+16)/6,282); c.lineTo(x+14+a*(w+16)/6,322); c.closePath(); c.fill(); }
      flowers(c,x+w/2,356,w-24,['#ff5d8f','#ffd23f','#8b5cf6','#ff8fa3','#ffffff'],96+i,30);
      flowers(c,x+w/2,386,w-30,['#e63946','#ffb703','#ff5d8f'],100+i,24);
    });
    tree(c,306,300,86,['#57c84e','#1c6e42'],'#4a2c14',104);
    palm(c,66,462,92,0.5); palm(c,550,466,96,-0.5);
  } else if(L==='phinisi'){
    [[150,1],[400,0.82]].forEach(function(sh,idx){
      var x=sh[0], s=sh[1];
      shadow(c,x,428,120*s,14,0.32);
      poly(c,[[x-118*s,392],[x+118*s,392],[x+82*s,432],[x-76*s,432]],'#5d3317');
      rr(c,x-118*s,380,236*s,16,6); c.fillStyle='#8a4a22'; c.fill();
      [-62,0,62].forEach(function(dx){ line(c,x+dx*s,384,x+dx*s,384-178*s,'#3a2412',6*s); });
      // tanja sails
      poly(c,[[x-62*s,222*s+150],[x+8*s,206*s+150],[x-6*s,378],[x-58*s,378]],'rgba(255,248,231,.96)');
      poly(c,[[x+2*s,214*s+150],[x+74*s,232*s+150],[x+58*s,378],[x+8*s,378]],'rgba(255,240,210,.96)');
      c.strokeStyle='rgba(140,90,40,.6)'; c.lineWidth=2;
      line(c,x-62*s,384-150*s,x-118*s,392,'rgba(60,40,20,.7)',2); line(c,x+62*s,384-150*s,x+118*s,392,'rgba(60,40,20,.7)',2);
      poly(c,[[x,384-182*s],[x+34*s,384-172*s],[x,384-160*s]],idx?'#ffd23f':'#e63946');
      for(var p=0;p<5;p++) circ(c,x-72*s+p*36*s,408,7*s,'#ffd23f');
      ell(c,x,442,118*s,10,'rgba(255,255,255,.35)');
    });
    house(c,486,300,96,70,'#fff3d6','#7a2d12'); palm(c,58,448,100,0.5);
  } else if(L==='toba'){
    poly(c,[[96,372],[306,238],[516,372]],grad(c,0,238,0,372,[[0,'#3f9e6a'],[1,'#1c6e42']]));
    poly(c,[[306,238],[516,372],[392,372]],'rgba(0,0,0,.18)');
    ell(c,306,378,224,16,'rgba(255,255,255,.35)');
    // Batak houses with saddle roofs
    [[196,318],[306,300],[416,318]].forEach(function(hp){
      shadow(c,hp[0],hp[1]+58,58,9,0.28);
      rr(c,hp[0]-42,hp[1],84,56,4); c.fillStyle='#a85a35'; c.fill();
      poly(c,[[hp[0]-58,hp[1]+6],[hp[0]-34,hp[1]-42],[hp[0],hp[1]-18],[hp[0]+34,hp[1]-42],[hp[0]+58,hp[1]+6]],'#5d3317');
      rr(c,hp[0]-12,hp[1]+20,24,36,3); c.fillStyle='#3a2412'; c.fill();
      rr(c,hp[0]-32,hp[1]+14,16,18,3); c.fillStyle='#ffe9a8'; c.fill(); rr(c,hp[0]+16,hp[1]+14,16,18,3); c.fill();
    });
    tree(c,84,420,116,['#3fae6a','#145c3d'],'#4a2c14',105); tree(c,532,424,108,['#57c84e','#1c6e42'],'#4a2c14',106);
    palm(c,160,462,90,0.45); palm(c,458,466,94,-0.45);
  } else if(L==='bromo'){
    poly(c,[[86,360],[226,168],[306,146],[386,168],[526,360]],grad(c,0,146,0,360,[[0,'#8a6a5e'],[0.55,'#5d4a42'],[1,'#3d3230']]));
    poly(c,[[306,146],[386,168],[526,360],[392,360]],'rgba(0,0,0,.24)');
    ell(c,306,176,86,24,'#2b2320'); ell(c,306,172,66,17,'#57453c');
    for(var i2=0;i2<6;i2++) cloud(c,252+i2*22,138-(i2%3)*18,19,'rgba(255,255,255,.92)',110+i2);
    poly(c,[[470,360],[560,226],[612,360]],'#6a5570'); poly(c,[[0,360],[64,252],[150,360]],'#75607a');
    // temple on the sand
    house(c,262,382,88,54,'#4a3e34','#2b2320');
    tree(c,96,430,92,['#7a8a4e','#43512c'],'#4a3422',116); tree(c,524,434,86,['#8a9a55','#4c5c30'],'#4a3422',117);
  } else if(L==='oldtown'){
    var builds=[[24,'#fff6e0','#8a3a1f'],[142,'#ffe9c9','#6a2d12'],[392,'#fff6e0','#7a2d12'],[500,'#ffe3b3','#8a3a1f']];
    builds.forEach(function(bd,i){
      var x=bd[0], w=i===1||i===2?96:104;
      shadow(c,x+w/2,398,w*0.6,11,0.28);
      rr(c,x,238,w,158,5); c.fillStyle=bd[1]; c.fill();
      poly(c,[[x-8,242],[x+w/2,196],[x+w+8,242]],bd[2]);
      for(var r=0;r<3;r++) for(var col=0;col<3;col++){ rr(c,x+14+col*(w-36)/2,262+r*42,20,28,9); c.fillStyle=(r+col)%2?'#bfe8f5':'#ffe9a8'; c.fill(); c.strokeStyle='rgba(90,60,30,.6)'; c.lineWidth=2; c.stroke(); }
      rr(c,x+w/2-13,356,26,40,10); c.fillStyle='#4a2c14'; c.fill();
    });
    // clock tower centre
    shadow(c,306,400,52,11,0.3); rr(c,272,206,68,192,6); c.fillStyle='#fff6e0'; c.fill();
    poly(c,[[262,210],[306,142],[350,210]],'#7a2d12'); circ(c,306,140,7,'#ffd23f');
    circ(c,306,248,27,'#ffffff'); c.lineWidth=5; c.strokeStyle='#37474f'; c.beginPath(); c.arc(306,248,27,0,Math.PI*2); c.stroke();
    line(c,306,248,306,230,'#263238',5); line(c,306,248,320,256,'#263238',5);
    rr(c,292,330,28,68,12); c.fillStyle='#4a2c14'; c.fill();
    tree(c,168,438,104,['#3fae6a','#145c3d'],'#4a2c14',118); tree(c,452,442,98,['#57c84e','#1c6e42'],'#4a2c14',119);
  } else if(L==='rainforest'){
    // giant layered canopy + emergent tree centre
    for(var i3=0;i3<16;i3++){ var tx=20+i3*38, th=150+((i3*53)%110);
      tree(c,tx,392,th,['#2fae6a','#0f5c3d'],'#3d2a16',120+i3); }
    poly(c,[[292,430],[300,210],[314,210],[322,430]],'#4a3422');
    line(c,306,250,214,196,'#4a3422',13); line(c,306,238,402,188,'#4a3422',12);
    for(var k=0;k<18;k++){ var a=k/18*Math.PI*2; ell(c,306+Math.cos(a)*104,176+Math.sin(a)*40,58,30,k%2?'rgba(24,140,80,.94)':'rgba(46,180,100,.94)'); }
    ell(c,306,168,92,44,'rgba(70,205,120,.95)');
    palm(c,74,466,122,0.55,'#16a34a'); palm(c,542,470,128,-0.55,'#16a34a');
    flowers(c,306,486,420,['#ff5d8f','#ffd23f','#ff8fa3','#ffffff'],140,26);
  }
}
