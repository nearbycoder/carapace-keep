import { once } from 'node:events'
import { writeFileSync, readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { host, launch, prepare, ready, click, command, tmp } from '../tools/browser.mjs'
import { play, module } from '../tools/captain.mjs'
import { encode,decode } from '../src/save.js'

const id='carapace-keep:v1'
const hostPage=await host()
const load=p=>p.evaluate(k=>localStorage.getItem(k),id)
const state=async p=>decode(module,await load(p)).g.w
const bench=play({build:'pinion',max:16}).g

async function persistence(b,name){
  const page=await b.newPage({viewport:{width:1280,height:720},acceptDownloads:true})
  page.setDefaultTimeout(6000)
  const errors=await prepare(page,{game:bench,at:Date.now()-8*3600_000,prefs:{mute:true}})
  const playUrl=hostPage.url+'play/'
  await ready(page,playUrl)
  assert.match(await page.locator('.recap').textContent(),/240 min counted/)
  const saved=await state(page)
  assert.equal(saved.brass,bench.w.brass+bench.stat(11)*240)
  await click(page,'resume')
  await click(page,'road:1')
  await page.waitForFunction(()=>document.querySelector('#wave').textContent==='Wave 1 / 3')
  await page.keyboard.press('Escape')
  await click(page,'saves')
  const [out]=await Promise.all([page.waitForEvent('download'),click(page,'export')])
  const file=tmp+'/'+name+'-crossing.json'
  await out.saveAs(file)
  const raw=readFileSync(file,'utf8')
  const snapshot=decode(module,raw).g
  assert.equal(snapshot.w.leg,17)
  await click(page,'restart')
  await page.locator('#seed').fill('1337')
  await click(page,'new')
  await page.keyboard.press('Escape')
  assert.equal((await state(page)).seed,1337)
  await click(page,'saves')
  await page.setInputFiles('#load-save',{name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"broken":2}')})
  await page.waitForFunction(()=>/supported/.test(document.querySelector('#message').innerText))
  assert.equal((await state(page)).leg,1)
  await page.setInputFiles('#load-save',file)
  await click(page,'replace')
  await page.keyboard.press('Escape')
  assert.equal((await state(page)).leg,17)
  await click(page,'saves')
  await click(page,'restore')
  await click(page,'replace')
  await page.keyboard.press('Escape')
  assert.equal((await state(page)).leg,1)
  await page.reload()
  await page.waitForSelector('.resume')
  await click(page,'resume')
  await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
  const hidden=await state(page)
  await page.evaluate(()=>window.dispatchEvent(new Event('pageshow')))
  assert.ok(await page.locator('.pause').count())
  assert.equal((await state(page)).tick,hidden.tick)
  assert.deepEqual(errors,[])
  await page.close()
  console.log(name,'offline recap, download, seed, corrupt import, replace, restore, reload and page lifecycle OK')
}

async function graphicsRecovery(b){
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
  const errors=await prepare(p,{virtual:true,prefs:{mute:true}})
  await ready(p,hostPage.url+'play/')
  await p.locator('#begin').tap()
  await p.evaluate(()=>{
    advance(35)
    const canvas=document.getElementById('scene')
    const gl=canvas.getContext('webgl2')
    const control=gl.getExtension('WEBGL_lose_context')
    if(!control)throw Error('Context loss test requires WEBGL_lose_context')
    canvas.addEventListener('webglcontextrestored',()=>window.recovered=true,{once:true})
    window.recoverGraphics=()=>control.restoreContext()
    control.loseContext()
  })
  await p.waitForSelector('.dialog.pause')
  const at=(await state(p)).tick
  assert.ok(at>0)
  await p.evaluate(()=>{advance(30);recoverGraphics()})
  await p.waitForFunction(()=>window.recovered,null,{polling:50})
  assert.equal((await state(p)).tick,at)
  await p.locator('[data-do=resume]').tap()
  const pixel=await p.evaluate(()=>{
    advance(10)
    const gl=document.getElementById('scene').getContext('webgl2')
    if(gl.isContextLost())throw Error('Display is still lost')
    const px=new Uint8Array(4)
    gl.readPixels(gl.drawingBufferWidth>>1,gl.drawingBufferHeight>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
    return [...px]
  })
  assert.ok(pixel.slice(0,3).some(c=>c>10)&&pixel[3]===255)
  await p.locator('#hud-pause').tap()
  assert.ok((await state(p)).tick>at)
  assert.deepEqual(errors,[])
  await p.close()
  console.log('WebGL context loss paused and saved, restored display and resumed combat OK')
}

async function controller(b){
  const p=await b.newPage()
  const errors=await prepare(p,{virtual:true,pad:true,prefs:{mute:true}})
  await ready(p,hostPage.url+'play/')
  await p.evaluate(()=>{
    frame()
    controller.buttons[0].pressed=true
    frame(20)
    controller.buttons[0].pressed=false
    controller.axes=[1,0,0,0]
    advance(12)
    controller.axes=[0,0,0,0]
    controller.connected=false
    frame(20)
  })
  assert.ok(await p.locator('.pause').count())
  assert.match(await p.locator('#controller').innerText(),/disconnected/)
  const halted=await state(p)
  assert.equal(halted.bearing,90)
  await p.evaluate(()=>{advance(5,100);controller.connected=true;frame(400);controller.buttons[13].pressed=true;frame(33)})
  assert.ok(await p.locator('#app.pad').count())
  await p.evaluate(()=>{controller.buttons[13].pressed=false;controller.buttons[1].pressed=true;frame(33)})
  assert.equal(await p.locator('.dialog').count(),0)
  await p.keyboard.press('f')
  assert.ok(await p.locator('.forge').count())
  assert.deepEqual(errors,[])
  await p.close()
  console.log('Controller aim, disconnect pause, reconnect, D-pad and keyboard takeover OK')
}

async function touch(b){
  const p=await b.newPage({viewport:{width:360,height:640},hasTouch:true,isMobile:true})
  const errors=await prepare(p,{virtual:true,prefs:{mute:true}})
  await ready(p,hostPage.url+'play/')
  await p.touchscreen.tap(328,319)
  await p.evaluate(()=>{frame();advance(15)})
  await p.locator('#hud-pause').tap()
  assert.ok(Math.abs((await state(p)).bearing-90)<=2)
  await p.locator('[data-do="settings"]').tap()
  const session=await p.context().newCDPSession(p)
  const touch=(type,y)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:178,y}]:[]})
  const before=await p.locator('.pane').evaluate(el=>el.scrollTop)
  await touch('touchStart',489)
  for(let y=460;y>190;y-=20)await touch('touchMove',y)
  await touch('touchEnd')
  const after=await p.locator('.pane').evaluate(el=>el.scrollTop)
  assert.ok(after>before,'settings can be swiped')
  await p.locator('[data-do="toggle:lite"]').tap()
  await p.locator('.pane footer button').tap()
  await p.locator('[data-do="resume"]').tap()
  await p.locator('[data-do="spin:-1"]').tap()
  await p.evaluate(()=>advance(6))
  await p.locator('#hud-pause').tap()
  assert.ok((await state(p)).bearing<88)
  assert.deepEqual(errors,[])
  await p.close()
  console.log('Touch targeting, scroll, reduced graphics and turn tap OK')
}

// Mirror the mix bus as a browser MediaStream for human review. The
// production site has no recording code or permission prompt.
async function audio(b){
  const p=await b.newPage({viewport:{width:1280,height:720}})
  p.setDefaultTimeout(12000)
  const errors=await prepare(p)
  await p.addInitScript(()=>{
    const orig=AudioNode.prototype.connect
    AudioNode.prototype.connect=function(node,...args){
      if(node===this.context.destination&&!window.__audio){
        const ctx=this.context
        const monitor=ctx.createMediaStreamDestination()
        orig.call(this,monitor)
        const recorder=new MediaRecorder(monitor.stream,{mimeType:'audio/webm;codecs=opus'})
        const chunks=[]
        recorder.ondataavailable=e=>chunks.push(e.data)
        window.__audio={ctx,recorder,chunks,out:this}
        recorder.start()
      }
      return orig.call(this,node,...args)
    }
  })
  await ready(p,hostPage.url+'play/')
  assert.equal(await p.evaluate(()=>!!window.__audio),false)
  await p.locator('#begin').click()
  await p.waitForFunction(()=>window.__audio?.ctx.state==='running')
  await p.waitForFunction(()=>document.getElementById('voice').innerText.includes('Pip.'))
  await p.locator('#skill2').click()
  await p.waitForFunction(()=>window.__audio.ctx.currentTime>=4.95)
  await p.keyboard.press('Space')
  await p.waitForFunction(()=>document.querySelector('#skill3').classList.contains('cooling'))
  await p.mouse.click(1050,264)
  await p.waitForFunction(()=>window.__audio.ctx.currentTime>=9.5)
  await p.keyboard.press('m')
  await p.waitForFunction(()=>window.__audio.ctx.currentTime>=10.3)
  await p.keyboard.press('m')
  await p.keyboard.press('Escape')
  await click(p,'settings')
  await p.locator('input[data-volume=effects]').focus()
  await p.keyboard.press('ArrowLeft')
  await click(p,'toggle:captions')
  const opts=await p.evaluate(k=>JSON.parse(localStorage.getItem(k+':settings')),id)
  assert.equal(opts.effects,73)
  assert.ok(!opts.captions&&!opts.mute)
  await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
  await p.waitForFunction(()=>window.__audio.ctx.state==='suspended')
  const track=await p.evaluate(()=>new Promise(resolve=>{
    const {recorder,chunks}=window.__audio
    recorder.onstop=async()=>{
      const a=new Uint8Array(await new Blob(chunks).arrayBuffer())
      let str=''
      for(let n=0;n<a.length;n+=8192)str+=String.fromCharCode(...a.subarray(n,n+8192))
      resolve(btoa(str))
    }
    recorder.stop()
  }))
  assert.ok(track.length>40000)
  writeFileSync(tmp+'/browser.webm',Buffer.from(track,'base64'))
  assert.deepEqual(errors,[])
  await p.close()
  console.log('Gesture unlock, caption, mix recording, gain, mute and suspension OK')
}

try{
  const modes=process.argv.slice(2)
  for(const name of ['chromium','webkit','firefox']){
    if(modes.length&&!modes.includes(name))continue
    const b=await launch(name)
    try{
      await persistence(b,name)
      if(name==='chromium'){
        await graphicsRecovery(b)
        await controller(b)
        await touch(b)
        await audio(b)
      }
    }finally{await b.close()}
  }
}finally{hostPage.close()}
