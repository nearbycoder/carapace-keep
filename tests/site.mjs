import assert from 'node:assert/strict'
import { host, launch, prepare, tmp } from '../tools/browser.mjs'
import { mkdirSync } from 'node:fs'

const server=process.env.SITE?{url:process.env.SITE,close(){}}:await host()
mkdirSync(tmp,{recursive:true})
const base=server.url
const engines=process.argv.slice(2)
const watch='.commands .watch',play='#play'
async function launcherPad(b){
  const p=await b.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
  const errors=await prepare(p,{pad:true,prefs:{mute:true}})
  const press=button=>p.evaluate(async i=>{
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
    controller.buttons[i].pressed=true
    await frame()
    controller.buttons[i].pressed=false
    await frame()
  },button)
  try{
    await p.goto(base)
    await p.waitForSelector('[data-person] svg')
    // Establish pointer modality before taking the controller.
    await p.locator('.tag').click()
    await press(0)
    assert.equal(await p.evaluate(()=>document.activeElement.id),'play')
    assert.equal(await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'solid')
    await press(15)
    assert.ok(await p.locator(watch+':focus').count())
    if(process.env.SHOTS)await p.screenshot({path:tmp+'/launcher-pad.png'})
    await press(0)
    await p.waitForSelector('#cinema[open]')
    await p.waitForFunction(()=>movie.currentTime>0)
    await press(2)
    assert.ok(await p.evaluate(()=>movie.paused))
    await press(1)
    await p.waitForSelector('#cinema',{state:'hidden'})
    await press(14)
    assert.equal(await p.evaluate(()=>document.activeElement.id),'play')
    await p.evaluate(()=>controller.connected=false)
    await p.waitForFunction(()=>!document.body.classList.contains('pad'))
    await p.evaluate(()=>{controller.connected=true;dispatchEvent(new Event('gamepadconnected'))})
    await p.evaluate(()=>controller.buttons[0].pressed=true)
    await p.waitForURL(base+'play/')
    await p.waitForSelector('#app.pad #begin')
    assert.match(await p.locator('#begin').innerText(),/A · /)
    await press(0)
    await p.waitForFunction(()=>!!localStorage.getItem('carapace-keep:v1'))
    assert.deepEqual(errors,[])
    console.log('Pad focus after pointer, trailer, disconnect and game handoff OK')
  }finally{await p.close()}
}
async function checkSite(b,name,mobile){
  const width=mobile?390:1280,height=mobile?844:800
  const p=await b.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce'})
  const errors=await prepare(p,{prefs:{mute:true}})
  const requests=[]
  p.on('request',r=>requests.push(r.url()))
  p.setDefaultTimeout(process.env.SITE?30000:12500)
  await p.addInitScript(()=>{
    const Original=window.Audio
    window.samples=[]
    window.Audio=class extends Original{
      constructor(...args){super(...args);samples.push(this)}
    }
  })
  const click=target=>p.locator(target)[mobile?'tap':'click']()
  try{
    await p.goto(base)
    await p.waitForSelector('[data-person] svg')
    assert.equal(await p.locator(play).textContent(),'Play now')
    assert.equal(await p.evaluate(()=>samples.some(a=>a.src||!a.paused)),false)
    assert(!requests.some(u=>/\.(mp4|mp3)$/.test(u)),'no media preload')
    if(mobile){
      await click('#toggle')
      assert(await p.locator('#menu').isVisible())
      await click('#menu a[href="#guide"]')
      assert(!await p.locator('#menu').isVisible())
      await p.evaluate(()=>scrollTo(0,0))
    }
    await click('#tunes')
    await p.waitForFunction(()=>samples[0]?.currentTime>.06&&!samples[0].paused)
    await click('#fruit')
    await p.waitForFunction(()=>samples[1].currentTime>.05&&samples[1].src.endsWith('/pip.mp3'))
    assert.equal(await p.evaluate(()=>localStorage.getItem('carapace-keep:fruit')),'1')
    for(const [who,words] of [['pip','Six legs'],['growl','trills'],['walking','Still walking']]){
      await click('[data-person="'+who+'"]')
      await p.waitForFunction(text=>document.getElementById('crew-line').textContent.includes(text)&&samples[1].currentTime>.07,words)
    }
    await p.waitForFunction(()=>samples[0].volume<.15)
    await click(watch)
    await p.waitForFunction(()=>movie.currentTime>.3||movie.error)
    const codec=await p.evaluate(()=>[movie.canPlayType('video/mp4; codecs="avc1.640029, mp4a.40.2"'),movie.error?.message])
    assert(!codec[1],'video not playing in '+name+' '+codec.join(' '))
    assert(await p.evaluate(()=>samples.every(a=>a.paused)))
    assert.deepEqual(await p.evaluate(()=>[movie.videoWidth,Math.round(movie.duration)]),[mobile?1280:1920,54])
    const crop=await p.evaluate(()=>[cinema.scrollWidth-cinema.clientWidth,cinema.scrollHeight-cinema.clientHeight])
    assert.deepEqual(crop,[0,0])
    await click('#cc')
    await p.waitForFunction(()=>movie.textTracks[0].mode==='showing'&&movie.textTracks[0].cues?.length===23)
    await p.evaluate(()=>{movie.currentTime=12.93})
    await p.waitForFunction(()=>!movie.seeking&&movie.readyState>=2&&movie.currentTime>=12.92)
    await click('[data-quality="'+(mobile?1080:720)+'"]')
    await p.waitForFunction(px=>movie.videoWidth===px&&movie.currentTime>=12.9&&!movie.paused&&!movie.seeking,mobile?1920:1280)
    assert.equal(await p.evaluate(()=>movie.textTracks[0].mode),'showing')
    if(process.env.SHOTS)await p.screenshot({path:tmp+'/player-'+name+width+'.png'})
    await p.evaluate(()=>{movie.pause();movie.currentTime=31.35})
    await p.waitForFunction(()=>!movie.seeking&&movie.readyState>=2)
    await click('[data-quality="'+(mobile?720:1080)+'"]')
    await p.waitForFunction(px=>movie.videoWidth===px&&movie.currentTime>=31.29&&movie.paused&&!movie.seeking,mobile?1280:1920)
    await p.evaluate(()=>{movie.currentTime=52.5;return movie.play()})
    await p.waitForFunction(()=>movie.ended)
    assert.equal(await p.evaluate(()=>movie.error),null)
    await click('#cinema .close')
    await p.waitForFunction(()=>!samples[0].paused)
    await click('#tunes')
    const total=await p.locator('.thumbnails button').count()
    assert.equal(total,12)
    for(let k=0;k<total;k++){
      await click('.gallery-copy .next')
      assert.equal(await p.locator('.thumbnails [aria-pressed="true"]').count(),1)
      await p.waitForFunction(()=>document.querySelector('#enlarge img').naturalWidth===1920)
    }
    await click('#enlarge')
    assert(await p.locator('#viewer').isVisible())
    await p.keyboard.press('ArrowLeft')
    assert.match(await p.locator('#viewer p').textContent(),/Star Watch/)
    if(mobile)await click('#viewer .close')
    else await p.keyboard.press('Escape')
    await p.waitForSelector('#viewer',{state:'hidden'})
    for(let i=0;i<3;i++){
      await click('[data-build="'+i+'"]')
      assert.equal(await p.locator('#blueprint-content h3').textContent(),['Heavy Bastion','Spin Engine','Living Swarm'][i])
    }
    for(const option of (await p.locator('details summary').all()).slice(1))await option.click()
    assert.equal(await p.locator('details[open]').count(),5)
    assert.deepEqual(requests.filter(url=>!url.startsWith(base)&&!url.startsWith('https://app.bloodhog.com/')&&!url.startsWith('blob:'+new URL(base).origin+'/')),[])
    await click(play)
    await p.waitForURL(base+'play/')
    await p.waitForSelector('#begin')
    await click('#begin')
    await p.waitForFunction(()=>!!localStorage.getItem('carapace-keep:v1'))
    await p.goBack()
    await p.waitForFunction(()=>document.querySelector('#play span')?.textContent==='Resume')
    await click(play)
    await p.waitForSelector('.resume')
    await click('.resume [data-first]')
    await p.waitForSelector('#hud-pause')
    assert.deepEqual(errors,[])
    console.log(name,width+'×'+height,'sound, charm, both resolutions, captions, seeking, gallery, launcher and resume OK')
  }catch(e){
    console.log(name,width,errors,await p.evaluate(()=>({
      video:document.getElementById('movie')&&[movie.currentSrc,movie.currentTime,movie.videoWidth,movie.error?.message,movie.paused,movie.readyState,movie.textTracks[0]?.mode],
      audio:samples.map(a=>[a.paused,a.volume,a.currentTime]),location:location.pathname
    })))
    throw e
  }finally{await p.close()}
}
try{
  for(const name of engines.length?engines:['chromium','webkit','firefox']){
    const b=await launch(name)
    try{
      if(name==='chromium')await launcherPad(b)
      if(name!=='webkit')await checkSite(b,name,false)
      if(name!=='firefox'&&(!process.env.SITE||name==='webkit'))await checkSite(b,name,true)
    }finally{await b.close()}
  }
}finally{server.close()}
