// Use the file from npm run test:road so layouts include a real seven- or
// eight-digit balance, all 270 ranks, four-digit labels and a crowded shell.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { host,launch,prepare,ready,command,tmp } from '../tools/browser.mjs'
import { module } from '../tools/captain.mjs'
import { decode } from '../src/save.js'

const {g}=decode(module,readFileSync('.work/qa/far-well.json','utf8'))
assert.equal(g.w.leg,9998)
assert.ok(g.w.brass>9_000_000)
const server=await host()
const sizes=[[320,568],[360,640],[390,844],[568,320],[640,360],[844,390],[740,525],[800,600],[1024,768],[1366,768]]
const issues=[]
function find(){
  const a=document.querySelector('.pane')||document.getElementById('hud')
  const list=a.id==='hud'?'#vitals, #stage, #wallet, #hud-mute, #hud-pause, #orders, #actionbar':'button,input,.dialog-title'
  const problems=[]
  const key=e=>e.id||e.dataset.do||e.className
  const boxes=[...a.querySelectorAll(list)].filter(el=>el.getClientRects().length)
  if(a.scrollWidth>a.clientWidth+3)problems.push('horizontal scroll '+a.scrollWidth+' / '+a.clientWidth)
  for(const [i,e] of boxes.entries()){
    const r=e.getBoundingClientRect()
    if(r.left<-1||r.right>innerWidth+1)problems.push('clipped '+key(e))
    if(a.id==='hud')for(const t of boxes.slice(i+1)){
      const s=t.getBoundingClientRect()
      if(Math.min(r.right,s.right)-Math.max(r.left,s.left)>2&&Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>2)problems.push('overlap '+key(e)+' '+key(t))
    }
  }
  return problems
}
try{
  const b=await launch(process.argv[2]||'chromium')
  try{
    const p=await b.newPage({hasTouch:true, reducedMotion:'reduce'})
    const errors=await prepare(p,{virtual:true,game:g,prefs:{mute:true,captions:false}})
    await ready(p,server.url+'play/')
    for(const [label,cmds] of [
      ['well',['resume']],['body',['forge','tab:3']],['forge',['tab:1','branch:8','node:98']],
      ['map',['back','chart']],['march',['back','road:1']]
    ]){
      await command(p,...cmds)
      for(const [width,height] of sizes){
        await p.setViewportSize({width,height})
        await p.evaluate(()=>{dispatchEvent(new Event('resize'));window.frame(0)})
        await p.evaluate(()=>document.fonts.ready.then(()=>true))
        const found=await p.evaluate(find)
        if(found.length)issues.push([label,width,height,...found])
        if(process.env.SHOTS)await p.screenshot({path:tmp+'/far-'+width+'-'+label+'.png',animations:'disabled'})
      }
    }
    assert.deepEqual(errors,[])
    await p.close()
  }finally{await b.close()}
}finally{server.close()}
console.log(sizes.length*5,'long-route layouts,',issues.length,'issues')
for(const row of issues)console.log(...row)
assert.equal(issues.length,0)
