// A less predictable captain. Switch difficulty, helm, bearing and
// loadout mid-fight, occasionally claim offline wages and rebuild at wells.
// The lightweight seeded generator keeps the sequence reproducible.
import assert from 'node:assert/strict'
import { make,act,shop,followStar } from '../tools/captain.mjs'
let ri=1831753
const int=n=>(ri=ri*48271%2147483647)%n
const builds=['swarm','pinion','bastion','casual']
const mirror=make()
let checks=0,turns=0,defeats=0,built=0,refits=0,rebuilds=0,roads=0,snapshots=0
for(let pass=0;pass<24;pass++){
  const g=make(int(1e9)+1,int(3))
  const w=g.w
  const check=why=>{
    assert.ok(g.valid(),why+' invalid at seed '+w.seed+', crossing '+w.leg+', tick '+w.tick)
    if(++checks%211===0){
      assert.ok(mirror.restore(g.snapshot()));snapshots++
    }
  }
  let retries=0
  while(w.leg<=44&&w.total<310000){
    let turn=0
    const build=builds[int(4)]
    while(!w.phase&&w.tick<7500){
      if(w.tick%22===0)act(g,build)
      if(w.chase&&int(3))followStar(g)
      if(!int(111))g.action(6,int(3))
      if(!int(34))turn=int(3)-1
      if(!int(84))g.action(1+int(5),int(360))
      if(!int(144)){
        const slot=int(g.stat(2))
        if(g.mount(slot,1+int(4)))refits++
      }
      if(!int(63)){
        const n=int(99)
        if(g.buy(n))built++
      }
      g.step(turn);turns++
      if(!int(31))check('march')
    }
    check('end')
    assert.ok(w.phase)
    if(w.phase===2){
      defeats++
      if(w.retries>1)g.action(6,1)
      assert.ok(g.choose(0))
      shop(g,'swarm')
      if(++retries>26)throw Error('too many retries')
      continue
    }
    roads++
    if(w.phase===3)g.choose(0)
    if(!int(6)){g.refund();check('rebuild');rebuilds++}
    if(int(4)===1)g.offline(int(1800))
    shop(g,build)
    if(w.molts>0)g.aspect(1+int(3))
    if(w.leg>24&&int(2))g.action(7,Math.min(g.stat(29)+1,3))
    check('well')
    g.choose(1+int(2));check('depart')
  }
  assert.equal(w.leg,45)
}
assert.equal(roads,24*44)
assert.ok(defeats&&refits&&rebuilds&&snapshots)
console.log({turns,checks,roads,defeats,built,refits,rebuilds,snapshots})
