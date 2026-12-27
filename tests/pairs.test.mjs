import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { play, act } from '../tools/captain.mjs'
const { upgrades }=JSON.parse(readFileSync('upgrades.json'))
const tips=JSON.parse(readFileSync('guide-pairs.json'))
test('guide tips use exactly two different published IDs each',()=>{
  assert.equal(tips.length,3)
  for(const {name,ids,tip} of tips){
    assert.ok(name&&tip)
    assert.equal(ids.length,2)
    assert.notEqual(...ids)
    for(const id of ids)assert.ok(upgrades.find(row=>row.id===id))
  }
})

function road(max,n,order){
  const {g}=play({max,build:'swarm'})
  assert.equal(g.w.phase,1)
  g.refund()
  for(const id of order)assert.ok(g.buy(id),'buy '+id+' at '+max)
  for(const id of tips[n].ids)assert.equal(g.w.tech[id],1)
  assert.ok(g.valid())
  assert.ok(g.choose(1))
  g.drain(()=>{})
  return g
}

test('Two for the road · a double bounce from BOTH sockets',()=>{
  const g=road(1,0,[0,1])
  const seen=new Set()
  for(let t=0;t<2600&&!g.w.phase;t++){
    if(t%12===0)act(g,'bastion')
    g.step()
    g.drain(e=>{if(e.kind===1&&e.power===2)seen.add(e.detail%8)})
  }
  assert.deepEqual([...seen].sort(),[0,1])
})

test('Cooking with light · a mirror beam bursts wet targets',()=>{
  const g=road(9,1,[0,40,50,52,54,20])
  assert.ok(g.mount(0,2)&&g.mount(2,3))
  const adjacent=g.w.guns[0].kind===2 && g.w.guns[2].kind===3
  assert.ok(adjacent)
  let stunned=false,bursts=0
  for(let t=0;t<2400&&!g.w.phase;t++){
    if(t%11===0)act(g,'pinion')
    g.step(t%120<90?1:0)
    let beam=false
    g.drain(e=>{
      if(e.kind===3)beam=true
      if(beam&&e.kind===12)bursts++
    })
    if(bursts&&g.w.units.some(v=>v.kind&&v.stun===17)){stunned=true;break}
  }
  assert.ok(bursts>0&&stunned)
})

test('The rescue flare · a free burning pulse while the regular pulse cools',()=>{
  const g=road(14,2,[...Array.from({length:10},(_,k)=>80+k),...Array.from({length:10},(_,k)=>40+k),20,21,23])
  const w=g.w
  for(let i=0;i<430;i++){
    if(i===365)assert.ok(g.action(3))
    g.step()
  }
  g.drain(()=>{})
  const before=w.pulse
  assert.ok(w.signals.some(s=>s.kind===2))
  assert.ok(before>0)
  assert.ok(g.action(4))
  const events=[]
  g.drain(e=>events.push({...e}))
  assert.equal(w.pulse,before)
  assert.ok(events.some(e=>e.kind===14))
  assert.ok(events.some(e=>e.kind===11&&e.detail===1))
  assert.ok(w.units.some(v=>v.kind&&v.burn===91))
})
