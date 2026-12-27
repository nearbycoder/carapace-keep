// Exercise Lookout from a real, partially played crossing. Verify the raw
// PNG dimensions, hidden UI and that a minute's orbit doesn't move the guns.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { launch, host, prepare, ready, command, tmp } from '../tools/browser.mjs'

const h=await host()
try {
  for(const name of process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit','firefox']){
    const browser=await launch(name)
    try{
      const p=await browser.newPage({viewport:{width:1280,height:720},hasTouch:name!=='firefox'})
      const errors=await prepare(p,{virtual:true,prefs:{mute:true,captions:false},pad:true})
      const snapshot=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('carapace-keep:v1')).world)
      const pad=n=>p.evaluate(key=>{
        const btn=controller.buttons[key]
        btn.pressed=true;frame(16);btn.pressed=false;frame(16)
      },n)
      await ready(p,h.url+'play/')
      await command(p,'start')
      await p.evaluate(()=>{frame();advance(10)})
      await command(p,'pause')
      const before=await snapshot()
      await command(p,'lookout','lens:drift')
      await p.evaluate(()=>advance(12))
      for(const title of ['Nima','Oren','Lookout']){
        await command(p,'lens:crew')
        assert.ok((await p.locator('.lens-title').textContent()).startsWith(title))
        await p.evaluate(()=>advance(12))
        if(title!=='Lookout'){
          await command(p,'lens:right','lens:rise','lens:near')
          await p.evaluate(()=>advance(20))
          await p.screenshot({path:tmp+'/'+name+'-'+title+'.png'})
        }
      }
      await command(p,'lens:freeze','lens:left','lens:lower')
      await pad(2)
      const toolbar=p.locator('.lens-menu')
      assert.equal(await toolbar.isVisible(),false)
      await pad(2)
      assert.equal(await toolbar.isVisible(),true)
      await p.keyboard.press('c')
      assert.equal(await toolbar.isVisible(),false)
      if(name==='firefox')await p.mouse.click(650,330)
      else await p.touchscreen.tap(650,330)
      assert.equal(await toolbar.isVisible(),true)
      await command(p,'lens:freeze','lens:drift')
      // 360 animation frames at the visual clock cap.
      await p.evaluate(()=>advance(360,1000/6))
      await command(p,'lens:drift','lens:freeze')
      const download=p.waitForEvent('download',{timeout:10000})
      await p.locator('[data-do="lens:snap"]').dispatchEvent('click')
      const dl=await download
      const path=tmp+'/lookout-'+name+'.png'
      await dl.saveAs(path)
      const bytes=readFileSync(path)
      assert.equal(bytes.toString('ascii',1,4),'PNG')
      assert.equal(bytes.readUInt32BE(16),1280)
      assert.equal(bytes.readUInt32BE(20),720)
      assert(bytes.length>70000)
      await p.keyboard.press('Escape')
      await command(p,'resume','pause')
      assert.deepEqual(await snapshot(),before)
      assert.deepEqual(errors,[])
      console.log(name,bytes.length+' byte photo, combat unchanged')
    }finally{await browser.close()}
  }
}finally{h.close()}
