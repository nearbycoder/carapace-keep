// Check the browser's accessible names as well as axe's label-in-name rule.
// All states use the production pages, normal commands and earned saves.
import assert from 'node:assert/strict'
import { command,host,launch,prepare,ready } from '../tools/browser.mjs'
import { make,play } from '../tools/captain.mjs'

const server=await host()
const failures=[]
let scans=0
const source='node_modules/axe-core/axe.min.js'
async function scan(page,state){
  const issues=await page.evaluate(async()=>{
    await document.fonts.ready
    const audit=await window.axe.run(document,{
      rules:{'label-content-name-mismatch':{enabled:true}},resultTypes:['violations']
    })
    return audit.violations.map(v=>({
      rule:v.id,impact:v.impact,
      controls:v.nodes.map(n=>[n.target.join(' '),n.failureSummary])
    }))
  })
  scans++
  if(issues.length)failures.push([page.viewportSize().width,state,issues])
}

async function name(page,id,pattern){
  const tree=await page.locator('#'+id).ariaSnapshot()
  assert.match(tree,pattern,id+' · '+tree)
}

async function site(b,options){
  const p=await b.newPage(options)
  try{
    const errors=await prepare(p)
    await p.goto(server.url)
    await p.addScriptTag({path:source})
    await name(p,'tunes',/button "Music off"/i)
    await scan(p,'home')
    await p.click('#tunes')
    await name(p,'tunes',/button "Music on"/i)
    await scan(p,'music')
    await p.click('.commands .watch')
    await p.waitForFunction(()=>movie.readyState>=2)
    await name(p,'cc',/button "CC · English captions"/)
    await scan(p,'trailer')
    await p.click('#cc')
    await scan(p,'captions')
    await p.click('#cinema .close')
    await p.click('#tunes')
    await p.click('#enlarge')
    await scan(p,'gallery')
    await p.click('#viewer .close')
    await p.click('[data-build="2"]')
    await scan(p,'living swarm')
    assert.deepEqual(errors,[])
  }finally{await p.close()}
}

async function scenes(b,options,game,steps){
  const p=await b.newPage(options)
  try{
    const errors=await prepare(p,{game,virtual:true,prefs:{mute:true,lite:true}})
    await ready(p,server.url+'play/')
    await p.addScriptTag({path:source})
    for(const commands of steps){
      if(commands)await command(p,...commands.split(' '))
      await p.evaluate(()=>window.frame(34))
      if(await p.locator('#veil').isHidden()){
        const wave=await p.locator('#wave').textContent()
        const pace=await p.locator('#pace').textContent()
        const brass=await p.locator('#brass').evaluate(el=>el.firstChild.textContent)
        const stage=await p.locator('#stage').ariaSnapshot()
        assert.ok(stage.includes(wave+' View the route map'),stage)
        const rate=await p.locator('#rate').ariaSnapshot()
        assert.ok(rate.includes(pace+' Change game speed'),rate)
        const wallet=await p.locator('#wallet').ariaSnapshot()
        assert.ok(wallet.includes(brass)&&wallet.includes('Open the forge'),wallet)
      }
      await scan(p,(game?.w.leg||1)+' '+(commands||'open'))
    }
    assert.deepEqual(errors,[])
  }finally{await p.close()}
}

const well=play({build:'swarm',max:18}).g
assert.ok(well.w.brass>=1000)
const escort=make(),ending=make()
play({build:'bastion',max:24,
  atStep(g){
    if(g.w.leg===24&&g.w.saved===1&&!escort.w.escort)assert.ok(escort.restore(g.snapshot()))
  },
  atWell(g){if(g.w.phase===3)assert.ok(ending.restore(g.snapshot()))}
})
assert.ok(escort.w.escort&&ending.w.phase===3)
const engines=process.argv.slice(2)

try{
  for(const engine of engines.length?engines:['chromium']){
    const b=await launch(engine)
    try{
      for(const [width,height] of [[1280,800],[390,844],[320,568]]){
        const options={viewport:{width,height},hasTouch:width<640,reducedMotion:'reduce'}
        const start=scans
        await site(b,options)
        await scenes(b,options,null,[
          '','start speed','speed','speed','speed use:2 use:3',
          'forge','tab:1','tab:2','tab:3','back pause','lookout',
          'lens:crew','lens:crew','back settings','back saves','back guide',
          'back credits','back chart','back restart'
        ])
        await scenes(b,options,well,[
          '','resume','forge','tab:1 branch:7 node:97','tab:2',
          'tab:3','refund','back back road:1','helm speed'
        ])
        await scenes(b,options,escort,['resume'])
        await scenes(b,options,ending,[
          'resume','beyond','continue','watch','vigil:1 dye:2','back road:1'
        ])
        console.log(engine,width+'×'+height,scans-start,'accessibility scans')
      }
    }finally{await b.close()}
  }
}finally{server.close()}
assert.deepEqual(failures,[])
console.log(scans,'scans, no reported violations')
