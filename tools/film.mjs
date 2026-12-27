// Shoot the actual Pages build. No modifications of game logic, memory,
// styles or camera. The recorder advances RAF at a steady 30 Hz regardless
// of how long the GPU and encoder take. Only in-game controls are used.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { host, launch, prepare, ready, command } from './browser.mjs'
import { crossing, sequence, shots } from './takes.mjs'

const path='.work/film'
mkdirSync(path,{recursive:true})
const capture=process.argv.includes('--roll')
const names=process.argv.slice(2).filter(n=>!n.startsWith('--'))
const list=names.length?names.map(n=>shots.find(s=>s.name===n)):shots
if(list.some(s=>!s))throw Error('Unrecognized take')
const h=await host(),browser=await launch()
const prefs={music:0,effects:0,speech:0,captions:false}
function recorder(name){
  const ff=spawn('ffmpeg',['-loglevel','error','-nostdin','-y','-framerate','30','-f','image2pipe','-vcodec','mjpeg','-i','pipe:0',
    '-an','-vf','scale=out_color_matrix=bt709:in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-threads','6','-preset','veryfast','-crf','12','-g','60',
    '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709',path+'/'+name+'.mp4'],{stdio:['pipe','ignore','inherit']})
  const done=once(ff,'close')
  return {
    async append(bytes){if(!ff.stdin.write(bytes))await once(ff.stdin,'drain')},
    async finish(){ff.stdin.end();assert.equal((await done)[0],0)}
  }
}
async function film(s){
  const p=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:capture?1.5:1})
  const game=crossing(s)
  const {game:end,inputs}=sequence(s)
  assert.deepEqual(inputs,[])
  const time=Date.now()
  await p.clock.install({time:new Date(time-10000)})
  await p.clock.pauseAt(new Date(time))
  const errors=await prepare(p,{virtual:true,fruit:s.fruit,game,at:time,prefs:{...prefs,speed:s.speed||1}})
  await ready(p,h.url+'play/')
  if(s.look)await command(p,'lookout',...s.look.split(' ').map(k=>'lens:'+k),'lens:hide')
  else await command(p,'resume')
  await p.evaluate(warm=>{frame();advance(warm)},s.warm||0)
  let down
  const keyName={left:'a',right:'d',pulse:'Space',rescue:'r',vent:'v',forge:'f',back:'Escape'}
  const rec=capture&&recorder(s.name)
  const start=Date.now()
  for(let i=0;i<s.frames;i++){
    const key=s.keys?.[i]
    if(key==='release'){
      await p.keyboard.up(down);down=null
    }else if(key==='left'||key==='right'){
      assert(!down)
      down=keyName[key]
      await p.keyboard.down(down)
    }else if(keyName[key])await p.keyboard.press(keyName[key])
    else if(key)await command(p,key)
    if(s.pet===i){
      // One tap reveals the tools. The second greets Pip.
      await p.mouse.click(630,358);await p.mouse.click(630,358)
      await command(p,'lens:hide')
    }
    await p.clock.runFor(i%3===2?34:33)
    await p.evaluate(()=>advance())
    const check=i===0||i===s.frames-1||i%20===10
    if(check||capture){
      const bytes=await p.screenshot({type:'jpeg',quality:capture?96:89,
        ...(check?{path:path+'/'+s.name+'-'+String(i).padStart(3,'0')+'.jpg'}:{})})
      if(rec)await rec.append(bytes)
    }
  }
  if(rec)await rec.finish()
  if(!s.look){
    await command(p,'pause')
    const raw=await p.evaluate(()=>JSON.parse(localStorage.getItem('carapace-keep:v1')).world)
    const expected=end.snapshot()
    for(let i=0;i<expected.length;i++)assert.equal(raw[i],expected[i],s.name+' diverged from its sound cues at field '+i+' ('+raw[i]+' vs '+expected[i]+')')
  }
  await p.close()
  assert.deepEqual(errors,[])
  console.log(s.name,s.frames+' frames',((Date.now()-start)/1000).toFixed(1)+' s')
}
try{
  for(const s of list)await film(s)
}finally{await browser.close();h.close()}
