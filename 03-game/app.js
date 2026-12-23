(function(){
'use strict';const $=s=>document.getElementById(s),E=globalThis.TideEngine,draw=globalThis.TideView.painter($('scene')),held=new Set(),touch={left:new Set,right:new Set,jump:new Set};let game=E.fresh(),screen='title',accum=0,prev=0,lastSerial=0,lastHud='';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
function clear(){held.clear();for(const k in touch)touch[k].clear();accum=0}
function say(msg){$('announce').textContent=msg}
function overlay(s){clear();screen=s;const on=s!=='play';$('veil').hidden=!on;$('pause').disabled=s==='won'||s==='title';$('pause').textContent=s==='pause'?'继续 P':'暂停 P';$('restart').disabled=s==='title';if(!on)return;
 const desc={title:['沿岸信号录 • 03 / 夜潮','潮汐灯塔','TIDEBOUND / LIGHTHOUSE','穿过三段潮汐栈道，依次点亮沿岸航灯。低滩会被淹没，等海水回落再起跳。','开始巡灯'],pause:['遥测待机 / STANDBY','巡检暂停','HOLDING POSITION','位置、潮位与计时均已冻结。按 P 或下方按钮继续。','继续巡灯'],won:['三站接通 / SIGNAL RESTORED','全线复明','ALL STATIONS ONLINE','本次巡检 '+clock(game.clock)+'，落水 '+game.deaths+' 次。三个航灯已恢复，船队可以归港。','再次巡灯']}[s];
 ['kicker','headline','subtitle','brief'].forEach((id,i)=>$(id).textContent=desc[i]);$('primary').textContent=desc[4]+' →';if(s!=='title')$('primary').focus({preventScroll:true});say(desc[1])
}
function start(){game=E.fresh();lastSerial=0;draw.reset();overlay('play');say('巡灯开始，向东前进。')}
function toggle(){if(screen==='play')overlay('pause');else if(screen==='pause')overlay('play')}
$('primary').onclick=()=>screen==='pause'?overlay('play'):start();$('pause').onclick=toggle;$('restart').onclick=start;
for(const k of ['left','right','jump']){
 const b=$(k);b.addEventListener('pointerdown',ev=>{if(screen!=='play')return;ev.preventDefault();try{b.setPointerCapture(ev.pointerId)}catch{/* Detached pointer or synthetic UI test: release also clears on blur. */}touch[k].add(ev.pointerId)});
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(evt,e=>touch[k].delete(e.pointerId))
}
const mapped=['ArrowLeft','ArrowRight','ArrowUp','Space','KeyA','KeyD','KeyW','KeyP','Escape','KeyR'];
window.addEventListener('keydown',e=>{if(!mapped.includes(e.code))return;if(e.code==='Space'&&e.target.tagName==='BUTTON'&&screen!=='play')return;if(screen==='title')return;e.preventDefault();if(!e.repeat){if(e.code==='KeyP'||e.code==='Escape'){toggle();return}if(e.code==='KeyR'){start();return}}if(screen==='play')held.add(e.code)});
window.addEventListener('keyup',e=>held.delete(e.code));window.addEventListener('blur',()=>{if(screen==='play')overlay('pause');else clear()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&screen==='play')overlay('pause')});
function updateHud(){let h=E.tide(game.time),f=Math.round(100*(511-h)/84),state=f>=78?'高 · 危险':f<=24?'低 · 可涉':Math.sin(Math.PI*2*game.time/12)>0?'涨 ↑':'退 ↓',sec=game.x<1030?'第一海区 · 旧港':game.x<1770?'第二海区 · 潮闸':'第三海区 · 远望台';let data=[game.beacons,f,state,clock(game.clock),game.deaths,sec].join('|');if(data===lastHud)return;lastHud=data;$('sector').textContent=sec;$('lights').textContent='● '.repeat(game.beacons)+'○ '.repeat(3-game.beacons);$('tide').textContent=state;$('bar').style.width=f+'%';$('time').textContent=clock(game.clock);$('falls').textContent=String(game.deaths).padStart(2,'0')}
function frame(ts){const dt=prev?Math.min(.1,(ts-prev)/1000):0;prev=ts;if(screen==='play'){
 accum+=dt;while(accum+1e-10>=E.F&&screen==='play'){E.step(game,{left:held.has('ArrowLeft')||held.has('KeyA')||touch.left.size,right:held.has('ArrowRight')||held.has('KeyD')||touch.right.size,jump:held.has('Space')||held.has('ArrowUp')||held.has('KeyW')||touch.jump.size});accum-=E.F;if(game.lastSerial!==lastSerial){lastSerial=game.lastSerial;if(game.last==='respawn')say('落水，已从最近灯站复位。');if(game.last==='beacon')say('第 '+game.beacons+' 座灯站已点亮。');if(game.last==='won')overlay('won')}}}
 // Pause is a true framebuffer hold: keep the exact last rendered game frame,
 // including the camera interpolation and transient route signage. The DOM overlay
 // handles pause messaging; the simulation and all HUD counters remain stopped.
 if(screen!=='pause')draw.frame(game,screen,reduce);updateHud();requestAnimationFrame(frame)}
 overlay('title');requestAnimationFrame(frame)
})();
