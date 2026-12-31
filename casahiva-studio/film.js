// CASAHIVA New Year teaser — elegant midnight/champagne edition, 15s, 1080x1920.
const canvas=document.getElementById('film'),ctx=canvas.getContext('2d'),W=1080,H=1920;
const G='#D6B16A',P='#F4E4C1',WHT='#F8F5EF',M='#9B8358';
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{v=clamp(v);return 1-Math.pow(1-v,3)};
function label(s,y,size,color=WHT,weight=500,spacing=0){ctx.save();ctx.fillStyle=color;ctx.textAlign='center';ctx.font=weight+' '+size+'px Arial,sans-serif';ctx.shadowColor=color;ctx.shadowBlur=10;ctx.fillText(s,W/2,y);ctx.restore()}
function stroke(x1,y1,x2,y2,alpha=1,width=2){ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=G;ctx.lineWidth=width;ctx.shadowColor=G;ctx.shadowBlur=15;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore()}
function ring(x,y,r,a,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=a;ctx.strokeStyle=G;ctx.lineWidth=2;ctx.shadowColor=G;ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=a*.5;ctx.beginPath();ctx.arc(0,0,r+17,0,Math.PI*2);ctx.stroke();ctx.restore()}
function sparkle(x,y,s,a){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=P;ctx.lineWidth=2;ctx.shadowColor=G;ctx.shadowBlur=18;ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x+s,y);ctx.moveTo(x,y-s);ctx.lineTo(x,y+s);ctx.stroke();ctx.restore()}
function bg(t){const g=ctx.createRadialGradient(540,720,80,540,900,1250);g.addColorStop(0,'#252019');g.addColorStop(.52,'#10100F');g.addColorStop(1,'#030405');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);for(let i=0;i<42;i++){const x=(i*173+Math.sin(t*.25+i)*36)%W,y=(i*311+t*(18+(i%4)*8))%H;ctx.save();ctx.globalAlpha=.18+.22*(.5+.5*Math.sin(t*1.7+i));ctx.fillStyle=i%3?G:P;ctx.beginPath();ctx.arc(x,y,1.2+(i%3)*.65,0,Math.PI*2);ctx.fill();ctx.restore()}ring(540,790,330,.18+Math.sin(t*.5)*.05,t*.08);ring(540,790,390,.11,-t*.05)}
function fireworks(t){for(let k=0;k<4;k++){const start=1.1+k*2.7,age=t-start;if(age>=0&&age<2.1){const x=[155,895,790,260][k],y=[430,550,1180,1320][k],p=age/2.1;ctx.save();for(let j=0;j<28;j++){const a=j*Math.PI*2/28+k*.21,r=(35+190*p)*(0.82+.18*Math.sin(j*8+k));ctx.globalAlpha=(1-p)*.72;ctx.strokeStyle=j%5===0?P:G;ctx.lineWidth=j%5===0?3:1.8;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.12,y+Math.sin(a)*r*.12);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke()}ctx.restore()}}}
function frame(t){bg(t);fireworks(t);
  // Fine ornamental frame draws itself in.
  const a=ease((t-.15)/1.2);ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=G;ctx.lineWidth=2;ctx.strokeRect(54,65,972,1790);ctx.strokeRect(72,83,936,1754);ctx.restore();
  // Brand reveal
  const b=ease((t-.5)/1.0);ctx.save();ctx.globalAlpha=b;label('C A S A H I V A',540,64,P,600);stroke(365,560,715,560,b,2);label('A NEW CHAPTER BEGINS',540,605,24,M,600);ctx.restore();
  // New year moment
  const c=ease((t-2.0)/.9);ctx.save();ctx.globalAlpha=c;label('HAPPY NEW YEAR',540,790,48,WHT,500);label('2027',540,940,154,P,600);stroke(420,1000,660,1000,c,2);ctx.restore();
  // Coming soon takes centre stage
  const d=ease((t-5.0)/1.0);ctx.save();ctx.globalAlpha=d;ctx.fillStyle='rgba(4,5,5,.72)';ctx.strokeStyle=G;ctx.lineWidth=2;ctx.shadowColor=G;ctx.shadowBlur=22;ctx.beginPath();ctx.roundRect(145,1110,790,300,12);ctx.fill();ctx.stroke();ctx.shadowBlur=0;label('COMING SOON',540,1295,92,P,700);ctx.restore();
  // Closing invitation
  const e=ease((t-9.2)/.8);ctx.save();ctx.globalAlpha=e;label('A LITTLE MORE ORDER.',540,1530,29,WHT,500);label('A LOT MORE COMFORT.',540,1580,29,WHT,500);stroke(380,1640,700,1640,e,1.5);label('STAY TUNED',540,1725,40,P,600);label('CASAHIVA.COMING SOON',540,1780,19,M,500);ctx.restore();
  for(let i=0;i<8;i++){const x=120+i*120,y=1030+Math.sin(t*1.3+i)*20;sparkle(x,y,5+((i%3)*2),.2+.4*ease((t-7)/2))}
}
window.addEventListener('hf-seek',e=>{const p=Promise.resolve(frame(e.detail.time));e.detail.waitUntil?.(p)});window.drawFrame=frame;frame(0);
