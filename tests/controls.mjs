// Complete campaigns through browser controls. Only the frame clock and
// navigator.getGamepads (when requested) are substituted. All actions go to
// the page. Reading an autosave lets the test choose what to shop for.
import { strict as assert } from 'node:assert'
import { writeFileSync } from 'node:fs'
import { host, launch, prepare, ready, tmp } from '../tools/browser.mjs'
import { module, shop } from '../tools/captain.mjs'
import { decode } from '../src/save.js'

const profiles={
  touch:{width:390,height:844,hasTouch:true,engine:'chromium'},
  tablet:{width:810,height:1080,hasTouch:true,engine:'webkit'},
  mouse:{width:1366,height:768,engine:'chromium'},
  keyboard:{width:1280,height:720,engine:'firefox'},
  pad:{width:1536,height:864,engine:'chromium'}
}
const keys={start:'Enter',pause:'Escape',forge:'f',chart:'g',helm:'h','use:2':'v','use:3':'Space','use:4':'r','spin:1':'d','spin:-1':'a'}
const pad={start:0,pause:9,forge:1,chart:8,helm:11,'use:2':2,'use:3':0,'use:4':3,'spin:1':5,'spin:-1':4}
const modal=p=>p.evaluate(()=>document.querySelector('.dialog')?.classList[1]||'')
const saved=async p=>decode(module,await p.evaluate(()=>localStorage.getItem('carapace-keep:v1'))).g
function stepTo(cmd){
  const btns=[...document.querySelectorAll('.pane button:not(:disabled), .pane input:not(:disabled), .pane a[href]')].filter(b=>b.getClientRects().length)
  const id=btns.findIndex(b=>b.dataset.do===cmd),i=btns.indexOf(document.activeElement)
  if(id===-1)throw Error('Unavailable '+cmd+' in '+btns.map(b=>b.dataset.do))
  if(i===-1)return id+1
  const forward=(id-i+btns.length)%btns.length
  return forward<=btns.length/2?forward:forward-btns.length
}
function padTap({button,times=1}){
  for(let i=0;i<times;i++){
    window.controller.buttons[button].pressed=true;window.frame(0)
    window.controller.buttons[button].pressed=false;window.frame(0)
  }
}
function diagnostic(){
  return {view:document.querySelector('.dialog')?.className||'game',top:document.getElementById('land').textContent,
    focus:document.activeElement?.dataset.do||document.activeElement.tagName,money:document.getElementById('brass').textContent,
    text:document.querySelector('#veil')?.innerText.slice(0,480)}
}

async function campaign(name,server){
  const spec=profiles[name],engine=process.env.ENGINE||spec.engine
  const {width,height,hasTouch=false}=spec,b=await launch(engine)
  const p=await b.newPage({viewport:{width,height},hasTouch,isMobile:hasTouch,deviceScaleFactor:1})
  const log={profile:name,engine:b.version(),legs:0,failures:0,fitted:0,commands:0,rescued:0,viewport:[width,height]}
  p.setDefaultTimeout(5000)
  const errors=await prepare(p,{virtual:true,pad:name==='pad',prefs:{speed:2,mute:true,flashes:true,captions:false,lite:true}})
  async function press(cmd,menu=false){
    log.commands++
    if(hasTouch||name==='mouse'){
      const loc=p.locator((menu?'.pane ':'#hud ')+'button[data-do="'+cmd+'"]:visible').first()
      if(hasTouch)await loc.tap()
      else await loc.click()
    }else if(name==='keyboard'){
      if(!menu)await p.keyboard.press(keys[cmd])
      else{
        const n=await p.evaluate(stepTo,cmd)
        for(let i=0;i<Math.abs(n);i++)await p.keyboard.press(n<0?'Shift+Tab':'Tab')
        assert.equal(await p.evaluate(()=>document.activeElement.dataset.do),cmd)
        await p.keyboard.press('Enter')
      }
    }else{
      if(!menu)await p.evaluate(padTap,{button:pad[cmd]})
      else{
        const n=await p.evaluate(stepTo,cmd)
        if(n)await p.evaluate(padTap,{button:n<0?4:5,times:Math.abs(n)})
        assert.equal(await p.evaluate(()=>document.activeElement.dataset.do),cmd)
        await p.evaluate(padTap,{button:0})
      }
    }
  }
  const menu=cmd=>press(cmd,true)
  async function install(plan,inside=false){
    if(!plan.length)return
    await press('forge',inside)
    for(const id of plan){
      const buy='buy:'+id
      const available=()=>p.locator('.pane [data-do="'+buy+'"]:not(:disabled)').count()
      if(!await available()){
        if(!await p.locator('.branch-view').count())await menu('tab:1')
        const branch='branch:'+(id>=90?id-90:Math.floor(id/10))
        if(!await p.locator('.chosen[data-do="'+branch+'"]').count())await menu(branch)
        if(!await available())await menu('node:'+id)
      }
      await menu(buy)
      log.fitted++
    }
    await menu('back')
  }
  try{
    await ready(p,server.url+'play/')
    await p.evaluate(()=>window.frame())
    assert.ok(!await modal(p))
    await press('start')
    await p.evaluate(()=>window.frame())
    assert.equal((await saved(p)).w.tick,0)
    assert.ok(await p.locator('#begin').isHidden())
    await p.evaluate(()=>window.advance(8,1000/6))
    await press('use:3')
    assert.ok(await p.locator('#skill3').evaluate(b=>b.getAttribute('aria-disabled')==='true'||b.classList.contains('cooling'))||
      await p.evaluate(()=>{window.frame(0);return document.querySelector('#skill3').classList.contains('cooling')}))
    await press('pause')
    assert.ok(await p.locator('.pause').count())
    await menu('settings')
    await menu('toggle:contrast')
    await menu('toggle:contrast')
    await menu('back')
    await menu('guide')
    await menu('guideTab:1')
    await menu('back')
    await menu('resume')
    log.seed=(await saved(p)).w.seed
    let first=false
    for(let loop=0;loop<600;loop++){
      const state=await p.evaluate(()=>{
        window.frame(0)
        for(let j=0;j<44;j++){
          if(!document.getElementById('veil').hidden)break
          if(document.getElementById('skill4').getAttribute('aria-disabled')==='false')break
          window.frame(1000/6)
          if(document.getElementById('land').innerText.startsWith('01')&&j>=6)break
        }
        return {
          menu:document.querySelector('.dialog')?.classList[1],
          level:Number(document.querySelector('#land b').textContent),
          brass:Number(document.querySelector('#wallet').ariaLabel.split(' ')[0].replaceAll(',','')),
          rescue:document.getElementById('skill4').getAttribute('aria-disabled')==='false',
          pulse:document.getElementById('skill3').getAttribute('aria-disabled')==='false',
          vent:document.getElementById('skill2').getAttribute('aria-disabled')==='false',
          heat:parseInt(document.getElementById('temp').textContent),jam:document.getElementById('heatlabel').textContent==='Jam'
        }
      })
      if(errors.length)throw Error(errors[0])
      if(state.menu){
        const g=await saved(p)
        if(state.menu==='failed'){
          if(++log.failures>9)throw Error('repeated defeat')
          await menu('retry')
          continue
        }
        if(state.menu==='wide'&&g.w.phase===3){
          log.rescued=g.w.saved
          assert.ok(g.w.saved>=6)
          await menu('credits')
          assert.ok(await p.locator('.credits').count())
          await menu('back')
          await menu('beyond')
          await menu('continue')
          continue
        }
        assert.equal(g.w.phase,1,'camp')
        log.legs=g.w.leg
        if(log.legs>=25){
          await menu('watch')
          await menu('vigil:1')
          await menu('dye:2')
          assert.equal((await saved(p)).w.vigil,1)
          assert.equal((await saved(p)).w.lacquer,0)
          await menu('vigil:0')
          await menu('back')
          break
        }
        const plan=[]
        shop(g,'casual',plan)
        await install(plan,true)
        if(log.legs===6){
          await menu('body')
          await menu('aspect:2')
          await menu('aspect:1')
          await menu('back')
        }
        if(log.legs%6===0)console.log(name,'cleared',log.legs,'grafts',log.fitted)
        await menu('road:1')
        continue
      }
      if(state.level===1){
        if(!first&&state.brass>=24){
          await install([0])
          const just=await saved(p)
          assert.equal(just.w.tech[0],1)
          first=true;log.first=+(just.w.tick/30).toFixed(2)
        }
        if(hasTouch||name==='mouse'){
          const angle=loop*35*Math.PI/180
          const x=width*.5+Math.sin(angle)*Math.min(width*.38,height*.47)
          const y=height*.5-Math.cos(angle)*height*.23
          if(hasTouch)await p.touchscreen.tap(x,y)
          else await p.mouse.click(x,y)
        }else if(name==='pad')await p.evaluate(angle=>{
          window.controller.axes=[Math.sin(angle),-Math.cos(angle)]
          window.frame(0)
          window.controller.axes=[0,0]
        },loop*35*Math.PI/180)
        else await press('spin:1')
      }
      if(state.rescue)await press('use:4')
      if(state.vent&&(state.jam||state.heat>=65))await press('use:2')
      if(state.pulse)await press('use:3')
    }
    assert.ok(first,'first purchase during crossing')
    assert.equal(log.legs,25)
    assert.ok(log.rescued>=6)
    assert.ok(log.fitted>30)
    assert.deepEqual(errors,[])
    log.success=true
    console.log(JSON.stringify(log))
  }catch(error){
    console.error(name,await p.evaluate(diagnostic).catch(()=>null),log,errors.slice(0,5))
    await p.screenshot({path:tmp+'/failed-'+name+'.png'})
    throw error
  }finally{
    writeFileSync(tmp+'/run-'+name+'.json',JSON.stringify(log))
    await b.close()
  }
}
const server=await host()
try{
  for(const name of process.argv.slice(2).length?process.argv.slice(2):Object.keys(profiles))await campaign(name,server)
}finally{server.close()}
