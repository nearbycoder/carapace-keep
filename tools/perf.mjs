// Native RAF cadence in unmodified game scenes. The display, compositor,
// graphics drivers and other activity on the host all affect these numbers.
import assert from 'node:assert/strict'
import { launch,prepare,host,ready } from './browser.mjs'
import { crossing } from './takes.mjs'
const server=await host()
const args=process.argv.slice(2)
const profiles=[
  ['first',1280,800,1,false,null],
  ['giant',1440,900,1.5,false,crossing({level:18,tick:1744,build:'bastion'})],
  ['bridge',390,844,3,true,crossing({level:24,tick:1048,build:'swarm'})],
  ['watch',810,1080,2,false,crossing({level:27,tick:92,watch:3,seed:929})]
]
function cadence(){
  const ms=[],start=performance.now()
  return new Promise(resolve=>{
    let last=0
    function sample(t){
      if(last&&t>last)ms.push(t-last)
      last=t
      if(ms.length<150&&t-start<10000)return requestAnimationFrame(sample)
      ms.sort((a,b)=>a-b)
      const fps=ms.length*1000/ms.reduce((a,b)=>a+b,0)
      resolve({frames:ms.length,fps:Math.round(fps*10)/10,p95:Math.round(ms[Math.floor(ms.length*.95)]*10)/10})
    }
    requestAnimationFrame(sample)
  })
}
const report=[]
try{
  for(const engine of args.length?args:['chromium','webkit','firefox']){
    const b=await launch(engine)
    try{
      for(const [name,width,height,deviceScaleFactor,lite,game] of profiles){
        const p=await b.newPage({viewport:{width,height},hasTouch:width<900,deviceScaleFactor})
        const errors=await prepare(p,{game,prefs:{mute:true,lite,captions:false}})
        await ready(p,server.url+'play/')
        await p.locator(game?'[data-do="resume"]':'#begin').click()
        await p.waitForTimeout(400)
        const rate=await p.evaluate(cadence)
        assert.ok(rate.frames>0&&rate.fps>0)
        assert.deepEqual(errors,[])
        report.push({engine,name,width,height,lite,...rate})
        await p.close()
      }
    }finally{await b.close()}
  }
}finally{server.close()}
console.table(report)
