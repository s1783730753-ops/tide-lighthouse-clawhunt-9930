/* Tide Lighthouse. Pure deterministic 60 Hz simulation: no DOM, audio or network. */
(function(g){
'use strict';
const L=g.TIDE_MAP,C=L.physics,F=C.step,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),tau=2*Math.PI;
function tide(t){return C.waterCenter+C.waterAmplitude*Math.cos(tau*t/C.waterPeriod)}
function platform(i,t){const p=L.platforms[i],s=p.amp?Math.sin(tau*t/p.period)*p.amp:0;return {...p,x:p.x+(p.axis==='x'?s:0),y:p.y+(p.axis==='y'?s:0)}}
function checkpoint(s){const p=s.beacons?L.platforms.find(q=>q.station===s.beacons):L.platforms[0];return {x:p.x+(s.beacons?p.w*.48:73),y:p.y-C.playerHeight,ground:L.platforms.indexOf(p)}}
function spawn(s){Object.assign(s,checkpoint(s),{vx:0,vy:0,coyote:C.coyote,buffer:0,held:false,direction:1});}
function fresh(){const s={time:0,clock:0,beacons:0,deaths:0,mode:'play',flash:0,last:'',lastSerial:0};spawn(s);return s}
function event(s,e){s.last=e;s.lastSerial++}
function step(s,input={}){
 if(s.mode!=='play')return;
 s.time+=F;s.clock+=F;s.flash=Math.max(0,s.flash-F);
 const direction=clamp((input.right?1:0)-(input.left?1:0),-1,1);
 const beforeGround=s.ground,prevTime=s.time-F;
 if(beforeGround>=0){const p=platform(beforeGround,s.time),old=platform(beforeGround,prevTime);s.x+=p.x-old.x;s.y+=p.y-old.y;}
 let oldFoot=s.y+C.playerHeight,oldX=s.x;
 if(input.jump&&!s.held)s.buffer=C.buffer;else s.buffer=Math.max(0,s.buffer-F);s.held=!!input.jump;
 s.coyote=beforeGround>=0?C.coyote:Math.max(0,s.coyote-F);
 s.vx+=clamp(direction*C.speed-s.vx,-F*C.acceleration,F*C.acceleration);
 if(direction)s.direction=direction;
 if(s.buffer>0&&s.coyote>0){s.vy=-C.jump;s.ground=-1;s.coyote=0;s.buffer=0;event(s,'jump')}
 s.vy=Math.min(1000,s.vy+C.gravity*F);s.x=clamp(s.x+s.vx*F,0,L.world.width-C.playerWidth);s.y+=s.vy*F;
 s.ground=-1;
 if(s.vy>=0){const foot=s.y+C.playerHeight;for(let i=0;i<L.platforms.length;i++){
  const p=platform(i,s.time),old=platform(i,prevTime);
  if(oldFoot<=Math.max(old.y,p.y)+1 && foot>=p.y && s.x+C.playerWidth>p.x+1&&s.x<p.x+p.w-1){
   s.y=p.y-C.playerHeight;s.vy=0;s.ground=i;break;
  }
 }}
 if(s.y+C.playerHeight>=tide(s.time)){s.deaths++;spawn(s);s.flash=.6;event(s,'respawn');return}
 if(s.ground>=0){const p=platform(s.ground,s.time), light=p.x+p.w*.51;
  if(p.station===s.beacons+1&&Math.abs(s.x+C.playerWidth/2-light)<32){s.beacons++;event(s,'beacon');if(s.beacons===3){s.mode='won';event(s,'won')}}
 }
}
g.TideEngine={L,C,F,tide,platform,fresh,step,clamp};
})(globalThis);
