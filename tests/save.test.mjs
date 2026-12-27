import { test } from 'node:test'
import assert from 'node:assert/strict'
import { make, module, play, act } from '../tools/captain.mjs'
import { layout } from '../src/data.js'
import { encode, decode, Logbook, defaults, settings, writeSettings } from '../src/save.js'

const slot='carapace-keep:v1'
const time=Date.UTC(2025,0,2,10,15)
class Storage extends Map{
  getItem(key){return this.get(key)??null}
  setItem(key,value){this.set(key,value)}
}
test('save round trip preserves the next three volleys exactly',()=>{
  const g=make()
  for(let i=0;i<88;i++)g.step()
  const raw=encode(g,time)
  assert.ok(raw.length<95000)
  const copy=decode(module,raw).g
  assert.deepEqual(copy.snapshot(),g.snapshot())
  for(const a of [g,copy]){
    a.action(1,162)
    for(let i=0;i<322;i++)a.step(i%56<12?-1:0)
    a.action(3)
  }
  assert.deepEqual(copy.snapshot(),g.snapshot())
})
test('truncation, wrong format, old versions, edited time and invalid states leave progress intact',()=>{
  const g=make()
  const raw=encode(g,time)
  for(const data of ['',null,'{}','{','[]','x'.repeat(96000),raw.slice(0,-5),raw.replace('Keep','Keeper'),raw.replace('"version":1','"version":2'),raw.replace(String(time),'1')])assert.throws(()=>decode(module,data))
  const initial=g.snapshot(),fields=layout.World.fields
  const tests={hp:0,phase:3,leg:30,aspect:2,boon:3,tech:4,spent:1000,brass:50000,rng:0,
    guns:2,units:-1,boss:17,boss_type:3,guard:4,signals:3,flare:0,aim:-1,bearing:500,molts:2,
    contract:4,medals:1,history:1,packs:9999,charge:36,mode:4,manual:200,work:99,tick:1e15,
    event_id:1073741824,total:Infinity,wave_time:999,shield:91,heat:-1}
  for(const [field,value] of Object.entries(tests)){
    const data=initial.slice()
    data[fields[field].index]=value
    assert.equal(g.restore(data),false,'reject '+field+' = '+value)
    assert.deepEqual(g.snapshot(),initial)
  }
  for(const data of [null,initial.slice(0,-1),[...initial,0],initial.map(v=>v+.25)])assert.equal(g.restore(data),false)
})
test('atomic load fallback, reload after credit and four-hour cap',()=>{
  const data=new Storage()
  const current=make()
  const amount=current.stat(11)
  current.step()
  data.setItem(slot,encode(current,time))
  const g=make(13),book=new Logbook(module,data)
  const recap=book.open(g,time+86400000)
  assert.deepEqual(recap,{elapsed:86400,minutes:240,income:240*amount,repaired:false})
  assert.equal(g.w.brass,240*amount)
  assert.equal(g.w.tick,1)
  const next=new Logbook(module,data)
  const same=next.open(g)
  assert.equal(same.income,0)
  assert.equal(g.w.brass,240*amount)
  assert.ok(next.save(g))
  data.setItem(slot,'[truncated')
  const fix=new Logbook(module,data)
  assert.ok(fix.open(g).repaired)
  assert.equal(decode(module,data.getItem(slot)).g.w.brass,240*amount)
  assert.ok(decode(module,data.getItem(slot+':previous')).g.valid())
  assert.ok(fix.save(g))
})
test('no negative income from future timestamps or time under a minute',()=>{
  for(const sec of [-12345,0,59,60,119,120,200000]){
    const d=new Storage(),g=make()
    d.setItem(slot,encode(g,time))
    const book=new Logbook(module,d)
    const recap=book.open(g,time+sec*1000)
    assert.equal(recap.income,Math.min(240,Math.max(0,Math.floor(sec/60)))*g.stat(11))
  }
})
test('broken storage, both copies corrupt, and conflicting tabs are safe',()=>{
  const first=make(21),other=make(22)
  const unavailable=new Logbook(module,null)
  assert.equal(unavailable.open(first),null)
  assert.ok(!unavailable.save(first))
  assert.ok(unavailable.error)
  const data=new Storage([[slot,'-bad-'],[slot+':previous','-bad2-']])
  const a=new Logbook(module,data)
  assert.equal(a.open(first),null)
  assert.equal(a.frozen,true)
  first.step()
  assert.ok(!a.save(first))
  assert.equal(data.get(slot),'-bad-')
  assert.ok(a.save(first,true))
  const b=new Logbook(module,data)
  b.open(other)
  assert.equal(other.w.seed,21)
  first.step();a.save(first)
  assert.ok(!b.save(other))
  assert.ok(b.frozen&&b.error.includes('tab'))
  assert.equal(decode(module,data.get(slot)).g.w.tick,2)
})
test('checkpoint, replace, restore and local preferences',()=>{
  const data=new Storage(),book=new Logbook(module,data),g=make(234)
  const {g:arriving}=play({max:12,seed:55})
  assert.ok(book.checkpoint(g))
  assert.ok(book.replace(g,arriving))
  assert.deepEqual(arriving.snapshot(),g.snapshot())
  const prev=book.alternate()
  assert.equal(prev.g.w.seed,234)
  assert.ok(book.replace(g,prev.g))
  assert.equal(g.w.leg,1)
  assert.equal(book.alternate().g.w.leg,12)
  assert.ok(settings(null,true).reduced)
  const prefs={...defaults,music:77,speed:2,flashes:true,captions:false}
  assert.ok(writeSettings(data,prefs))
  assert.deepEqual(settings(data),prefs)
  writeSettings(data,{music:-1,speech:'loud',speed:3,captions:1})
  assert.deepEqual(settings(data),defaults)
})
test('round trips through live emergencies and the ending',()=>{
  const states=new Map(),other=make()
  const take=(g,id)=>{
    if(states.has(id))return
    states.set(id,true)
    assert.ok(g.valid(),id)
    assert.ok(other.restore(g.snapshot()),'restore '+id)
    assert.deepEqual(g.snapshot(),other.snapshot())
    if(!other.w.phase)for(let i=0;i<30;i++){act(other,'bastion');other.step()}
    assert.ok(other.valid(),id+' continued')
  }
  play({build:'casual',max:30,atStep(g){
    const w=g.w
    if(w.boss&&w.guard)take(g,'giant '+w.boss_type)
    if(w.jam)take(g,'jammed')
    if(w.warning)take(g,'warning')
    if(w.escort&&w.signals.some(s=>s.kind===3))take(g,'escort')
    if(w.leg>24&&w.work)take(g,'charter')
  },atWell:g=>take(g,'well '+g.w.leg)})
  assert.equal(states.size,37)
})
