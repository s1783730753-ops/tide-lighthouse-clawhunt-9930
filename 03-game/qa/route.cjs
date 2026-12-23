// Offline QA pilot: calls precisely the normal input API; never alters game state.
const fs=require('node:fs'),path=require('node:path');
require('../level.js');require('../engine.js');
const E=global.TideEngine,W=E.C.playerWidth,F=E.F;
function solve(verbose=false){
 let s=E.fresh(),keys=[],route=[];
 const mask=i=>({left:!!(i&1),right:!!(i&2),jump:!!(i&4)});
 function roll(q,arr,bits){E.step(q,mask(bits));arr.push(bits)}
 function steer(q,target){const dx=target-(q.x+W/2);return dx>4?2:dx< -4?1:0}
 function station(q,arr,i){if(!E.L.platforms[i].station)return;for(let t=0;t<100&&q.beacons<E.L.platforms[i].station;t++){let p=E.platform(i,q.time);roll(q,arr,steer(q,p.x+p.w*.51))}}
 for(let i=0;i<E.L.platforms.length-1;i++){
  let candidate=null;const j=i+1;
  for(let wait=0;wait<720&&!candidate;wait+=8){
    for(const off of [28,18,9,4,36,47,58]){
     let q={...s},arr=[],invalid=false;
     for(let t=0;t<wait;t++){roll(q,arr,0);if(q.ground!==i||q.deaths) {invalid=true;break}}
     if(invalid)continue;
     for(let t=0;t<130;t++){const p=E.platform(i,q.time);if(q.x+W/2>=p.x+p.w-off)break;roll(q,arr,2);if(q.ground!==i||q.deaths){invalid=true;break}}
     if(invalid)continue;
     for(let t=0;t<90;t++){const p=E.platform(j,q.time);roll(q,arr,steer(q,p.x+p.w*.40)|(t===0?4:0));
      if(q.deaths)break;if(t>0&&q.ground>=0){if(q.ground===j){station(q,arr,j);if(!q.deaths&&(!p.station||q.beacons>=p.station))candidate={q,arr,wait,off}}break}
     }if(candidate)break;
    }
  }
  if(!candidate)throw Error('No approach for '+i+' → '+j+' state='+JSON.stringify(s));s=candidate.q;keys.push(...candidate.arr);
  route.push({platform:E.L.platforms[j].id,frame:keys.length,time:+s.clock.toFixed(3),beacons:s.beacons});if(verbose)console.log(route.at(-1));
 }
 if(s.mode!=='won'||s.deaths!==0)throw Error('Did not complete route');
 return {keys,route,s};
}
module.exports={solve};
if(require.main===module){const r=solve(true),runs=[];for(const k of r.keys){if(runs.length&&runs.at(-1)[0]===k)runs.at(-1)[1]++;else runs.push([k,1])}
 fs.writeFileSync(path.join(__dirname,'route.json'),JSON.stringify({description:'Original complete normal-controls reference run. mask bit 1 = left, 2 = right, 4 = jump; run lengths are 60 Hz frames.',hz:60,runs,route:r.route,frames:r.keys.length},null,2)+'\n');}
