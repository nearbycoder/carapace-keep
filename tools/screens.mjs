// High resolution gallery frames. Whole browser viewport, no cropping,
// composites or retouching. The same replay checkpoints drive the trailer.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { play } from './captain.mjs'
import { crossing } from './takes.mjs'
import { launch,host,prepare,ready,command } from './browser.mjs'
const list=[
  {name:'sunspoke',level:1,tick:0,steps:17},
  {name:'gatekeeper',level:6,tick:1523,steps:18},
  {name:'forge',level:18,tick:1240,buttons:['forge','tab:1','branch:5','node:51']},
  {name:'regent',level:12,seed:661,build:'pinion',tick:1640,dir:'d',steps:12},
  {name:'outposts',level:12,well:true},
  {name:'mother',level:18,tick:1655,steps:20},
  {name:'fire',level:23,build:'pinion',tick:1317,dir:'d',steps:15},
  {name:'bridge',level:24,tick:1048,steps:11,rescue:true},
  {name:'watch',level:27,tick:92,steps:4,seed:929,watch:3},
  {name:'lookout',level:16,tick:435,look:'lower',steps:32},
  {name:'nima',level:1,tick:3,look:'crew drift',steps:22},
  {name:'oren',level:16,tick:1226,look:'crew crew',steps:24},
  {name:'poster',level:8,tick:431,look:'left lower',steps:57},
]
const h=await host(),b=await launch()
mkdirSync('media/screens',{recursive:true})
mkdirSync('.work/frames',{recursive:true})
try{
  for(const s of list){
    if(process.argv.length>2&&!process.argv.includes(s.name))continue
    let game=s.well?play({max:s.level,build:'swarm'}).g:crossing(s)
    const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5})
    const errors=await prepare(p,{game,virtual:true,prefs:{speech:0,music:0,effects:0,captions:false},fruit:!!s.look})
    await ready(p,h.url+'play/')
    if(s.look)await command(p,'lookout',...s.look.split(' ').map(n=>'lens:'+n),'lens:hide')
    else await command(p,'resume',...s.buttons||[])
    await p.evaluate(()=>frame())
    if(s.dir)await p.keyboard.down(s.dir)
    if(s.rescue)await p.keyboard.press('r')
    await p.evaluate(n=>advance(n),s.steps||0)
    await p.evaluate(()=>document.fonts.ready.then(()=>true))
    await p.waitForFunction(()=>[...document.images].every(i=>i.complete),null,{polling:50})
    const path='.work/frames/'+s.name+'.png'
    // CSS transitions settle while the 30 Hz simulation clock stays parked.
    await p.screenshot({path,animations:'disabled'})
    const output=s.name==='poster'?'media/poster.webp':'media/screens/'+s.name+'.webp'
    execFileSync('cwebp',['-m','4','-q','91','-quiet',path,'-o',output])
    await p.close()
    assert.deepEqual(errors,[])
    console.log(output)
  }
}finally{await b.close();h.close()}
