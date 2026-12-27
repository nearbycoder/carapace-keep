import { test } from 'node:test'
import assert from 'node:assert/strict'
import { make, play, act, shop, module } from '../tools/captain.mjs'
import { layout } from '../src/data.js'
import { encode,decode } from '../src/save.js'

const finish=play({max:24,build:'bastion',seed:904}).g.snapshot()
function caravan(){
  const g=make()
  assert.ok(g.restore(finish))
  assert.equal(g.w.phase,1)
  return g
}
function guide(g){
  const w=g.w
  if(!w.chase||w.tick%6)return
  g.action(1,w.beacon+g.stat(47)*Math.round(g.stat(32)/9))
}

test('watches unlock after the ending, a new color takes all three stars',()=>{
  const early=make()
  assert.ok(!early.action(7,1)&&!early.action(8,2))
  const g=caravan(),w=g.w
  assert.equal(g.stat(29),0)
  assert.ok(!g.action(7,2)&&!g.action(8,1))
  assert.ok(g.action(7,1))
  assert.equal(w.vigil,1)
  assert.ok(g.action(7,0))
  assert.equal(w.vigil,0)
  for(let i=1;i<=3;i++){
    assert.ok(g.action(7,i))
    shop(g,'bastion')
    const again=decode(module,encode(g)).g
    assert.equal(again.w.vigil,i)
    assert.ok(g.choose(1))
    assert.deepEqual([w.watch,w.vigil],[i,0])
    assert.ok(!g.action(7,0)&&!g.action(8,0))
    let calls=0,caught=0,bonus=0,time=0
    const memo=make()
    while(!w.phase&&w.tick<6000){
      if(w.tick%13===0)act(g,'bastion')
      guide(g)
      if(w.chase){
        assert.ok(memo.restore(g.snapshot()))
        assert.ok(w.chase<=240&&w.lit<=g.stat(30))
        time++
      }
      g.step()
      g.drain(e=>{
        if(e.kind===30)calls++
        if(e.kind===31){caught++;bonus+=e.power}
      })
    }
    assert.equal(w.phase,1)
    assert.deepEqual([calls,caught,w.stars,bonus],[3,3,3,3*g.stat(33)])
    assert.ok(time>=g.stat(30)*3&&time<720)
    assert.equal(w.watches[i-1],1)
    assert.equal(w.lacquer,i)
    assert.equal(g.stat(29),i)
    assert.ok(g.valid()&&g.restore(g.snapshot()))
    assert.ok(g.action(8,0)&&g.action(8,i))
  }
  assert.deepEqual([...w.watches],[1,1,1])
  assert.ok(!g.action(8,4)&&!g.action(7,-1))
  assert.ok(g.choose(2))
  assert.deepEqual([w.watch,w.lacquer],[0,3])
})

test('an automatic pilot cannot catch a star or spend the player’s color reward',()=>{
  const g=caravan()
  shop(g,'bastion')
  assert.ok(g.action(7,1)&&g.choose(2))
  let missed=0
  while(!g.w.phase&&g.w.tick<6000){
    g.step()
    g.drain(e=>{if(e.kind===32)missed++})
  }
  assert.ok(missed&&g.valid())
  assert.equal(g.w.stars,0)
  assert.equal(g.stat(29),0)
  assert.ok(!g.action(8,1))
})

test('after a loss the daylight exit preserves the route and all earnings',()=>{
  const g=caravan(),w=g.w
  assert.ok(g.refund()>0)
  g.action(6,2)
  assert.ok(g.action(7,1)&&g.choose(2))
  while(!w.phase&&w.tick<4200)g.step()
  assert.equal(w.phase,2)
  const check=[w.leg,w.route_seed,w.brass,w.variant,w.boss_type]
  assert.ok(g.choose(3)&&g.valid())
  assert.equal(w.watch,0)
  assert.equal(w.stars,0)
  assert.equal(w.chase,0)
  assert.deepEqual([w.leg,w.route_seed,w.brass,w.variant,w.boss_type],check)
  assert.equal(w.hp,g.stat(0))
})

test('save validation rejects impossible watch and lacquer records',()=>{
  const g=caravan(),before=g.snapshot()
  for(const [name,value] of Object.entries({watch:1,vigil:2,lit:1,chase:300,stars:2,beacon:360,lacquer:2,watches:1})){
    const array=before.slice()
    array[layout.World.fields[name].index]=value
    assert.ok(!g.restore(array),name)
    assert.deepEqual(g.snapshot(),before)
  }
})
