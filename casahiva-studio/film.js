// CASAHIVA Social Studio — original, editable 9:16 motion template.
// Replace the illustrated product with approved product photography before publishing.
const canvas=document.getElementById('film');
const ctx=canvas.getContext('2d');
const W=1080,H=1920;
const C={paper:'#F5F0E7',ink:'#20221F',gold:'#B99555',muted:'#77766F',white:'#FFFDF8',line:'#D9D0C1',sage:'#A8B09A'};
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{v=clamp(v);return 1-Math.pow(1-v,3)};
function roundRect(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke()}}
function text(s,x,y,size,color=C.ink,weight=500,align='left'){ctx.fillStyle=color;ctx.font=weight+' '+size+'px Arial, sans-serif';ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillText(s,x,y)}
function line(x1,y1,x2,y2,color=C.line,width=3){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function organizer(x,y,scale,progress){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);const p=ease(progress);
 // Two-tier pull-out organizer illustration: generic placeholder, not a product photo.
 ctx.shadowColor='rgba(25,25,20,.12)';ctx.shadowBlur=28;ctx.shadowOffsetY=16;
 roundRect(0,0,600,520,30,'#E6E0D5');ctx.shadowColor='transparent';
 // frame posts
 ctx.fillStyle='#303633';[65,520].forEach(px=>roundRect(px,60,18,410,8,'#303633'));
 // shelves
 roundRect(40,135,520,28,12,'#454B46');roundRect(40,365,520,28,12,'#454B46');
 // baskets
 roundRect(65,165,470,175,20,'#C6B9A5','#958A78');roundRect(65,395,470,75,15,'#C6B9A5','#958A78');
 // items
 const items=[['#D4A56C',110,205],['#8E9B83',215,198],['#D7C6A7',330,214],['#A8B09A',425,202]];
 items.forEach(([col,ix,iy],i)=>{ctx.fillStyle=col;roundRect(ix,iy,65,112,12,col);line(ix+8,iy+20,ix+57,iy+20,'rgba(70,60,45,.18)',4)});
 // rails and handle
 line(22,490,578,490,'#303633',12);line(30,510,570,510,'#303633',7);
 ctx.restore();
}
function bg(){ctx.fillStyle=C.paper;ctx.fillRect(0,0,W,H);ctx.fillStyle=C.gold;ctx.fillRect(72,90,54,6);text('CASAHIVA',72,155,38,C.ink,700);text('HOME • KITCHEN • ORDER',1008,151,19,C.muted,600,'right')}
function drawFrame(t){const f=clamp(t/15);bg();
 if(t<3.2){const p=ease(t/1.1);text('Mehr Ordnung.',72,390,82,C.ink,700);text('Weniger Chaos.',72,490,82,C.ink,700);text('Kleine Lösungen für dein Zuhause.',76,565,31,C.muted,400);ctx.save();ctx.globalAlpha=p;organizer(240,780,1,1);ctx.restore();text('ENTDECKE CLEVEREN STAURAUM',540,1510,22,C.gold,700,'center')}
 else if(t<7.2){text('Jeder Zentimeter',72,370,66,C.ink,700);text('zählt.',72,455,66,C.gold,700);text('Nutze ungenutzten Platz smarter.',76,530,30,C.muted,400);organizer(240,730,1,ease((t-3.2)/1.4));roundRect(72,1390,936,120,22,C.white,C.line);text('Übersichtlich. Praktisch. Alltagstauglich.',540,1465,27,C.ink,600,'center')}
 else if(t<11.2){text('Ordnung beginnt',72,360,68,C.ink,700);text('mit der richtigen',72,445,68,C.ink,700);text('Idee.',72,530,68,C.gold,700);organizer(240,690,.92,1);text('MEHR PLATZ FÜR DAS WICHTIGE',540,1370,23,C.muted,700,'center')}
 else {text('Mach dein Zuhause',72,390,65,C.ink,700);text('einfach ordentlicher.',72,475,65,C.ink,700);organizer(240,650,.86,1);roundRect(72,1370,936,145,26,C.ink);text('CASAHIVA',540,1430,30,C.white,700,'center');text('Praktische Ideen für jeden Tag',540,1475,25,'#E4D6BD',400,'center');text('JETZT ENTDECKEN',540,1610,25,C.gold,700,'center')}
 // progress line and discreet footer
 roundRect(72,1770,936,5,3,C.line);roundRect(72,1770,936*clamp(t/15),5,3,C.gold);
 text('CASAHIVA  •  DEIN ZUHAUSE. DEINE ORDNUNG.',540,1840,17,C.muted,600,'center');
}
window.addEventListener('hf-seek',e=>{const p=Promise.resolve(drawFrame(e.detail.time));e.detail.waitUntil?.(p)});
window.drawFrame=drawFrame;drawFrame(0);
