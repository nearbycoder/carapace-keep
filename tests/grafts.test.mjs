import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { make, play } from '../tools/captain.mjs'
import { layout, branches, grafts } from '../src/data.js'

const ids=Array.from({length:99},(_,i)=>i)
const wells=[]
// Every fixture is a real road, reached through normal public commands.
const {g:full}=play({seed:428,max:38,build:'bastion',validate:true,atWell:g=>wells[g.w.leg]=g.snapshot()})
function at(leg,g=make()){
  assert.ok(g.restore(wells[leg]),'load well '+leg)
  if(g.w.phase===3)assert.ok(g.choose(0))
  g.refund()
  assert.equal(g.w.spent,0)
  return g
}
test('90 distinct named grafts from the same nine branches as the public guide',()=>{
  const data=JSON.parse(readFileSync('upgrades.json'))
  assert.equal(data.title,'Carapace Keep')
  assert.equal(data.upgrades.length,90)
  assert.equal(new Set(data.upgrades.map(v=>v.name)).size,90)
  assert.equal(new Set(data.upgrades.map(v=>v.id)).size,90)
  assert.equal(branches.length,9)
  assert.deepEqual(data.upgrades,grafts.slice(0,90).map(({id,branch,name,description})=>({id,branch:branches[branch].name,name,description})))
  assert.equal(grafts.length,99)
})

test('reach and equip all nodes using real earnings, preview and refund exactly',()=>{
  assert.equal(full.w.leg,38)
  assert.ok(full.w.tech.subarray(0,90).every(Boolean))
  const g=at(38),w=g.w,bank=w.brass
  for(const i of ids){
    const saved=g.snapshot(),price=g.price(i)
    assert.equal(g.status(i),0)
    const after=Array.from({length:24},(_,j)=>g.preview(i,j))
    assert.deepEqual(g.snapshot(),saved)
    const before=w.brass
    assert.ok(g.buy(i))
    assert.equal(w.brass,before-price)
    assert.equal(w.tech[i],1)
    assert.equal(g.valid(),true)
    assert.deepEqual(Array.from({length:24},(_,j)=>g.stat(j)),after)
    if(i<90){
      assert.equal(g.status(i),1)
      assert.equal(g.buy(i),false)
    }
  }
  assert.equal(g.stat(2),8)
  for(let i=0;i<8;i++)for(let t=1;t<=4;t++)assert.ok(g.mount(i,t))
  assert.ok(!g.mount(8,1)&&!g.mount(-1,2)&&!g.mount(0,5))
  assert.ok(g.refund()>0)
  assert.equal(w.brass,bank)
  assert.ok(g.valid())
  assert.equal(g.stat(2),3)
  assert.ok(!g.mount(0,3))
  assert.ok(g.choose(1))
  assert.equal(g.refund(),0)
  assert.equal(g.aspect(3),false)
})

test('training quotes honor affordability, escalating price and the cap of 30',()=>{
  const g=at(38)
  for(let i=90;i<99;i++){
    g.refund()
    assert.deepEqual(g.training(i),{count:0,cost:0})
    assert.ok(g.buy((i-90)*10))
    const before=g.w.brass
    const quote=g.training(i,5)
    assert.equal(quote.count,5)
    assert.equal(g.w.tech[i],0)
    assert.deepEqual(g.training(i,5,true),quote)
    assert.equal(before-g.w.brass,quote.cost)
    assert.equal(g.w.tech[i],5)
    let cost=0
    while(g.w.tech[i]<30){
      while(g.status(i)===4)assert.ok(g.offline(14400))
      assert.ok(g.price(i)>cost)
      cost=g.price(i)
      assert.ok(g.training(i,30,true).count>0)
    }
    assert.ok(!g.buy(i))
    assert.ok(g.valid())
    assert.deepEqual(g.training(i),{count:0,cost:0})
  }
  assert.equal(g.training(-1,999,true).count,0)
  assert.equal(g.training(88,999,true).count,0)
})

function acquire(g,id){
  if(id<0 || g.w.tech[id])return
  acquire(g,g.parent(id))
  if(id<90&&id%10===9)acquire(g,id-1)
  assert.ok(g.buy(id),'reach prerequisite '+id+' at '+g.w.leg)
}
function pair(g,id,leg,extras,aspect){
  at(leg,g)
  if(g.w.molts)g.aspect(aspect)
  acquire(g,g.parent(id))
  if(id<90&&id%10===9)acquire(g,id-1)
  for(const e of extras)acquire(g,e)
  assert.equal(g.status(id),0,'still available '+id)
}

const F=layout.World.fields
// No bookkeeping differences count. Only a changed combat result, mounted
// gun, advancing clock, hazard, cooldown, ability, or earned reward qualifies.
function different(a,b){
  for(const [first,last] of [['phase','phase'],['wave','wave'],['hp','aim'],['pilot','charge'],['earned','drones'],['mine','line'],['guns','signals']]){
    const start=F[first].index,end=F[last].index+F[last].count*F[last].stride
    for(let i=start;i<end;i++)if(a[i]!==b[i])return true
  }
  return false
}
const focus={
  1:[2],3:[2],5:[2],7:[2],8:[1],12:[0],14:[0,40,50,72],15:[0,20,21,22,23,70],16:[0,20],18:[0],19:[0,40,50],
  25:[0,1,2,10,40,70,50],26:[0],27:[0],29:[],
  31:[0,40,50],33:[0,40,50],36:[0,40,50],38:[0,40,50],
  41:[0],43:[0],45:[0],46:[0],47:[0],48:[41],49:[0],
  53:[0],54:[40],55:[0],56:[40],58:[40],59:[0],
  61:[],62:[],63:[],64:[],65:[],66:[],67:[],68:[],69:[],
  72:[0],73:[0,1,2,40,50,10],75:[0],76:[0],77:[0,1,2,21,40,50,10,14],78:[40],
  80:[],81:[20],82:[],83:[0,21,22,23],85:[0,2,12,14,22,24,41,50,70,72],86:[0,20,40,50],87:[0],88:[0],
  91:[0,2,12,14,22,24,41,50,70,72],93:[0,40,50],97:[72]
}
const a=make(),b=make()
function exercise(id,leg,trial){
  const extra=focus[id]||[]
  const aspect=[75,29,83,26].includes(id)?2:1
  pair(a,id,leg,extra,aspect)
  pair(b,id,leg,extra,aspect)
  assert.ok(b.buy(id))
  assert.ok(a.choose(1)&&b.choose(1))
  if(id===46||id===55){
    for(const g of [a,b])for(let i=0;i<g.stat(2);i++)assert.ok(g.mount(i,id===46?2:3))
  }
  const auto=id>=10&&id<20
  const still=[29,75,83].includes(id)
  const reload=[14,16,17,18,19,31,33,36,93].includes(id)
  const stop=leg<=10?3900:1750
  for(let i=0;i<stop&&!a.w.phase;i++){
    const wave=i%290
    for(const g of [a,b]){
      if(!auto&&!still&&i%48===0)g.action(1,(i*7+trial*49+35)%360)
      if(!still&&!reload&&(id===71?g.w.hp<g.stat(0):wave===47))g.action(2)
      if(!still&&id!==18&&i%223===21)g.action(3)
      if(id!==15&&i%71===42)g.action(4)
      g.step(auto||still?0:i%120<67?1:0)
    }
    if(different(a.data,b.data)){
      assert.ok(a.valid()&&b.valid(),'valid comparison at tick '+i)
      return true
    }
  }
  return false
}
for(const {id,name} of grafts)test('live effect '+id+' · '+name,()=>{
  // Both runs start with identical earned technology except the graft
  // being studied. No edits to HP, timers, enemies, brass or save data.
  const attempts=[15,71,83].includes(id)?[6,7,8,9,10,11]:[46,55].includes(id)?[6,7,8,9,11,17]:[85,91,25,77].includes(id)?[10,11,12,14]:[17,20,14,15,22,18,19,21]
  let changed=false
  for(const [j,leg] of attempts.entries())if(exercise(id,leg,j)){changed=true;break}
  assert.ok(changed,'no change from '+name)
})
