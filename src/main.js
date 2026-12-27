import { Game } from './game.js'
import { Lookout } from './lookout.js'
import { Scene } from './scene.js'
import { Sound } from './sound.js'
import { Hud } from './hud.js'
import { Input } from './input.js'
import { Panels } from './panels.js'
import { Forge } from './forge.js'
import { Logbook, settings, writeSettings, decode, download } from './save.js'
import { grafts } from './data.js'
import { aspects, title, weapons, variants } from './story.js'

const $=id=>document.getElementById(id)
const randomSeed=()=>1+Math.floor(Math.random()*1999999999)
const speeds=[.5,1,1.5,2]
const tick=1/30

class Caravan{
  constructor(module,storage){
    this.module=module;this.storage=storage
    this.g=new Game(module,randomSeed())
    this.o=settings(storage,matchMedia('(prefers-reduced-motion: reduce)').matches)
    try{this.o.fruit=storage.getItem('carapace-keep:fruit')==='1'}catch{}
    this.book=new Logbook(module,storage)
    this.recap=this.book.open(this.g)
    this.started=!!this.recap
    this.stack=[];this.bank=0;this.clock=0;this.saveIn=6;this.lastAt=null
    this.spoken=new Set()
    this.scene=new Scene($('scene'),$('fx'),this.g,this.o)
    this.sound=new Sound(this.o,line=>this.hud.caption(line))
    this.scene.lookout=this.lens=new Lookout(this)
    this.hud=new Hud(this)
    this.input=new Input(this)
    this.panels=new Panels(this)
    this.forge=new Forge(this.g)
    this.apply()
    this.draw()
    this.saveNote()
    this.bind()
    if(this.recap)this.open('resume')
    if(this.book.frozen)this.open('saves')
    $('loading').hidden=true
    this.g.drain(()=>{})
    this.frame=at=>{this.update(at);requestAnimationFrame(this.frame)}
    requestAnimationFrame(this.frame)
  }
  get w(){return this.g.w}
  get modal(){return this.stack.at(-1)?.name}
  bind(){
    window.addEventListener('resize',()=>{this.scene.resize();this.draw()})
    document.addEventListener('visibilitychange',()=>document.hidden?this.sleep():this.wake())
    window.addEventListener('pagehide',()=>this.sleep())
    window.addEventListener('pageshow',()=>this.wake())
    window.addEventListener('storage',e=>{
      if(e.key==='carapace-keep:v1'&&e.newValue!==this.book.revision){
        this.book.frozen=true
        this.book.error='Another tab saved this game. Reload for that copy, or export your progress.'
        this.pause()
        this.saveNote()
        this.toast(this.book.error,5000)
      }
    })
    this.scene.canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault()
      this.pause();this.save()
      this.toast('Graphics paused. Waiting for the display to recover.',6000)
    })
    this.scene.canvas.addEventListener('webglcontextrestored',()=>{
      this.scene.resize();this.draw()
      this.toast('Display restored')
    })
    $('load-save').addEventListener('change',async e=>{
      const file=e.target.files[0]
      if(!file)return
      e.target.value=''
      try{
        if(file.size>95000)throw Error('Select a Carapace Keep file under 95 KB.')
        this.alternate=decode(this.module,await file.text())
        this.open('confirm')
      }catch(err){this.toast(err.message,4800)}
    })
  }
  sleep(){
    if(this.asleep)return
    if(this.modal==='lookout')this.back()
    this.asleep=Date.now();this.input.reset();this.lastAt=null
    this.sound.suspend()
    if(this.started){
      if(!this.modal)this.open('pause')
      this.save()
    }
  }
  wake(){
    this.lastAt=null
    if(!this.asleep||document.hidden)return
    const sec=Math.max(0,Math.floor((Date.now()-this.asleep)/1000))
    this.asleep=null;this.sound.wake()
    if(this.started && sec>=60 && !this.book.frozen){
      const income=this.g.offline(sec)
      this.recap={elapsed:sec,minutes:Math.min(240,Math.floor(sec/60)),income}
      this.save()
      this.stack.length=0
      this.open('resume')
    }
  }
  save(){
    if(!this.started||this.book.frozen)return
    this.book.save(this.g)
    this.saveIn=6
    this.saveNote()
  }
  saveNote(){
    const tip=$('autosave')
    tip.textContent=this.book.error;tip.hidden=!this.book.error
  }
  apply(){
    for(const k of ['contrast','reduced','flashes','lite'])$('app').classList.toggle(k,this.o[k])
    this.sound.apply()
    this.hud.refresh()
  }
  commitOptions(){
    writeSettings(this.storage,this.o)
    this.apply()
  }
  toast(str,ms=2150){
    const msg=$('message')
    clearTimeout(this.toastTimer)
    msg.textContent=str;msg.classList.add('shown')
    this.toastTimer=setTimeout(()=>msg.classList.remove('shown'),ms)
  }
  draw(dt=0){
    const c=$('portrait')
    const s=this.scene
    s.update(dt,this.modal==='watch'?{lacquer:this.panels.paint}:c?this.forge.preview:null)
    if(c){
      const size=945*s.ratio*s.pixel
      c.getContext('2d').drawImage(s.canvas,(s.canvas.width-size)/2,(s.canvas.height-size)/2-45*s.ratio*s.pixel,size,size,0,0,c.width,c.height)
    }
  }
  speak(key,force=false,once=true){
    if(!force && (this.sound.duck||this.clock<(this.nextCall||0)))return
    if(once&&this.spoken.has(key))return
    this.spoken.add(key)
    this.nextCall=this.clock+(this.w.leg===1?6.2:11)
    this.sound.say(key,force)
  }
  score(){
    const w=this.w
    this.sound.music(w.phase?'watering-hole':w.escort||w.boss_type&&w.wave===w.waves||w.leg===23?'tempest':'march')
  }
  drain(){
    const w=this.w
    this.g.drain(e=>{
      this.scene.event(e)
      this.sound.event(e)
      if(w.phase!==0)return
      if(e.kind===1&&e.power>0&&w.tick>160)this.speak('bounce')
      if(e.kind===13&&w.leg<=2)this.speak('signal')
      if(e.kind===14)this.speak('welcome')
      if(e.kind===17)this.speak('hot',false,false)
      if(e.kind===18&&!e.power){this.score();this.speak('joints',true,false)}
      if(e.kind===25&&e.power>1){
        this.toast('Wave '+e.power+' of '+e.detail,1400)
        if(w.leg===1)this.speak('turn')
      }
      if(e.kind===27&&w.leg%3===1)this.speak('brace',false,false)
      if(e.kind===28&&e.detail)this.toast('Gust blocked · +8 brass · +5 barrier')
      if(e.kind===21)this.toast('Last Lantern · Shell restored')
      if(e.kind===31)this.toast('Mirror fire · +'+e.power+' brass · +20 barrier')
      if(e.kind===32)this.toast('Star lost · The watch continues')
    })
    if(!w.tech[0]&&w.leg===1&&this.g.status(0)===0&&!this.spoken.has('brass')){
      this.speak('brass',true)
      this.toast('Second cannon ready · Open the forge',3800)
    }
  }
  start(){
    if(this.modal||this.w.phase!==0)return
    const fresh=!this.started
    this.started=true
    this.hud.refresh()
    this.score()
    if(fresh){
      this.g.drain(()=>{})
      this.speak('pip',true)
      this.save()
    }
  }
  update(at){
    this.input.poll(at)
    if(this.asleep||document.hidden){this.lastAt=null;return}
    const dt=this.lastAt===null?0:Math.min(.175,Math.max(0,(at-this.lastAt)/1000))
    this.lastAt=at
    if(this.modal){
      if(this.lens.active&&(!this.lens.freeze||this.lens.drift||this.lens.drag))this.draw(dt)
      return
    }
    if(!this.started){
      if(!this.o.reduced&&(!this.idle||at-this.idle>=1000/30)){
        this.draw(Math.min(.05,(at-(this.idle||at))/1000))
        this.idle=at
      }
      return
    }
    this.clock+=dt
    const delta=dt*this.o.speed
    this.bank+=delta
    this.saveIn-=dt
    let rotated=false
    while(this.bank>=tick-1e-9){
      this.bank-=tick
      const phase=this.g.step(this.input.turn)
      rotated||=!!this.w.spin
      this.drain()
      if(phase){this.bank=0;break}
    }
    if(rotated)this.sound.fx('ratchet',this.w.manual?.36:.17,.135,0,0,.15)
    this.draw(delta)
    this.hud.refresh()
    if(this.w.phase)this.arrive()
    else if(this.saveIn<=0)this.save()
  }
  arrive(){
    const w=this.w
    this.save()
    this.score()
    this.basePanel()
    if(w.phase===3)this.speak('rain',true,false)
    else if(w.phase===2)this.speak('patch',true,false)
    else {
      const cue={1:'walking',6:'town',12:'town',13:'tracks',18:'cradles',21:'table'}
      if(cue[w.leg])this.speak(cue[w.leg],true,false)
    }
  }
  depart(choice){
    if(!this.g.choose(choice))return
    this.started=true;this.bank=0
    this.scene.effects.clear()
    this.g.drain(()=>{})
    this.save()
    this.basePanel()
    this.score()
    if(this.w.phase)return
    if(this.w.escort)this.speak('bridges',true,false)
    else this.toast(title(this.w)+(this.w.variant?' · '+variants[this.w.variant]:''))
  }
  pause(){
    if(!this.modal){this.save();this.open('pause')}
  }
  basePanel(){
    this.stack.length=0
    const page=['','camp','failed','rain'][this.w.phase]
    if(page)this.open(page)
    else this.returnToGame()
  }
  returnToGame(){
    this.stack.length=0
    $('veil').hidden=true
    $('veil').replaceChildren()
    $('app').classList.remove('modal')
    $('hud').inert=false
    this.input.reset()
    this.lastAt=null
    this.draw()
    this.hud.refresh()
    this.score()
    if(this.started)this.start()
    if(this.input.source==='keys')$('scene').focus({preventScroll:true})
    else if(document.activeElement?.matches('button'))document.activeElement.blur()
  }
  open(name){
    if(this.stack.length){
      const top=this.stack.at(-1)
      top.focus=document.activeElement?.dataset?.do
      top.scroll=document.querySelector('.pane')?.scrollTop
    }
    this.sound.stopVoice()
    this.input.reset()
    if(name==='chart')this.panels.logId=Math.min(23,this.g.stat(10)-1)
    if(name==='guide')this.panels.guideTab=0
    if(name==='forge'){
      this.forge.tab=0
      this.forge.type=null
    }
    this.stack.push({name})
    this.render(null,0)
  }
  render(prefer,scroll){
    const veil=$('veil')
    const last=scroll??document.querySelector('.pane')?.scrollTop??0
    veil.hidden=false
    $('app').classList.add('modal')
    $('hud').inert=true
    veil.innerHTML=this.panels.markup(this.modal)
    const panel=veil.querySelector('.pane')
    panel.scrollTop=last
    const fallback=veil.querySelector('[data-first],.active:not(:disabled)')||veil.querySelector('button:not(:disabled)')||panel.parentElement
    const target=prefer&&[...veil.querySelectorAll('[data-do]:not(:disabled)')].find(b=>b.dataset.do===prefer)
    const next=target||fallback
    if(this.input.source==='touch')panel.parentElement.focus({preventScroll:true})
    else{
      next.focus({preventScroll:true})
      if(target)next.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
    }
    if(this.modal==='forge'||this.modal==='watch')this.draw()
    if(this.modal==='lookout')this.lens.enter()
    this.hud.refresh()
  }
  back(){
    const name=this.modal
    if(!name){this.pause();return}
    if(name==='lookout')this.lens.leave()
    if(['rain','failed','camp'].includes(name))return this.open('pause')
    if(this.stack.length>1){
      this.stack.pop()
      const item=this.stack.at(-1)
      this.render(item.focus,item.scroll)
    }else if(name==='resume')this.basePanel()
    else this.basePanel()
  }
  aim(angle){
    if(this.modal)return
    if(!this.started)this.start()
    this.g.action(1,angle)
  }
  purchase(id){
    const g=this.g,w=this.w,f=this.forge
    if(!g.buy(id))return
    this.drain();this.save()
    const name=grafts[id].name
    const cue=id===10?'wheel':id===70?'forest':id===0?'bolted':''
    if(cue)this.speak(cue,true)
    this.toast(name+(id>=90?' · Rank '+w.tech[id]:' fitted'))
    let next
    if(f.tab===0){
      const p=f.picks().find(i=>g.status(i)===0)
      next=p===undefined?'back':'buy:'+p
    }else next=g.status(id)===0?'buy:'+id:'node:'+id
    this.render(next)
  }
  changeGame(other){
    if(!this.book.replace(this.g,other))return this.toast('A valid crossing is required.')
    this.started=true;this.recap=null
    this.spoken.clear();this.forge.reset();this.sound.stopVoice()
    this.bank=0;this.clock=0;this.nextCall=0;this.scene.travel=this.w.total*79/30;this.scene.time=this.w.total/30
    this.scene.effects.clear()
    this.saveNote()
    this.hud.refresh()
    this.basePanel();this.score()
    if(!this.w.tick&&this.w.leg===1)this.speak('pip',true)
  }
  do(command){
    const [key,arg]=command.split(':'),n=Number(arg)
    const {g,w,sound,forge:f}=this
    const from=this.modal
    if(from && !['buy','spin','toggle','mount','aspect'].includes(key))sound.fx('lock',.23,.05)
    switch(key){
      case 'start':this.start();return
      case 'use':
        this.start()
        if(!g.action(n)){
          const wait=[0,0,w.vent,w.pulse,w.recall][n]
          this.toast(wait?'Ready in '+Math.ceil(wait/30)+'s':'Rescue when the green SOS appears',1250)
        }
        this.drain();return
      case 'spin':
        this.aim((360+w.bearing+18*n)%360);return
      case 'helm':
        if(g.action(5)){
          sound.fx('ratchet')
          this.toast(w.pilot?'Automatic aim · Turn to override':'Manual aim')
          this.save()
        }else this.toast('Fit Clockwork Helm at the forge')
        return
      case 'pip':
        sound.fx('pip',.77,1)
        this.scene.greet?.()
        this.speak('pip',true,false);return
      case 'pause':
        if(from)this.open('pause')
        else this.pause()
        return
      case 'back':this.back();return
      case 'resume':
        this.basePanel()
        if(!this.started)this.start()
        return
      case 'body':
        this.open('forge');f.tab=3;this.render('aspect:'+w.aspect);return
      case 'lens':this.lens.command(arg);return
      case 'watch':this.panels.paint=w.lacquer;this.open('watch');return
      case 'vigil':
        if(g.action(7,n))this.save()
        break
      case 'dye':
        this.panels.paint=n
        if(g.action(8,n)){sound.fx('build',.54);this.save()}
        break
      case 'day':this.depart(3);return
      case 'lookout':case 'chart':case 'guide':case 'settings':case 'saves':case 'credits':
      case 'forge':case 'refund':case 'restart':case 'beyond':
        if(key==='forge')sound.fx('lock',.5,.08)
        this.open(key);return
      case 'mode':
        g.action(6,n);this.save();this.draw();break
      case 'speed':
        this.o.speed=arg?n:speeds[(speeds.indexOf(this.o.speed)+1)%speeds.length]
        this.commitOptions();break
      case 'mute':case 'toggle':{
        const name=arg||'mute'
        this.o[name]=!this.o[name]
        if(name==='captions'&&!this.o.captions)this.hud.caption(null)
        if(name==='mute'&&!this.o.mute)sound.unlock()
        this.commitOptions()
        if(name==='lite')this.scene.resize()
        this.draw();break
      }
      case 'tab':f.tab=n;this.render(command,0);return
      case 'branch':f.branch(n);break
      case 'node':
        f.inspect(n);this.render(command)
        if(this.input.source==='touch'||!document.activeElement.matches(':focus-visible')){
          document.querySelector('.details')?.scrollIntoView({block:'nearest',behavior:'instant'})
        }
        return
      case 'peg':f.slot=n;f.type=null;break
      case 'weapon':f.type=n;break
      case 'mount':
        if(g.mount(f.slot,f.type)){
          sound.fx('build',.58);this.toast(weapons[f.type][0]+' equipped')
          this.save();f.type=null
        }
        this.render('peg:'+f.slot);return
      case 'aspect':
        if(g.aspect(n)){
          sound.fx('build',.62)
          this.save()
          this.toast(aspects[n][0]+' · Body changed')
        }
        break
      case 'bulk':{
        const {count,cost}=g.training(n,30,true)
        if(count){
          this.drain();this.save()
          this.toast(grafts[n].name+' · +'+count+' ranks for '+cost+' brass')
          this.render('node:'+n)
        }
        return
      }
      case 'buy':this.purchase(n);return
      case 'rebuild':
        this.book.checkpoint(g)
        this.toast('Returned '+g.refund()+' brass')
        this.save();f.reset();this.back();return
      case 'leaf':this.panels.logId+=n;break
      case 'guideTab':this.panels.guideTab=n;break
      case 'road':this.depart(n);return
      case 'continue':case 'retry':this.depart(0);return
      case 'checkpoint':
        this.toast(this.book.checkpoint(g)?'Copy archived':'Storage unavailable. Export this crossing.');break
      case 'restore':
        this.alternate=this.book.alternate()
        if(this.alternate)this.open('confirm')
        else this.toast('No valid backup found')
        return
      case 'export':
        try{download(g)}catch(e){this.toast(e.message)}
        return
      case 'import':$('load-save').click();return
      case 'replace':this.changeGame(this.alternate.g);return
      case 'new':{
        const value=$('seed').value.trim()
        if(value&&(!/^\d+$/.test(value)||+value<1||+value>2000000000))return this.toast('Choose a seed from 1 to 2,000,000,000')
        this.changeGame(new Game(this.module,+value||randomSeed(),w.mode))
        return
      }
    }
    if(from)this.render(command)
    else this.hud.refresh()
  }
}

async function boot(){
  const req=await fetch('game.wasm')
  if(!req.ok)throw Error('The walking engine did not load.')
  const module=await WebAssembly.compile(await req.arrayBuffer())
  let storage
  try{storage=window.localStorage}catch{}
  new Caravan(module,storage)
}
boot().catch(error=>{
  console.error('Carapace Keep',error)
  $('load-copy').innerHTML='Couldn’t start the crossing. Please check your connection and enable WebGL 2 and WebAssembly. <a href="./">Retry</a> · <a href="../">Home</a>'
})
