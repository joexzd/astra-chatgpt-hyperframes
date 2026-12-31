const canvas=document.getElementById('film');
const ctx=canvas.getContext('2d');
const W=1080,H=1920;
const gold='#d8b56a', pale='#f4e3b8', deep='#090909';
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
function hash(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function text(str,x,y,size,alpha=1,spacing=0,font='serif'){
 ctx.save();ctx.globalAlpha=alpha;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font=`600 ${size}px ${font}`;ctx.fillStyle=pale;ctx.shadowColor='rgba(216,181,106,.55)';ctx.shadowBlur=22;
 if(!spacing)ctx.fillText(str,x,y);else{const chars=[...str],widths=chars.map(c=>ctx.measureText(c).width),total=widths.reduce((a,b)=>a+b,0)+spacing*(chars.length-1);let xx=x-total/2;for(let i=0;i<chars.length;i++){ctx.fillText(chars[i],xx+widths[i]/2,y);xx+=widths[i]+spacing;}}
 ctx.restore();
}
function background(t){
 const g=ctx.createRadialGradient(W/2,H*.42,30,W/2,H*.48,1100);g.addColorStop(0,'#1b160d');g.addColorStop(.42,'#0b0a08');g.addColorStop(1,deep);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let i=0;i<145;i++){const x=hash(i+1)*W,y=(hash(i+400)+t*.008*(.2+hash(i+800)))%1*H,r=.5+hash(i+1200)*2.1;ctx.globalAlpha=.12+.42*(.5+.5*Math.sin(t*2+i));ctx.fillStyle=i%4===0?pale:'#b99a5c';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
}
function firework(cx,cy,r,t,seed,alpha=1){
 const phase=(t+hash(seed)*.55)%1,reach=r*ease(phase),fade=(1-phase)*alpha;
 if(fade<=0)return;
 for(let j=0;j<52;j++){const a=j*Math.PI*2/52+hash(seed+j)*.12,rr=reach*(.72+.28*hash(seed+j+99));const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;
 ctx.globalAlpha=fade*(.35+.65*hash(seed+j+7));ctx.strokeStyle=j%5===0?'#fff0c8':gold;ctx.lineWidth=1.5+hash(seed+j+21)*2;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*rr*.82,cy+Math.sin(a)*rr*.82);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle=pale;ctx.beginPath();ctx.arc(x,y,1.5+hash(seed+j+4)*2,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
}
function frame(time){
 const t=Math.max(0,Math.min(15,time));ctx.clearRect(0,0,W,H);background(t);
 const vignette=ctx.createRadialGradient(W/2,H/2,300,W/2,H/2,1200);vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,'rgba(0,0,0,.62)');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 // Fireworks bloom across the upper half.
 [[180,390,230,0],[850,520,250,.18],[540,250,190,.34],[250,850,170,.62],[830,930,190,.8]].forEach((p,i)=>{const local=(t*.42+p[3])%1;firework(p[0],p[1],p[2],local,i+10,.78)});
 const line=(y,a)=>{ctx.save();ctx.globalAlpha=a;const g=ctx.createLinearGradient(130,y,950,y);g.addColorStop(0,'rgba(216,181,106,0)');g.addColorStop(.5,gold);g.addColorStop(1,'rgba(216,181,106,0)');ctx.fillStyle=g;ctx.fillRect(130,y,820,2);ctx.restore();};
 if(t<7.6){
  const a=ease(t/.8)*(1-ease((t-6.8)/.8));
  ctx.save();ctx.globalAlpha=a;
  text('HAPPY NEW YEAR',W/2,1010,58,a,12,'Arial');
  const n=ease((t-.55)/1.1);text('2027',W/2,1190,230*n,a,0,'serif');
  line(1320,a);
  ctx.globalAlpha=a*.78;text('A NEW CHAPTER BEGINS',W/2,1405,27,1,7,'Arial');
  ctx.restore();
 }else{
  const a=ease((t-7.15)/.9);
  ctx.save();ctx.globalAlpha=a;
  text('STAY TUNED',W/2,930,82,a,14,'Arial');
  line(1040,a);
  ctx.globalAlpha=a*.95;
  text('CASAHIVA',W/2,1170,108,a,12,'Arial');
  ctx.globalAlpha=a*.75;
  text('HOME  •  KITCHEN  •  EVERYDAY LIVING',W/2,1260,22,1,4,'Arial');
  ctx.restore();
 }
 // Gold dust drifts upward for a continuous premium finish.
 for(let i=0;i<90;i++){const x=hash(i+700)*W+Math.sin(t*.7+i)*16,y=(H-(t*42+hash(i+900)*H)%H),r=1+hash(i+1100)*2.4;ctx.globalAlpha=.15+.55*hash(i+1300);ctx.fillStyle=i%3?'#d8b56a':'#fff0c8';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 ctx.globalAlpha=1;
}
async function drawFrame(time){frame(time);}
window.addEventListener('hf-seek',e=>{const p=drawFrame(e.detail.time);e.detail.waitUntil?.(p)});
window.drawFrame=drawFrame;void drawFrame(0);
