// Negative times are preroll. Frame numbers in controls are relative to a
// cut. Every setup starts from a captain's playthrough in the public WASM.
import assert from 'node:assert/strict'
import { play, make } from './captain.mjs'

export const shots=[
  {name:'six',      frame:0,    level:1, tick:0,    look:'left lower drift',warm:23},
  {name:'pip',      frame:78,   level:1, tick:32,   look:'left left lower near near drift',pet:4,fruit:true},
  {name:'home',     frame:132,  level:2, tick:629,  look:'right right rise rise near near drift',warm:12},
  {name:'nima',     frame:187,  level:1, tick:3,   look:'crew drift',warm:2},
  {name:'orchard',  frame:237,  level:8, tick:431,  look:'left lower near drift',fruit:true,warm:20},
  {name:'turn',     frame:296,  level:1, tick:366,  tutorial:true,keys:{47:'right',77:'release'}},
  {name:'carom',    frame:435,  level:4, tick:1296, build:'pinion',speed:.5,keys:{10:'right',82:'release'}},
  {name:'oren',     frame:567,  level:8, tick:971, look:'crew crew drift',warm:2},
  {name:'light',    frame:603,  level:8, tick:971,  build:'bastion',keys:{12:'forge',17:'tab:1',24:'branch:5',50:'buy:50',75:'back',80:'left',126:'release',148:'right'}},
  {name:'anchor',   frame:788,  level:9, tick:525,  build:'pinion',keys:{0:'right',37:'release',56:'left'}},
  {name:'bud',      frame:880,  level:15,tick:946,  look:'right rise rise near near drift',fruit:true},
  {name:'mend',     frame:924,  level:16,tick:1266, keys:{4:'left',28:'release'}},
  {name:'flash',    frame:980,  level:18,tick:835, build:'pinion',keys:{0:'right',7:'vent'}},
  {name:'regent',   frame:1032, level:12,tick:1757,keys:{13:'right',38:'release'}},
  {name:'mother',   frame:1102, level:18,tick:1655,keys:{15:'left',32:'release',36:'pulse'}},
  {name:'horizon',  frame:1168, level:19,tick:130, look:'left lower far drift',warm:31},
  {name:'fire',     frame:1252, level:23,tick:1317,build:'pinion',keys:{3:'right',21:'pulse',45:'release',58:'vent',74:'left'}},
  {name:'cross',    frame:1363, level:24,tick:1238,keys:{47:'rescue',60:'right',87:'release'}},
  {name:'title',    frame:1491, level:24,tick:1619,look:'left lower far drift',warm:15,fruit:true},
  {name:'press',    frame:1620, frames:216,level:12,tick:1640,seed:661,build:'pinion',keys:{0:'right',37:'release',61:'left',99:'release',114:'pulse',131:'right',143:'rescue',190:'release'}},
]
for(const [i,s] of shots.entries())if(!s.frames)s.frames=shots[i+1].frame-s.frame

export function crossing(take){
  const {level,tick,build='swarm',seed=428}=take
  const g=make(seed)
  if(take.tutorial){
    // Turn away from the first approach and wait for the flanking party.
    while(g.w.tick<tick)g.step(g.w.tick>=274&&g.w.tick<294?-1:0)
  }else{
    let photo
    play({build,seed,max:level,watch:take.watch,atStep(sim){
      const w=sim.w
      if(w.leg===level&&w.tick===tick&&!photo)photo=sim.snapshot()
    }})
    assert(photo&&g.restore(photo),take.name+' checkpoint')
  }
  g.drain(()=>{})
  return g
}

// Run our key script in a second WASM instance. This gives sound cues at
// their exact frame and lets the recorder check its final save for drift.
export function sequence(s){
  const game=crossing(s),w=game.w,fx=[]
  let turn=0,held=false,sub=0,spun=-10
  const inputs=[]
  for(let i=0;i<s.frames;i++){
    const key=s.keys?.[i]
    if(s.pet===i)fx.push([i,'pip',.81])
    if(s.look)continue
    if(key){
      const [name,n]=key.split(':')
      if(name==='left'||name==='right'){
        turn=name==='left'?-1:1
        game.action(1,(w.bearing+360+turn*18)%360)
      }else if(name==='release')turn=0
      else if(name==='forge'){turn=0;held=true;fx.push([i,'lock',.68])}
      else if(name==='buy'){assert(game.buy(+n),s.name+' purchase at '+i)}
      else if(name==='back'){held=false;fx.push([i,'lock',.28])}
      else if(name==='tab'||name==='branch')fx.push([i,'lock',.42])
      else {
        const id={pulse:3,vent:2,rescue:4}[key]
        assert(id)
        if(!game.action(id))inputs.push('unavailable '+key+' @'+i+' ('+w.tick+')')
      }
    }
    if(!held&&key!=='back'){
      sub+=s.speed||1
      if(sub>=1){
        game.step(turn);sub-=1
        if(w.spin&&i-spun>4){fx.push([i,'ratchet',turn?.46:.21]);spun=i}
      }
    }
    game.drain(e=>{
      const pan=Math.sin(e.a*Math.PI/180)*.52
      const [which,gain,delay]=({1:e.power?['ping',.61,e.power*3]:['gun',.69],2:['splash',.72,1],3:['lance',.74],4:['ratchet',.23],5:['chain',.8],7:['shatter',.56,3],8:['step',.47],9:['coins',.56,2],
        11:['pulse',.91],12:['gun',.39,1],13:['bell',.64],14:['build',.85],16:['vent',.92],17:['lock',.66],18:['roar',.8],20:['build',.93],27:['chain',.47],28:e.detail?['bell',.67]:[],29:['punch',.72]})[e.kind]||[]
      if(which)fx.push([i+(delay||0),which,gain,pan])
    })
    if(w.phase)throw Error('End of crossing in '+s.name+' at frame '+i)
  }
  return {fx,game,inputs}
}
if(import.meta.main)for(const s of shots){
  const {fx,game,inputs}=sequence(s)
  const names=[...new Set(fx.map(f=>f[1]))]
  console.log(s.name,inputs.join(', '),names.map(n=>n+' '+fx.filter(f=>f[1]===n).map(f=>f[0]).slice(0,6).join('.')).join(' | '),game.w.saved+' saved')
}
