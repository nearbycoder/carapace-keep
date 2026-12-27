import { test } from 'node:test'
import assert from 'node:assert/strict'
import { module, make, play, builds, act } from '../tools/captain.mjs'
import { layout } from '../src/data.js'

test('freestanding Wasm with a fixed Blood layout and no host services',()=>{
  const g=make()
  assert.deepEqual(WebAssembly.Module.imports(module),[])
  assert.equal(g.e.game_size(),layout.World.size*4)
  for(const id of [-1,99,10000]){
    assert.equal(g.buy(id),false)
    assert.equal(g.status(id),1)
    assert.equal(g.price(id),0)
  }
  assert.ok(!g.action(6,3))
  assert.ok(!g.action(5))
  assert.ok(!g.choose(1))
  assert.ok(!g.action(4))
  assert.ok(!g.mount(1,1))
  assert.equal(g.w.phase,0)
  assert.equal(g.w.leg,1)
})
test('a quick first payoff, heat-free vent and cooldowns',()=>{
  const g=make()
  for(let i=0;i<14;i++)g.step()
  assert.ok(g.w.brass>0&&g.w.rebounds>=1)
  assert.equal(g.action(2),true)
  assert.equal(g.action(2),false)
  assert.equal(g.w.heat,0)
  assert.equal(g.action(3),true)
  assert.equal(g.action(3),false)
  for(let i=0;i<90;i++)g.step()
  assert.ok(g.w.wings>0)
  assert.equal(g.w.heat,0)
  assert.equal(g.w.vent,g.stat(5)-90)
  assert.equal(g.w.pulse,g.stat(6)-90)
})
test('all three bodies can be freely exchanged and a town remembers its molt',()=>{
  const {g}=play({max:6})
  const w=g.w
  for(const t of [1,2,3]){
    assert.ok(g.aspect(t))
    assert.equal(w.history[0],t)
  }
  assert.ok(g.aspect(1))
  const heavy=[g.stat(0),g.stat(3),g.stat(4),g.stat(5),g.stat(18),g.stat(19)]
  assert.ok(g.aspect(2))
  assert.ok(g.stat(0)<heavy[0]&&g.stat(3)>heavy[1]&&g.stat(4)<heavy[2]&&g.stat(5)<heavy[3]&&g.stat(19)<heavy[5])
  assert.ok(g.aspect(3))
  assert.ok(g.stat(18)>heavy[4])
  assert.ok(g.choose(1))
  for(let i=0;!w.phase&&i<5000;i++){if(i%13===0)act(g,'bastion');g.step()}
  assert.equal(w.phase,1)
  assert.ok(g.aspect(2))
  assert.equal(w.history[0],3)
})
test('at a defeat the road, brass and grafts survive, and retry repairs the shell',()=>{
  const g=make(45,2)
  let failed=false
  for(let i=0;i<4200;i++){
    if(!g.w.tech[0]&&g.status(0)===0)g.buy(0)
    g.step()
    if(g.w.phase===2){failed=true;break}
  }
  assert.ok(failed)
  assert.ok(g.valid())
  const state=g.snapshot(),before=g.w.brass
  assert.equal(g.step(),2)
  assert.ok(!g.choose(2))
  assert.deepEqual(g.snapshot(),state)
  assert.ok(g.choose(0))
  assert.equal(g.w.tick,0)
  assert.equal(g.w.hp,g.stat(0))
  assert.equal(g.w.retries,1)
  assert.equal(g.w.brass,before)
  assert.ok(g.valid())
})
test('facing the gust and a timely parry are rewarded',()=>{
  let blocks=0,parries=0,impactTicks=0
  const {g}=play({max:5})
  assert.ok(g.choose(1))
  while(!g.w.phase&&g.w.tick<4500){
    const w=g.w
    const attack=w.units.find(e=>[4,9,10].includes(e.kind)&&e.clock<23&&e.r<=710)
    if(w.warning&&w.warning<45)g.action(1,w.gust)
    else if(attack){g.action(1,attack.a);impactTicks++}
    else if(w.tick%11===0)act(g,'bastion')
    g.step()
    g.drain(e=>{if(e.kind===28&&e.detail)blocks++;if(e.kind===29)parries++})
  }
  assert.ok(blocks&&parries&&impactTicks)
  assert.ok(g.w.parries>=parries)
})
test('prioritizing rescues changes the ending even with the same fortress',()=>{
  const {g}=play({max:23,build:'casual'})
  assert.ok(g.choose(1))
  const baseline=g.snapshot()
  const w=g.w
  assert.ok(w.escort&&w.need===6&&w.flare===9)
  while(!w.phase&&w.tick<4000)g.step()
  assert.equal(w.phase,2)
  assert.ok(w.missed>3)
  assert.ok(g.restore(baseline))
  while(!w.phase&&w.tick<4000){
    if(w.tick%18===0&&w.signals.some(s=>s.kind===3))g.action(4)
    g.step()
  }
  assert.equal(w.phase,3)
  assert.equal(w.saved,9)
  assert.equal(g.stat(10),24)
  assert.ok(g.choose(0)&&g.choose(2))
  assert.equal(w.leg,25)
  assert.ok(w.contract&&w.variant)
})
test('the same decision repeats, forks change the road, and charter results persist',()=>{
  const {g}=play({max:24,build:'swarm'}),second=make(),third=make()
  const baseline=g.snapshot()
  assert.ok(second.restore(baseline)&&third.restore(baseline))
  const left=g.stat(24),right=g.stat(25)
  assert.notEqual(left,right)
  assert.ok(g.choose(1)&&second.choose(1)&&third.choose(2))
  assert.equal(g.w.contract,left)
  assert.equal(third.w.contract,right)
  assert.notEqual(g.w.route_seed,third.w.route_seed)
  for(let i=0;i<600;i++){g.step(i%60<30?1:-1);second.step(i%60<30?1:-1)}
  assert.deepEqual(g.snapshot(),second.snapshot())
  const end=play({max:65,validate:true}).g.w
  assert.ok(end.medals.every(n=>n>0))
})
for(const build of Object.keys(builds))test(build+' from a single cannon through four acts and three caravan roads',()=>{
  const seen=new Set(),biomes=new Set()
  const {result,log,g}=play({max:27,build,validate:true,atStep:g=>{
    if(g.w.guard)seen.add(g.w.boss_type)
    biomes.add(g.w.biome)
  }})
  assert.deepEqual([...seen],[1,2,3])
  assert.equal(biomes.size,4)
  assert.equal(result.last,27)
  assert.equal(result.phase,1)
  assert.ok(result.first>=12&&result.first<=40)
  assert.ok(result.auto<=120)
  assert.ok(result.campaign>=1300&&result.campaign<=2400)
  assert.ok(result.retries<8)
  assert.equal(log.length,27)
  assert.equal(g.w.molts,3)
  assert.ok(g.w.history.every(n=>n>0))
})
