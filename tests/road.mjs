// Take one unmodified save all the way to the edge of the route book.
// No external earnings. Train every branch exclusively from combat income.
import { mkdirSync,writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { play,act,followStar,module } from '../tools/captain.mjs'
import { encode,decode } from '../src/save.js'

const {g}=play({max:36,build:'swarm',watch:3,seed:271828,validate:true})
const w=g.w
let full=0,retries=0,checks=0,longest=0
function check(){
  assert.ok(g.valid(),'bad save at '+w.leg+' / '+w.tick)
  const other=decode(module,encode(g))
  assert.deepEqual(other.g.snapshot(),g.snapshot())
  checks++
}
assert.equal(w.leg,36)
assert.equal(w.phase,1)
assert.ok(w.tech.slice(0,90).every(Boolean))
while(w.leg<9999){
  // Take the lowest ranks first. Refit the body and change the route
  // periodically to cover the three aspects and both road types.
  if(!full){
    let k
    do{
      k=Array.from({length:9},(_,i)=>90+i).sort((a,b)=>w.tech[a]-w.tech[b]).find(i=>!g.status(i))
      if(k)assert.ok(g.training(k,1,true).count===1)
    }while(k)
    if(w.tech.slice(90).every(n=>n===30))full=w.leg
  }
  if(w.leg%10===0)assert.ok(g.aspect(1+w.leg%3))
  if(w.leg%13===0)assert.ok(g.action(7,1+w.leg%3))
  assert.ok(g.choose(1+w.leg%2))
  while(true){
    while(!w.phase&&w.tick<9000){
      if(w.tick%13===0)act(g,'swarm')
      if(w.chase)followStar(g)
      g.step()
      if(w.tick%629===0)assert.ok(g.valid(),'invalid combat state at '+w.leg+' / '+w.tick)
    }
    if(w.phase===1)break
    assert.equal(w.phase,2,'stalled at '+w.leg)
    assert.ok(w.retries<8,'repeated defeats at '+w.leg)
    retries++
    assert.ok(g.choose(0))
  }
  longest=Math.max(longest,w.tick)
  assert.ok(g.valid(),'invalid camp at '+w.leg)
  if(w.leg%100===0)check()
  if(w.leg===9998){
    mkdirSync('.work/qa',{recursive:true})
    writeFileSync('.work/qa/far-well.json',encode(g))
  }
  if(w.leg%1000===0)console.log('Reached crossing',w.leg,'·',w.total,'ticks')
}
check()
assert.ok(full&&w.tech.slice(90).every(n=>n===30))
assert.equal(w.leg,9999)
assert.equal(g.stat(10),9999)
assert.equal(w.phase,1)
assert.ok(!g.choose(1)&&!g.choose(2))
assert.ok(!g.action(7,1))
assert.equal(w.leg,9999)
const before=w.brass+w.spent
assert.ok(g.refund())
assert.equal(w.brass,Math.min(100000000,before))
check()
console.log({full,retries,checks,longest:longest/30,cleared:w.leg,earned:w.earned,legitimateTicks:w.total})
