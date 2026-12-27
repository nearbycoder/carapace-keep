// Deterministic playtest captains. These use the same read-only view and public
// commands as a person. No grant, skip, acceleration or combat overrides.
import { readFileSync } from 'node:fs'
import { Game } from '../src/game.js'
export const module = new WebAssembly.Module(readFileSync(new URL('../play/game.wasm', import.meta.url)))
export const make = (seed=3119, level=0) => new Game(module, seed, level)
export const builds = {
  bastion: [0,10,11,2,20,12,21,22,14,1,23,24,40,41,3,4,6,13,70,50,54,52,25,27,5,8,7,26,28,29,9,43,45,47,80,82,84,86,88,60,62,64,66,68,15,17],
  pinion: [0,10,11,30,32,12,1,2,34,36,60,61,50,51,53,14,20,31,33,35,37,38,39,63,65,55,57,40,41,54,3,5,7,4,6,8,9,62,64,66,68,67,69,13,15],
  swarm: [0,10,11,70,72,12,20,14,80,82,13,15,71,74,76,78,73,75,77,79,40,41,43,45,50,52,54,81,83,85,84,86,87,88,89,17,16,18,19,42,44,46,48,47,49],
  casual: [0,10,11,12,14,20,1,2,13,15,70,40,50,16,18,17,19,21,22,23,24,25,26,27,28,29,3,4,5,6,7,8,9,41,43,45,52,54,51,53,55,57,56,58,59],
}
const gap = (a,b) => Math.abs((a-b+540)%360-180)
export function aim(g) {
  const w=g.w
  let target, closest=Infinity, rush=0, count=0
  for(const e of w.units) {
    if(!e.kind || e.r>1110 || (e.kind===5 && e.r>545))continue
    if(e.r<485)rush++
    if(e.r<890)count++
    const rank = e.r + gap(e.a,w.bearing) * .62 + (e.kind===9 && w.guard?750:0) - ([10,4,8,12].includes(e.kind)?285:0)
    if(rank<closest){target=e;closest=rank}
  }
  return {target, rush, count}
}

export function act(g, build) {
  const w=g.w, casual=build==='casual'
  if (w.signals.some(s=>s.kind>1) && !w.recall && (w.escort || !casual)) g.action(4)
  if(w.heat>g.stat(1)*.68 && !w.vent && !casual)g.action(2)
  if(casual && w.pilot)return
  const {target,rush,count}=aim(g)
  if(target && !(build==='pinion' && w.tech[32] && rush<2))g.action(1,target.a)
  if((rush>1 || count>=5) && !w.pulse && !casual)g.action(3)
}

export function shop(g,build,history=[]) {
  const w=g.w
  if(w.molts>0)g.aspect(({bastion:1,pinion:2,swarm:3,casual:1})[build])
  const picks=builds[build]
  const ids=[...new Set([...picks,...Array.from({length:90},(_,i)=>i)])]
  let count=0
  while(count<80) {
    let id=ids.find(i=>g.status(i)===0)
    if(id===undefined) {
      let t=build==='swarm'?[97,90,94,92,95]:[90,92,95,96,98]
      if(g.stat(10)<10)break
      id=t.sort((a,b)=>g.w.tech[a]-g.w.tech[b]).find(i=>g.status(i)===0)
      if(id===undefined)break
    }
    if(!g.buy(id))throw Error('Bad quote '+id)
    history.push(id)
    count++
  }
}
export function followStar(g) {
  const w=g.w
  if(!w.chase||w.tick%6)return
  g.action(1,w.beacon+g.stat(47)*Math.round(g.stat(32)/9))
}
export function play({seed=428,build='bastion',mode=0,max=27,route=0,watch=0,validate=false,atStep,atWell,quiet=true}={}){
  const g=make(seed,mode), w=g.w
  const log=[],seen=new Set(),history=[]
  let retries=0,first=0,auto=0,elapsed=0,lowest=1
  while(w.leg<=max && retries<20 && w.total<600000) {
    let low=1
    while(!w.phase && w.tick<9000){
      if(w.tick%(build==='casual'?33:13)===0)act(g,build)
      if(w.leg===1 && !w.tech[0] && g.status(0)===0){g.buy(0);first=w.total/30;history.push(0)}
      if(watch)followStar(g)
      const spin=build==='pinion'&&w.tech[32]&&w.tick%120<78&&!(watch&&w.chase)
      if(atStep)atStep(g)
      g.step(spin?1:0)
      low=Math.min(low,w.hp/g.stat(0))
      if(validate && w.tick%29===0 && !g.valid())throw Error('Invalid state at '+w.leg+'/'+w.tick)
    }
    if(!w.phase)throw Error('Stall at '+w.leg)
    if(w.phase===2){
      retries++
      if(!quiet)console.log('Failure',w.leg,w.tick/30,w.hp,w.brass)
      g.choose(0)
      if(w.retries>=3)shop(g,build,history)
      continue
    }
    lowest=Math.min(lowest,low)
    if(atWell)atWell(g)
    if(validate && (!g.valid()||!g.restore(g.snapshot())))throw Error('Invalid save at '+w.leg)
    const entry={leg:w.leg,sec:Math.round(w.tick/30),kills:w.run_kills,brass:w.income,low:Math.round(low*100),saved:w.saved,build:history.length}
    log.push(entry)
    if(!quiet)console.log(Object.values(entry).join('  '))
    if(w.phase===3){elapsed=w.total/30;g.choose(0)}
    if(w.leg===max)break
    if(watch&&w.leg>=24)g.action(7,Math.min(watch,g.stat(29)+1))
    shop(g,build,history)
    if(w.pilot && !auto)auto=w.total/30
    for(let i=0;i<90;i++)if(w.tech[i])seen.add(i)
    if(!g.choose(route||1+(w.leg%2)))throw Error('route failed')
  }
  const result={build,mode,seed,first:Math.round(first),auto:Math.round(auto),campaign:Math.round(elapsed),last:w.leg,phase:w.phase,retries,lowest:Math.round(lowest*100),kills:w.kills,brass:w.earned,nodes:seen.size,rescues:w.rescues}
  return {g,log,result,history}
}
if(import.meta.main){
  const which=process.argv[2]
  const results=[]
  for(const build of which?[which]:Object.keys(builds)){
    for(const seed of [428,31415,337047]){
      results.push(play({seed,build,quiet:!which,validate:true}).result)
      if(which)break
    }
  }
  console.table(results)
}
