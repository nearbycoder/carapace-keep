import { voices } from './voices.js'
const files='../assets/sound/'
export const tracks={ march:'Six Footfalls',tempest:'Crown of Thorns','watering-hole':'Silt and Starlight' }

export class Sound {
  constructor(options,caption){
    this.o=options;this.caption=caption
    this.buffers=new Map();this.loading=new Map();this.last={};this.pageHidden=false
    this.score='';this.voiceToken=0;this.active=new Set()
  }
  unlock(){
    if(this.pageHidden||this.o.mute)return
    if(!this.ctx) {
      try{
        const ctx=this.ctx=new (window.AudioContext||window.webkitAudioContext)()
        const bus=this.bus={}
        const master=ctx.createDynamicsCompressor()
        master.threshold.value=-8;master.knee.value=7;master.ratio.value=5
        master.attack.value=.004;master.release.value=.2;master.connect(ctx.destination)
        for(const channel of ['music','speech','effects']){
          bus[channel]=ctx.createGain();bus[channel].connect(master)
        }
        this.apply()
        for(const name of ['gun','ratchet','ping','nima-pip','nima-bounce','nima-signal','lock','vent','pulse','coins'])this.load(name)
      }catch{return}
    }
    if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{})
    this.music(this.score||'march')
  }
  async load(name){
    if(!this.ctx)return null
    if(this.buffers.has(name))return this.buffers.get(name)
    if(this.loading.has(name))return this.loading.get(name)
    const job=fetch(files+name+'.mp3').then(r=>r.arrayBuffer()).then(a=>this.ctx.decodeAudioData(a)).then(b=>{
      this.buffers.set(name,b);return b
    }).catch(()=>null).finally(()=>this.loading.delete(name))
    this.loading.set(name,job)
    return job
  }
  apply(){
    if(!this.ctx)return
    for(const [bus,g] of Object.entries(this.bus)){
      const scale=bus==='music'?(this.duck?.28:.76):bus==='effects'?(this.duck?.51:.85):1
      const param=g.gain,t=this.ctx.currentTime
      param.cancelScheduledValues(t)
      param.setTargetAtTime(this.o.mute?0:scale*this.o[bus]/100,t,.045)
    }
  }
  async music(name){
    this.score=name
    if(!this.ctx||this.o.mute||this.current?.name===name||this.waiting===name)return
    this.waiting=name
    const buffer=await this.load(name)
    if(this.waiting===name)this.waiting=''
    if(!buffer||this.score!==name||this.current?.name===name)return
    const ctx=this.ctx,t=ctx.currentTime,old=this.current
    if(old){
      old.gain.gain.cancelScheduledValues(t)
      old.gain.gain.setTargetAtTime(0,t,.31)
      old.source.stop(t+1.65)
      if(old.name!==name && this.buffers.size>12)this.buffers.delete(old.name)
    }
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=buffer;source.loop=true
    source.connect(gain);gain.connect(this.bus.music)
    gain.gain.value=0;gain.gain.linearRampToValueAtTime(1,t+.75)
    source.start();this.current={source,gain,name}
  }
  play(buffer,channel,volume,rate=1,delay=0,pan=0){
    if(!buffer||!this.ctx||this.pageHidden||this.o.mute)return
    const c=this.ctx,source=c.createBufferSource(),g=c.createGain()
    source.buffer=buffer;source.playbackRate.value=rate
    g.gain.value=volume
    source.connect(g)
    if(pan && c.createStereoPanner){
      const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(this.bus[channel])
    }else g.connect(this.bus[channel])
    source.start(c.currentTime+delay)
    return source
  }
  async fx(name,level=.5,min=0,delay=0,pan=0,variance=.08){
    if(!this.ctx||this.o.mute||!this.o.effects||this.pageHidden||this.active.size>17)return
    const t=this.ctx.currentTime
    if(t-(this.last[name]??-10)<min)return
    this.last[name]=t
    const b=await this.load(name)
    if(!b||this.ctx.currentTime-t>.65)return
    const s=this.play(b,'effects',level,1+(Math.random()-.5)*variance,delay,pan)
    if(s){this.active.add(s);s.onended=()=>this.active.delete(s)}
  }
  async say(name,urgent=false){
    const v=voices[name]
    if(!v || (!urgent&&this.duck))return
    this.stopVoice()
    const token=++this.voiceToken
    this.duck=true;this.apply()
    const b=this.ctx&&!this.o.mute&&this.o.speech?await this.load(v.file):null
    if(token!==this.voiceToken || this.pageHidden)return
    if(this.o.captions)this.caption(v)
    this.line=this.play(b,'speech',.94)
    this.timer=setTimeout(()=>{if(token===this.voiceToken)this.stopVoice()},(v.duration+.45)*1000)
  }
  stopVoice(){
    clearTimeout(this.timer);this.voiceToken++
    try{this.line?.stop()}catch{}
    this.line=null;this.duck=false;this.caption(null);this.apply()
  }
  suspend(){
    this.pageHidden=true;this.stopVoice()
    if(this.ctx)this.ctx.suspend().catch(()=>{})
  }
  wake(){this.pageHidden=false}
  event(e){
    const pan=Math.sin(e.a*Math.PI/180)*.57
    switch(e.kind){
      case 1:
        if(e.power)this.fx('ping',.41,.08,.083*e.power,pan,.23)
        else {this.fx('gun',.51,.085,0,pan,.17);this.fx('punch',.34,.12,.027,pan,.26)}
        break
      case 2:this.fx('splash',.65,.15,.04,pan);break
      case 3:this.fx('lance',.42,.32,0,pan,.12);break
      case 4:this.fx('ratchet',.25,.15,0,pan,.3);break
      case 5:this.fx('chain',.39,.23,0,pan);break
      case 7:this.fx('shatter',.65,.11,.09,pan,.2);break
      case 8:this.fx('step',.36,.23,0,pan);break
      case 9:this.fx('coins',.58,.25,.05,pan);break
      case 11:this.fx('pulse',.71,.26);break
      case 12:this.fx('gun',.34,.3,.04,pan,.36);break
      case 13:this.fx('bell',.66);break
      case 14:this.fx('build',.65,.28);break
      case 16:this.fx('vent',.95,.7);break
      case 17:this.fx('lock',.6,.7);break
      case 18:this.fx('roar',.56,2);break
      case 20:this.fx('build',.68,.27);break
      case 21:this.fx('pip',.55);break
      case 26:this.fx('build',.74);break
      case 27:this.fx('chain',.44,.3,0,pan);break
      case 28:if(e.detail)this.fx('bell',.64);break
      case 29:this.fx('ping',.89,.17,0,pan);this.fx('punch',.6,.18,.07,pan);break
      case 30:this.fx('bell',.77,.1,0,pan);break
      case 31:this.fx('lance',.72,.1,0,pan);this.fx('build',.68,.1,.18);break
      case 32:this.fx('roar',.52,.3);break
    }
  }
}
