// Endurance and pacing checks through the real WASM interface. Captains
// issue the same commands as players and spend only earned brass.
import assert from 'node:assert/strict'
import { play,builds,make } from '../tools/captain.mjs'
import { mkdirSync,writeFileSync } from 'node:fs'

const report={campaign:[],caravan:[],restores:0,refunds:0}
const mirror=make()
let time=performance.now()
for(const mode of [0,1,2])for(const build of Object.keys(builds)){
  for(const seed of [428,31415,337047,5117]){
    let firstPayoff=null,grafts=0,all=0,worst=100
    const {result,g,log}=play({build,mode,seed,max:36,validate:true,
      atStep(g){
        if(!firstPayoff&&g.w.brass)firstPayoff=g.w.total/30
        if(g.w.leg<=24)worst=Math.min(worst,Math.round(100*g.w.hp/g.stat(0)))
      },
      atWell(g){
        const w=g.w
        if(w.leg===24)grafts=w.tech.slice(0,90).reduce((a,b)=>a+b,0)
        if(!all&&w.tech.slice(0,90).every(n=>n))all=w.leg
      }
    })
    assert.equal(result.last,36)
    assert.equal(g.w.phase,1)
    assert.ok(firstPayoff<=1)
    assert.ok(result.first>=12&&result.first<=40)
    assert.ok(result.auto<100&&result.auto>result.first)
    assert.ok(result.campaign>1200&&result.campaign<3500)
    assert.ok(all&&all<=36)
    assert.ok(log[23].saved>=6)
    const {first,auto,campaign,retries}=result
    report.campaign.push({mode,build,seed,firstPayoff,first,auto,campaign,retries,grafts,all,worst,saved:log[23].saved})
  }
  for(const watch of [0,3]){
    const seed=904+mode
    let latest=0,maxEncounter=0,worst=100,clear=0
    const {g,result}=play({build,mode,seed,max:94,watch,validate:true,
      atStep(g){
        const w=g.w
        if(w.leg<=24)return
        if(w.leg>=50)worst=Math.min(worst,Math.round(100*w.hp/g.stat(0)))
        if(w.tick%67===13){
          assert.ok(mirror.restore(g.snapshot()),build+' at '+w.leg+' / '+w.tick)
          report.restores++
        }
      },
      atWell(g){
        const w=g.w
        if(w.leg>24){
          maxEncounter=Math.max(maxEncounter,w.tick/30)
          latest=w.leg
        }
        if(!clear&&g.stat(29)===3)clear=w.leg
        assert.ok(mirror.restore(g.snapshot()))
        if(w.phase===3)mirror.choose(0)
        const wallet=w.brass+w.spent
        assert.equal(mirror.refund(),w.spent)
        assert.equal(mirror.w.brass,wallet)
        if(w.molts)for(const body of [1,2,3])assert.ok(mirror.aspect(body)&&mirror.valid())
        report.refunds++
      }
    })
    assert.equal(latest,94)
    assert.equal(g.w.phase,1)
    assert.equal(g.stat(29),watch)
    assert.ok(maxEncounter<225)
    const pennants=[...g.w.medals].reduce((n,k)=>n+k,0)
    assert.ok(pennants>0)
    report.caravan.push({mode,build,seed,watch,clear,latest,pennants,won:[...g.w.watches],retries:result.retries,maxEncounter,worst})
  }
}
const span=(rows,key)=>[Math.min(...rows.map(r=>r[key])),Math.max(...rows.map(r=>r[key]))].map(n=>+n.toFixed(2)).join('–')
console.table([0,1,2].map(mode=>{
  let rows=report.campaign.filter(r=>r.mode===mode)
  return {mode:['Standard','Gentle','Peril'][mode],samples:rows.length,...Object.fromEntries(['firstPayoff','first','auto','campaign','retries','grafts','all','saved'].map(k=>[k,span(rows,k)]))}
}))
console.log('Caravans',report.caravan.length,'max crossing seconds',span(report.caravan,'maxEncounter'),'restores',report.restores,'refunds',report.refunds,'elapsed',Math.round((performance.now()-time)/1000),'s')
mkdirSync('.work/qa',{recursive:true})
writeFileSync('.work/qa/soak.json',JSON.stringify(report,null,2)+'\n')
