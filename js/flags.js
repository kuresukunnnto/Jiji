/* 1939年当時の国旗（Canvas描画） */
(function(){
const H=(g,w,h,c,p)=>{p=p||c.map(()=>1);const t=p.reduce((a,b)=>a+b,0);let y=0;c.forEach((col,i)=>{const hh=h*p[i]/t;g.fillStyle=col;g.fillRect(0,Math.floor(y),w,Math.ceil(hh)+1);y+=hh})};
const V=(g,w,h,c,p)=>{p=p||c.map(()=>1);const t=p.reduce((a,b)=>a+b,0);let x=0;c.forEach((col,i)=>{const ww=w*p[i]/t;g.fillStyle=col;g.fillRect(Math.floor(x),0,Math.ceil(ww)+1,h);x+=ww})};
function nordic(g,w,h,bg,c1,c2){g.fillStyle=bg;g.fillRect(0,0,w,h);const cx=w*.36,cy=h/2;
 let t=h*.24;g.fillStyle=c1;g.fillRect(cx-t/2,0,t,h);g.fillRect(0,cy-t/2,w,t);
 if(c2){t=h*.12;g.fillStyle=c2;g.fillRect(cx-t/2,0,t,h);g.fillRect(0,cy-t/2,w,t)}}
function star(g,x,y,r,rot,inner){g.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*(inner||.382):r,a=rot+Math.PI/5*i;g.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a))}g.closePath()}
function uk(g,w,h){g.fillStyle='#012169';g.fillRect(0,0,w,h);const cx=w/2,cy=h/2;
 g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
 g.strokeStyle='#fff';g.lineWidth=h*.2;g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.moveTo(w,0);g.lineTo(0,h);g.stroke();
 const L=Math.hypot(w,h)/2,t=h*.0667;
 for(const[dx,dy,qx,qy]of[[-w/2,-h/2,0,0],[w/2,-h/2,cx,0],[w/2,h/2,cx,cy],[-w/2,h/2,0,cy]]){const ux=dx/L,uy=dy/L;const ox=uy*t*.75,oy=-ux*t*.75;
  g.save();g.beginPath();g.rect(qx,qy,w/2,h/2);g.clip();g.strokeStyle='#C8102E';g.lineWidth=t;g.beginPath();g.moveTo(cx+ox,cy+oy);g.lineTo(cx+dx+ox,cy+dy+oy);g.stroke();g.restore()}
 g.restore();
 g.fillStyle='#fff';g.fillRect(cx-h/6,0,h/3,h);g.fillRect(0,cy-h/6,w,h/3);
 g.fillStyle='#C8102E';g.fillRect(cx-h/10,0,h/5,h);g.fillRect(0,cy-h/10,w,h/5)}
function reich(g,w,h){g.fillStyle='#DD0000';g.fillRect(0,0,w,h);const cx=w/2,cy=h/2,r=h*.36;
 g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
 const u=r*.19,L=r*.52;g.save();g.translate(cx,cy);g.rotate(Math.PI/4);g.strokeStyle='#000';g.lineWidth=u;g.lineCap='square';g.lineJoin='miter';
 for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,0);g.lineTo(0,-L);g.lineTo(L,-L);g.stroke();g.rotate(Math.PI/2)}g.restore()}
function shield(g,x,y,w,h){g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h*.6);g.quadraticCurveTo(x+w,y+h*.92,x+w/2,y+h);g.quadraticCurveTo(x,y+h*.92,x,y+h*.6);g.closePath()}
function crown(g,x,y,w,h){g.fillStyle='#E5B22B';g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+h*.35);g.lineTo(x+w*.25,y+h*.65);g.lineTo(x+w*.5,y);g.lineTo(x+w*.75,y+h*.65);g.lineTo(x+w,y+h*.35);g.lineTo(x+w,y+h);g.closePath();g.fill()}
function italy(g,w,h){V(g,w,h,['#009246','#fff','#CE2B37']);const sw=w*.2,sh=h*.42,x=w/2-sw/2,y=h*.34;
 crown(g,x+sw*.15,y-h*.14,sw*.7,h*.13);
 shield(g,x,y,sw,sh);g.fillStyle='#1B4FA0';g.fill();shield(g,x+sw*.1,y+sh*.06,sw*.8,sh*.86);g.fillStyle='#D52B1E';g.fill();
 g.fillStyle='#fff';g.fillRect(x+sw*.42,y+sh*.1,sw*.16,sh*.72);g.fillRect(x+sw*.14,y+sh*.33,sw*.72,sh*.16)}
function ussr(g,w,h){g.fillStyle='#CC0000';g.fillRect(0,0,w,h);const k=h/20;g.save();g.translate(k*5,k*2.2);
 g.strokeStyle='#FFD700';g.lineWidth=k*.45;star(g,0,0,k*1.5,-Math.PI/2,.4);g.stroke();
 g.translate(0,k*4.3);g.fillStyle='#FFD700';
 g.lineWidth=k*.9;g.strokeStyle='#FFD700';g.beginPath();g.arc(k*.3,-k*.4,k*2.2,Math.PI*.15,Math.PI*1.05,false);g.stroke();
 g.lineCap='round';g.lineWidth=k*.6;g.beginPath();g.moveTo(-k*1.9,k*1.9);g.lineTo(-k*1.1,k*1.1);g.stroke();
 g.lineWidth=k*.65;g.beginPath();g.moveTo(-k*1.8,-k*.9);g.lineTo(k*1.8,k*2.4);g.stroke();
 g.save();g.translate(-k*1.5,-k*1.1);g.rotate(-Math.PI*.22);g.fillRect(-k*1.2,-k*.55,k*2.4,k*1.1);g.restore();g.restore()}
function hungary(g,w,h){H(g,w,h,['#CE2939','#fff','#477050']);const sw=w*.16,sh=h*.34,x=w/2-sw/2,y=h*.36;
 crown(g,x+sw*.1,y-h*.13,sw*.8,h*.12);shield(g,x,y,sw,sh);g.fillStyle='#CE2939';g.fill();
 g.save();shield(g,x,y,sw,sh);g.clip();g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(x,y+sh*(.12+i*.22),sw/2,sh*.1);
 g.fillStyle='#477050';g.beginPath();g.arc(x+sw*.75,y+sh*1.02,sw*.28,Math.PI,0);g.fill();g.fillStyle='#fff';g.fillRect(x+sw*.72,y+sh*.18,sw*.07,sh*.58);g.fillRect(x+sw*.62,y+sh*.32,sw*.27,sh*.06);g.fillRect(x+sw*.65,y+sh*.46,sw*.21,sh*.06);g.restore()}
function spain(g,w,h){H(g,w,h,['#AA151B','#F1BF00','#AA151B'],[1,2,1]);const cx=w*.42,cy=h/2,k=h/20;
 g.fillStyle='#1a1a1a';g.beginPath();g.ellipse(cx,cy,k*1.8,k*3,0,0,7);g.fill();
 g.beginPath();g.moveTo(cx-k*1.2,cy-k*1.5);g.quadraticCurveTo(cx-k*6,cy-k*4,cx-k*5,cy+k*2.5);g.quadraticCurveTo(cx-k*3,cy+k,cx-k*1.2,cy+k*1.5);g.fill();
 g.beginPath();g.moveTo(cx+k*1.2,cy-k*1.5);g.quadraticCurveTo(cx+k*6,cy-k*4,cx+k*5,cy+k*2.5);g.quadraticCurveTo(cx+k*3,cy+k,cx+k*1.2,cy+k*1.5);g.fill();
 g.beginPath();g.arc(cx,cy-k*3.6,k*.9,0,7);g.fill();
 shield(g,cx-k*1.4,cy-k*1.6,k*2.8,k*3.6);g.fillStyle='#AA151B';g.fill();g.fillStyle='#F1BF00';g.fillRect(cx-k*1.4,cy-k*.2,k*2.8,k*.7)}
function portugal(g,w,h){V(g,w,h,['#006600','#FF0000'],[2,3]);const cx=w*.4,cy=h/2,r=h*.24;
 g.strokeStyle='#FFE000';g.lineWidth=h*.035;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();g.beginPath();g.ellipse(cx,cy,r,r*.35,-.4,0,7);g.stroke();g.beginPath();g.moveTo(cx-r,cy);g.lineTo(cx+r,cy);g.stroke();
 shield(g,cx-r*.55,cy-r*.65,r*1.1,r*1.3);g.fillStyle='#fff';g.fill();g.lineWidth=h*.03;g.strokeStyle='#FF0000';g.stroke();
 g.fillStyle='#003399';for(const[dx,dy]of[[0,-.3],[-.28,0],[0,0],[.28,0],[0,.3]])g.fillRect(cx+dx*r-r*.1,cy+dy*r-r*.12,r*.2,r*.24)}
function turkey(g,w,h){g.fillStyle='#E30A17';g.fillRect(0,0,w,h);const cy=h/2;g.fillStyle='#fff';g.beginPath();g.arc(w*.36,cy,h*.25,0,7);g.fill();
 g.fillStyle='#E30A17';g.beginPath();g.arc(w*.395,cy,h*.2,0,7);g.fill();g.fillStyle='#fff';star(g,w*.52,cy,h*.125,Math.PI);g.fill()}
function swiss(g,w,h){g.fillStyle='#D52B1E';g.fillRect(0,0,w,h);const c=h*.58,t=c*.32;g.fillStyle='#fff';g.fillRect(w/2-t/2,h/2-c/2,t,c);g.fillRect(w/2-c/2,h/2-t/2,c,t)}
function greece(g,w,h){g.fillStyle='#0D5EAF';g.fillRect(0,0,w,h);const t=h/5;g.fillStyle='#fff';g.fillRect(w/2-t/2,0,t,h);g.fillRect(0,h/2-t/2,w,t)}
function poland(g,w,h){H(g,w,h,['#fff','#DC143C'])}
const D={
 G:reich,I:italy,U:uk,F:(g,w,h)=>V(g,w,h,['#0055A4','#fff','#EF4135']),P:poland,S:ussr,H:hungary,
 R:(g,w,h)=>V(g,w,h,['#002B7F','#FCD116','#CE1126']),Z:(g,w,h)=>H(g,w,h,['#fff','#00966E','#D62612']),
 s:(g,w,h)=>H(g,w,h,['#fff','#0B4EA2','#EE1C25']),E:spain,O:portugal,V:(g,w,h)=>V(g,w,h,['#169B62','#fff','#FF883E']),
 N:(g,w,h)=>nordic(g,w,h,'#BA0C2F','#fff','#00205B'),W:(g,w,h)=>nordic(g,w,h,'#006AA7','#FECC00'),Q:(g,w,h)=>nordic(g,w,h,'#fff','#002F6C'),
 D:(g,w,h)=>nordic(g,w,h,'#C8102E','#fff'),A:(g,w,h)=>H(g,w,h,['#0072CE','#000','#fff']),B:(g,w,h)=>H(g,w,h,['#9E3039','#fff','#9E3039'],[2,1,2]),
 M:(g,w,h)=>H(g,w,h,['#FDB913','#006A44','#C1272D']),L:(g,w,h)=>H(g,w,h,['#AE1C28','#fff','#21468B']),J:(g,w,h)=>V(g,w,h,['#000','#FAE042','#ED2939']),
 C:swiss,Y:(g,w,h)=>H(g,w,h,['#0C4076','#fff','#C6363C']),K:greece,T:turkey};
const cache={};
function canvas(code,w,h){const k=code+w+'x'+h;if(cache[k])return cache[k];const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 (D[code]||((g,w,h)=>{g.fillStyle='#888';g.fillRect(0,0,w,h)}))(g,w,h);cache[k]=c;return c}
const urls={};
window.FLAGS={draw:(g,code,x,y,w,h)=>{const sc=Math.max(1,Math.round(h/20));g.drawImage(canvas(code,60*sc,40*sc),x,y,w,h)},
 url:code=>urls[code]||(urls[code]=canvas(code,120,80).toDataURL()),canvas};
})();
