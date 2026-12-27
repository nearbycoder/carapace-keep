import assert from 'node:assert/strict'
import { host, launch, prepare, tmp } from '../tools/browser.mjs'
const sizes=[[320,568],[360,640],[375,667],[390,844],[430,932],[568,320],[640,360],[720,405],[844,390],[926,428],[600,800],[768,1024],[810,1080],[1024,768],[800,600],[1138,641],[1280,720],[1366,768],[1440,900],[1920,1080],[2560,1440]]
const browser=await launch(process.argv[2]||'chromium')
const h=await host()
let count=0
const issues=[]
function inspect(section){
  const issues=[]
  const add=msg=>issues.push([innerWidth,innerHeight,section,msg])
  const root=document.documentElement
  if(root.scrollWidth>innerWidth+2)add('body '+root.scrollWidth)
  const modal=document.querySelector('dialog[open]')
  if(modal){
    if(modal.scrollHeight>modal.clientHeight+2||modal.scrollWidth>modal.clientWidth+2)add('dialog scroll '+(modal.scrollHeight-modal.clientHeight)+'×'+(modal.scrollWidth-modal.clientWidth))
    const area=modal.querySelector('video,img').getBoundingClientRect()
    if(area.width<Math.min(255,innerWidth*.75))add('tiny movie or gallery')
  }
  const targets=[...(modal||document).querySelectorAll('a:not(.skip),button:not(.thumbnails *),summary')].filter(b=>b.getClientRects().length)
  const key=b=>b.id||b.getAttribute('aria-label')||b.textContent.trim()
  for(const [i,b] of targets.entries()){
    const r=b.getBoundingClientRect()
    if(r.left<-1||r.right>innerWidth+1)add('clipped '+key(b))
    if(r.height<43.5||r.width<43.5)add('small '+key(b)+' '+r.width+'×'+r.height)
    if(section==='home'&&b.id==='play'&&r.bottom>innerHeight+2)add('play below fold '+r.bottom)
    for(const other of targets.slice(i+1)){
      const q=other.getBoundingClientRect()
      if(Math.min(q.right,r.right)-Math.max(q.left,r.left)>5&&Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top)>5)add('overlap '+key(b)+' and '+key(other))
    }
  }
  return issues
}
try{
  const p=await browser.newPage({reducedMotion:'reduce'})
  const errors=await prepare(p)
  await p.goto(h.url)
  await p.waitForSelector('[data-person] svg')
  for(const [width,height] of sizes){
    await p.setViewportSize({width,height})
    await p.evaluate(()=>{window.scrollTo(0,0);return document.fonts.ready.then(()=>true)})
    const check=async section=>{
      count++
      issues.push(...await p.evaluate(inspect,section))
    }
    await check('home')
    if(process.env.SHOTS){
      await p.screenshot({path:tmp+'/home'+width+'.png'})
      if([320,390,568,810,1280].includes(width)){
        await p.evaluate(()=>Promise.all([...document.querySelectorAll('img[src]')].map(i=>{i.loading='eager';return i.decode()})))
        await p.screenshot({path:tmp+'/page'+width+'.png',fullPage:true})
      }
    }
    await p.evaluate(()=>cinema.showModal())
    await check('film')
    await p.evaluate(()=>{cinema.close();document.getElementById('enlarge').click()})
    await check('viewer')
    await p.evaluate(()=>viewer.close())
  }
  assert.deepEqual(errors,[])
}finally{await browser.close();h.close()}
console.log(count+' launcher layouts, '+issues.length+' issues')
for(const issue of issues)console.log(issue.join(' '))
assert.equal(issues.length,0)
