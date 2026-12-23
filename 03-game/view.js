(function(g){
'use strict';const E=g.TideEngine,W=960,H=540,tau=Math.PI*2;
function painter(canvas){
 const c=canvas.getContext('2d');let camera=0,seed=7727;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const stars=Array.from({length:81},()=>[rnd()*1100,rnd()*196, .5+rnd()*1.3,rnd()]);
 const panes=Array.from({length:48},()=>[rnd()*3100,rnd(),rnd()]);
 function path(pts,fill,stroke,width=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function circle(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
 function line(x,y,X,Y,col,width=1){path([[x,y],[X,Y]],null,col,width)}
 function text(str,x,y,col,size=11,align='left'){c.save();c.font='600 '+size+'px ui-monospace, monospace';c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y);c.restore()}
 function hill(cam,f,y,amp,fill){const p=[[-5,H],[-5,y]];for(let x=-5;x<W+10;x+=10){let z=x+cam*f;p.push([x,y+Math.sin(z*.006)*amp+Math.sin(z*.014+1)*amp*.52+Math.cos(z*.022)*amp*.27])}p.push([W+5,H]);path(p,fill)}
 function tower(x,base,scale,lit,t){c.save();c.translate(x,base);c.scale(scale,scale);
  if(lit){c.save();let w=.65+.25*Math.cos(t*.6);path([[0,-106],[-220*w,-126],[-223*w,-91]],'#fbe29b20');path([[0,-106],[198*w,-128],[200*w,-94]],'#fbe29b1c');c.restore()}
  path([[-19,0],[-9,-94],[9,-94],[18,0]],'#e0ceb1','#33494c',1.5);
  path([[0,-92],[9,-92],[18,0],[2,0]],'#9fa99a');
  path([[-15,-40],[13,-41],[15,-25],[-16,-25]],'#ae6655');
  path([[-11,-74],[10,-74],[12,-62],[-13,-62]],'#ae6655');
  rect(-16,-96,32,4,'#283e41');rect(-9,-112,18,15,lit?'#ffe6a1':'#aebcaa');rect(-7,-111,2,13,'#456268');rect(4,-111,2,13,'#456268');
  path([[-15,-112],[0,-126],[15,-112]],'#343f46');line(0,-126,0,-132,'#293b45',2);
  rect(-3,-19,7,19,'#394b4a');rect(-1,-54,4,6,'#465250');c.restore()
 }
 function land(p,i,s){const x=p.x-camera,y=p.y,w=p.w;if(x>W+40||x+w<-40)return;
  if(p.kind==='rock'){
   path([[x,y+3],[x+w,y+3],[x+w-5,y+26],[x+w-17,y+41],[x+w-9,y+63],[x+w-26,535],[x+14,535],[x+7,y+56],[x+13,y+38]],'#293d47');
   for(let j=0;j<w;j+=23){let d=Math.sin(j*2+i)*5;path([[x+j,y+7],[x+j+15,y+9],[x+j+4,y+29+d]],'#3b5054');}
   rect(x,y,w,5,'#d4bd8e');rect(x,y+5,w,3,'#758d7e');
   for(let j=14;j<w-10;j+=23){line(x+j,y-1,x+j+2,y-5,'#8ba698');line(x+j,y-1,x+j-2,y-4,'#8ba698')}
  }else if(p.kind==='lift'){
   const axis=p.axis, center=p.x+w/2-camera;
   if(axis==='y'){line(center,p.y-p.amp-20,center,533,'#9bb0a763',2);rect(center-2,p.y+10,4,100,'#576668')}
   else{line(x-18,y+26,x+w+18,y+26,'#748c8666',2);line(center-12,y+10,center,y+26,'#475856',3);line(center+12,y+10,center,y+26,'#475856',3)}
   path([[x,y+2],[x+w,y+2],[x+w-7,y+15],[x+7,y+15]],'#537c7a','#172f3c',2);rect(x,y,w,3,'#b8d8bd');
   for(let a=7;a<w-5;a+=16)path([[x+a,y+5],[x+a+6,y+5],[x+a+3,y+10]],'#d2ba7b');
  }else{const tidal=p.kind==='tidal';for(const z of [x+10,x+w-12]){rect(z,y+5,6,H-y,'#35464a');line(z+4,y+7,z+4,H,'#607373')}
   line(x+12,y+14,x+w-10,y+54,'#586560',3);line(x+w-10,y+14,x+12,y+54,'#586560',3);
   rect(x,y,w,8,tidal?'#d2a077':'#c5b593');rect(x,y+8,w,4,'#4e6664');
   for(let a=5;a<w-4;a+=14)line(x+a,y,x+a,y+7,'#645c52');
   if(tidal){rect(x+w*.55,y-29,3,29,'#ced8bf');for(let a=0;a<4;a++)rect(x+w*.55-2,y-25+a*6,7,2,'#fdb17d')}
  }
  if(p.station){const cx=x+w*.51,lit=s.beacons>=p.station;
   if(p.station===3)tower(cx+42,y,1.02,lit,s.time);
   if(lit){const grad=c.createRadialGradient(cx,y-38,2,cx,y-38,34);grad.addColorStop(0,'#ffd78480');grad.addColorStop(1,'#ffe49b00');circle(cx,y-38,34,grad)}
   rect(cx-3,y-33,6,33,'#45504b');rect(cx-7,y-42,14,11,lit?'#ffe6a0':'#7b9590');path([[cx-10,y-42],[cx,y-50],[cx+10,y-42]],'#425253');rect(cx-8,y-32,16,2,'#273c43');text('0'+p.station,cx+13,y-16,lit?'#ffe7ae':'#c2cdc0',10)
  }
 }
 function runner(s){const x=s.x-camera,y=s.y; c.save();c.translate(x+11,y+16);c.scale(s.direction,1);
  let swing=s.ground>=0?Math.sin(s.time*16)*Math.min(1,Math.abs(s.vx)/170):.75;
  line(-1,7,-5-swing*4,15,'#243940',4);line(1,7,4+swing*4,15,'#273c43',4);
  path([[-6,-4],[4,-6],[8,8],[-7,9]],'#e9a956','#594f48',1.5);
  path([[-6,-1],[-12,2],[-10,6],[-5,5]],'#ba7056');rect(-4,-13,10,9,'#dfb895');rect(-5,-16,11,5,'#f3c880');rect(-6,-13,15,2,'#f3c880');
  line(3,0,9,4,'#e3b58e',3);rect(8,5,5,6,'#ffe698');rect(7,4,7,2,'#705c4f');c.restore()}
 function frame(s,screen,reduce){
  const title=screen==='title', t=s.time;
  const target=title?76:E.clamp(s.x-W*.32,0,E.L.world.width-W);camera=reduce||Math.abs(target-camera)>350?target:camera+(target-camera)*.115;
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#132b3d');sky.addColorStop(.46,'#557278');sky.addColorStop(.75,'#b7a88b');sky.addColorStop(1,'#bac0a4');rect(0,0,W,H,sky);
  for(const [xx,yy,r,a] of stars){let x=(xx-camera*.065+1100)%1100-70;circle(x,yy,r,'rgba(247,228,176,'+(.31+a*.4)+')')}
  const mx=765-camera*.07;let glow=c.createRadialGradient(mx,93,7,mx,93,72);glow.addColorStop(0,'#ffe5ad5c');glow.addColorStop(1,'#ffdda000');circle(mx,93,72,glow);circle(mx,93,24,'#eaddb2');circle(mx+8,88,21,'#c5c7aa');
  for(let i=0;i<7;i++){const x=(i*157+81-camera*.12+1400)%1120-100,y=125+i%3*18;path([[x-40,y],[x-16,y-2],[x+2,y-8],[x+26,y-8],[x+55,y]],'#d0d5bf30')}
  hill(camera,.15,242,21,'#638284');hill(camera,.30,295,25,'#476a70');
  let bx=753-camera*.31;tower(bx,290,.57,true,t*.4);path([[bx-60,291],[bx-12,276],[bx+14,276],[bx+56,294]],'#4e7374');
  hill(camera,.43,353,24,'#335760');
  for(const [xx,a,b] of panes){const x=xx-camera*.44-100;if(x>0&&x<W){const y=314+19*a;rect(x,y,2+b*3,1.5,'#c9b586')}}
  // Sea behind the architecture; translucent foreground surface below.
  const water=E.tide(t);const sea=c.createLinearGradient(0,water,0,H);sea.addColorStop(0,'#3d888c');sea.addColorStop(1,'#153d53');rect(0,water,W,H-water,sea);
  for(let i=0;i<E.L.platforms.length;i++)land(E.platform(i,t),i,s);
  runner(s);
  const edge=[[0,H]];for(let x=0;x<=W;x+=5)edge.push([x,water+Math.sin((x+camera+t*28)*.05)*2+Math.sin((x+t*18)*.019)*1.6]);edge.push([W,H]);path(edge,'#49a6a278');path(edge.slice(1,-1),null,'#a3dfcb',2);
  for(let k=0;k<30;k++){const x=(k*181.4-camera*.8-t*5+30000)%1040-30,y=water+11+(k*37)%72;line(x,y,x+9+k%22,y,'#b2e0ce55')}
  // Screen-print registration marks.
  for(const [x,y,d,e] of [[12,12,1,1],[W-12,12,-1,1],[12,H-12,1,-1],[W-12,H-12,-1,-1]]){line(x,y,x+d*10,y,'#d2d4b171');line(x,y,x,y+e*10,'#d2d4b171')}
  if(s.flash>0&&!reduce){rect(0,0,W,H,'rgba(165,226,213,'+s.flash*.17+')')}
  if(screen==='play'&&s.clock<5)text('01   >   '+ '向东巡灯',40,48,'#e5e4c0',13);
 }
 return {frame,reset(){camera=0}}}
g.TideView={painter};
})(globalThis)
