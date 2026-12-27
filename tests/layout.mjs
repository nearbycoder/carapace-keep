// Check HUD collisions, clipped controls, horizontal overflow, and the
// dialog stack using the actual release bundle at the Pages subpath.
import assert from 'node:assert/strict'
import { play } from '../tools/captain.mjs'
import { launch, host, prepare, ready, command, tmp } from '../tools/browser.mjs'
const sizes=[[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[640,360],[720,405],[844,390],[926,428],[768,1024],[810,1080],[1024,768],[800,600],[1138,641],[1280,720],[1440,900],[1920,1080]]
const server=await host()
const browser=await launch(process.argv[2]||'chromium')
const issues=[]
let views=0
function inspect(){
  const panel=document.querySelector('.pane'),root=panel||document.querySelector('#hud')
  const buttons=[...root.querySelectorAll('button,input,a')].filter(el=>el.getClientRects().length)
  const problems=[]
  const name=b=>b.dataset.do||b.id||'input'
  const preview=document.querySelector('#portrait')
  if(preview){
    const r=preview.getBoundingClientRect()
    if(Math.abs(r.width-r.height)>1)problems.push('distorted preview')
  }
  if(root.scrollWidth-root.clientWidth>3)problems.push('horizontal scroll '+root.scrollWidth+' / '+root.clientWidth)
  for(const [i,el] of buttons.entries()){
    const r=el.getBoundingClientRect()
    if(r.left<0||r.right>innerWidth+1||(!panel&&(r.top<0||r.bottom>innerHeight+1)))problems.push('clipped '+name(el))
    if(!panel){
      for(const other of buttons.slice(i+1)){
        const s=other.getBoundingClientRect()
        const width=Math.min(r.right,s.right)-Math.max(r.left,s.left)
        const height=Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)
        if(width>4&&height>4)problems.push('overlap '+name(el)+' '+name(other))
      }
    }
  }
  return problems
}
async function check(p,label){
  await p.evaluate(()=>document.fonts.ready.then(()=>true))
  const result=await p.evaluate(inspect)
  views++
  const {width,height}=p.viewportSize()
  if(result.length)issues.push([width,height,label,...result])
  if(process.env.SHOTS&&[320,390,844,1280].includes(width)){
    await p.evaluate(()=>Promise.all(document.getAnimations().filter(a=>Number.isFinite(a.effect.getTiming().iterations)).map(a=>a.finished.catch(()=>{}))))
    await p.screenshot({path:tmp+'/'+width+'-'+label+'.png'})
  }
}
try{
  const {g}=play({build:'swarm',max:18})
  for(const fresh of [true,false]){
    const p=await browser.newPage({viewport:{width:1280,height:720},hasTouch:true})
    const errors=await prepare(p,{virtual:true,prefs:{mute:true,captions:false},game:fresh?null:g})
    await ready(p,server.url+'play/')
    await p.evaluate(()=>window.frame(0))
    if(!fresh)await command(p,'resume')
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height})
      await p.evaluate(()=>{window.dispatchEvent(new Event('resize'));window.frame(0)})
      if(fresh){
        await check(p,'first')
        continue
      }
      await check(p,'well')
      await command(p,'forge');await check(p,'picks')
      for(const tab of [1,2,3]){
        await command(p,'tab:'+tab)
        if(tab===1)await command(p,'branch:5','node:59')
        if(tab===2)await command(p,'weapon:2')
        await check(p,'forge-'+tab)
      }
      await command(p,'back','pause');await check(p,'pause')
      for(const m of ['lookout','chart','guide','settings','saves','credits','restart']){
        await command(p,m);await check(p,m);await command(p,'back')
      }
      await command(p,'resume')
    }
    if(!fresh){
      await command(p,'road:1')
      await p.evaluate(()=>{window.frame();window.advance(10)})
      for(const [width,height] of sizes){
        await p.setViewportSize({width,height})
        await p.evaluate(()=>{window.dispatchEvent(new Event('resize'));window.frame(0)})
        await check(p,'march')
      }
    }
    assert.deepEqual(errors,[])
    await p.close()
  }
  const later=play({build:'pinion',max:27,validate:true,atWell(g){
    if(g.w.phase===3)g.choose(0)
    if(g.w.leg>=24&&g.w.leg<27)assert.ok(g.action(7,g.w.leg-23))
  },atStep(g){
    if(g.w.chase&&g.w.tick%5===0)g.action(1,g.w.beacon)
  }}).g
  assert.equal(later.stat(29),3)
  const p=await browser.newPage({viewport:{width:1280,height:720},hasTouch:true})
  const errors=await prepare(p,{virtual:true,prefs:{mute:true},game:later})
  await ready(p,server.url+'play/')
  await command(p,'resume')
  for(const [width,height] of sizes){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>{window.dispatchEvent(new Event('resize'));window.frame(0)})
    await check(p,'caravan')
    await command(p,'watch','vigil:3','dye:3')
    await check(p,'watch')
    await command(p,'back')
  }
  await command(p,'road:1')
  await p.evaluate(()=>{window.frame();window.advance(65)})
  for(const [width,height] of sizes){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>{window.dispatchEvent(new Event('resize'));window.frame(0)})
    await check(p,'night')
  }
  assert.deepEqual(errors,[])
  await p.close()
}finally{await browser.close();server.close()}
console.log(views+' layouts checked, '+issues.length+' issues')
for(const issue of issues)console.log(issue.join(' '))
assert.equal(issues.length,0)
