import { radius, high, starPoint, rescuePoint, marker } from './actors.js'
const padKeys={A:'LB',D:'RB',V:'X',Space:'A',R:'Y',F:'B',H:'R3'}
const bindings={Escape:'pause',KeyP:'pause',KeyV:'use:2',Space:'use:3',KeyR:'use:4',KeyF:'forge',KeyH:'helm',KeyM:'mute',KeyG:'chart',Enter:'start'}
const left=['KeyA','ArrowLeft'],right=['KeyD','ArrowRight']
const $=id=>document.getElementById(id)
const targets=el=>[...el.querySelectorAll('button:not(:disabled), input:not(:disabled), a[href]')].filter(c=>c.getClientRects().length&&!c.inert)
const isText=el=>el?.matches('input[type=text],textarea')
function center(el){
  const r=el.getBoundingClientRect()
  return [r.left+r.width/2,r.top+r.height/2]
}
function focus(el){
  if(!el)return
  el.focus({preventScroll:true})
  el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
}
export class Input{
  constructor(app){
    this.app=app;this.held=new Set();this.pointing=null;this.spin=0;this.padTurn=0;this.scrollTimer=0
    this.gamepad=null;this.prev=[];this.repeat=[];this.padAt=0
    const main=$('app')
    this.device(matchMedia('(pointer:coarse)').matches?'touch':'keys')
    main.addEventListener('pointerdown',e=>{
      if(e.button!==0)return
      this.device(e.pointerType==='touch'?'touch':'keys')
      app.sound.unlock()
      this.down(e)
    })
    main.addEventListener('pointermove',e=>{if(e.pointerId===this.pointing)this.aim(e)})
    main.addEventListener('pointerup',e=>this.release(e))
    main.addEventListener('pointercancel',e=>this.release(e))
    main.addEventListener('contextmenu',e=>{if(!isText(e.target))e.preventDefault()})
    main.addEventListener('click',e=>{
      const b=e.target.closest('button[data-do]')
      if(b && !(b.dataset.turn && e.detail))app.do(b.dataset.do)
      // Pointer and key controls can be interleaved. A click on Vent must
      // not leave Space bound to that button instead of the pulse.
      if(b&&e.detail&&!app.modal&&document.activeElement===b)b.blur()
    })
    main.addEventListener('input',e=>{
      const k=e.target.dataset.volume
      if(k){
        e.target.nextElementSibling.value=e.target.value
        app.o[k]=+e.target.value
        app.commitOptions()
      }
    })
    window.addEventListener('keydown',e=>this.keys(e))
    window.addEventListener('keyup',e=>this.held.delete(e.code))
    window.addEventListener('blur',()=>this.reset())
    window.addEventListener('gamepadconnected',({gamepad:g})=>{
      if(g.mapping==='standard')this.connect(g)
    })
    window.addEventListener('gamepaddisconnected',({gamepad:g})=>this.disconnect(g.index))
  }
  device(name){
    if(this.source===name)return
    this.source=name
    $('app').classList.toggle('touch',name==='touch')
    $('app').classList.toggle('pad',name==='pad')
    this.prompts()
  }
  prompts(){
    const pad=this.source==='pad'
    for(const k of document.querySelectorAll('kbd[data-code]'))k.textContent=pad?padKeys[k.dataset.code]||k.dataset.code:k.dataset.code
    const start=$('start-tip')
    start.textContent=pad?'A to begin · Left stick to aim · LB / RB to turn':'Tap a swarm to aim · Cannons fire on their own'
    $('begin').querySelector('span').textContent=pad?'A · Begin crossing':'Begin crossing'
    $('hud-pause').ariaLabel=pad?'Start · Pause and settings':'Pause and settings'
  }
  reset(){
    this.held.clear();this.pointing=null;this.pressed=null;this.spin=0;this.padTurn=0
  }
  get turn(){
    return this.padTurn||this.spin||(Number(right.some(k=>this.held.has(k)))-Number(left.some(k=>this.held.has(k))))
  }
  down(e){
    const a=this.app
    if(a.modal)return
    if(e.target===a.scene.canvas){
      this.pointing=e.pointerId
      e.target.setPointerCapture(e.pointerId)
      this.aim(e)
    }else {
      const b=e.target.closest('[data-turn]')
      if(b){
        this.pressed=e.pointerId
        b.setPointerCapture(e.pointerId)
        this.spin=Number(b.dataset.turn)
        a.do('spin:'+this.spin)
      }
    }
  }
  release(e){
    if(e.pointerId===this.pressed){this.spin=0;this.pressed=null}
    if(e.pointerId===this.pointing)this.pointing=null
  }
  aim(e){
    const a=this.app,{scene:s,g:{w}}=a
    if(a.modal)return
    const x=e.clientX,y=e.clientY
    if(!a.started)a.start()
    if(Math.hypot(x-s.cx,y-s.cy)<24)return
    let deg=s.angle(x,y)
    let distance=36
    if(w.chase){
      const [sx,sy]=starPoint(s,w.beacon)
      if(Math.hypot(x-sx,y-sy)<(a.o.aimAssist?58:32)){a.aim(w.beacon);return}
    }
    if(w.warning){
      const [sx,sy]=marker(s,w.gust,radius(706))
      if(Math.hypot(x-sx,y-sy)<(a.o.aimAssist?49:24)){a.aim(w.gust);return}
    }
    // Correct for the visible height of tall enemies. This also makes the
    // lit SOS badge itself a direct target on a small display.
    for(const list of [w.units,w.signals])for(const t of list){
      if(!t.kind)continue
      const rad=t.a*Math.PI/180,isSignal=list===w.signals
      if(isSignal&&t.kind>1){
        const [sx,sy]=rescuePoint(s,t)
        if(Math.hypot(x-sx,y-sy)<Math.max(24,31*s.ratio+4)){a.aim(t.a);return}
      }
      const dx=x-(s.cx+Math.sin(rad)*radius(t.r)*s.ratio)
      const dy=y-(s.cy-Math.cos(rad)*radius(t.r)*s.sin*s.stretch*s.ratio)
      const d=Math.hypot(dx,dy+(isSignal?76:high(t.kind,s.time,t.serial))*s.ratio*s.cos)
      const threshold=(isSignal?40:30)+(a.o.aimAssist?38:0)
      if(d<threshold&&d<threshold*distance/36){distance=d*36/threshold;deg=t.a}
    }
    a.aim(deg)
  }
  keys(e){
    const a=this.app,code=e.code
    if(e.metaKey||e.altKey||e.ctrlKey)return
    this.device('keys')
    a.sound.unlock()
    if(isText(e.target)&&!['Escape','Tab','Enter'].includes(code))return
    if(a.lens.active){
      if(code==='KeyC'||a.lens.clean&&code!=='Escape'){
        e.preventDefault()
        if(!e.repeat)a.lens.hide(!a.lens.clean)
        return
      }
      const change={KeyW:'rise',KeyA:'left',KeyS:'lower',KeyD:'right',Minus:'far',Equal:'near'}[code]
      if(change){e.preventDefault();a.lens.command(change);return}
    }
    if(code==='Tab'&&a.modal){
      e.preventDefault();this.advance(e.shiftKey?-1:1);return
    }
    if(a.modal){
      if(code==='Escape'||code==='KeyP'||code==='KeyF'&&a.modal==='forge'){
        e.preventDefault()
        if(!e.repeat)a.do('back')
      }else if(code==='Enter'&&isText(e.target)){
        e.preventDefault();if(!e.repeat)a.do('new')
      }else if(code.startsWith('Arrow')&&!e.target.matches('input[type=range]')){
        e.preventDefault();this.move(code.slice(5))
      }else if(code==='KeyF'&&['camp','pause','resume','failed'].includes(a.modal)&&!e.repeat)a.do('forge')
      else if((code==='Space'||code==='Enter')&&e.repeat)e.preventDefault()
      return
    }
    if(code==='Tab')return
    if((e.target.matches('button,a') && e.target.matches(':focus-visible'))&&(code==='Enter'||code==='Space')){
      if(e.repeat)e.preventDefault()
      return
    }
    if(left.includes(code)||right.includes(code)){
      e.preventDefault()
      if(!e.repeat){this.held.add(code);a.do('spin:'+(left.includes(code)?-1:1))}
    }else if(bindings[code]){
      e.preventDefault()
      if(!e.repeat)a.do(bindings[code])
    }
  }
  advance(dir){
    const all=targets($('veil')),i=all.indexOf(document.activeElement)
    if(!all.length)return
    focus(all[(i<0?dir<0?all.length-1:0:(i+dir+all.length)%all.length)])
  }
  move(dir){
    const active=document.activeElement
    if(active.matches('input[type=range]') && (dir==='Left'||dir==='Right')){
      active.value=+active.value+(dir==='Left'?-5:5)
      active.dispatchEvent(new Event('input',{bubbles:true}))
      return
    }
    const all=targets($('veil'))
    if(!all.includes(active)){focus(all[0]);return}
    const [cx,cy]=center(active),h=dir==='Left'||dir==='Right',sign=dir==='Left'||dir==='Up'?-1:1
    let best,score=Infinity
    for(const entry of all){
      if(entry===active)continue
      const [x,y]=center(entry)
      const main=(h?x-cx:y-cy)*sign,cross=Math.abs(h?cy-y:cx-x)
      if(main<5)continue
      const cost=main+cross*1.85+cross*cross/Math.max(12,main)*.38
      if(cost<score){score=cost;best=entry}
    }
    if(best)focus(best)
    else this.advance(sign)
  }
  hint(str){
    const el=$('controller')
    el.textContent=str;el.hidden=false
    clearTimeout(this.hintTimer);this.hintTimer=setTimeout(()=>el.hidden=true,4100)
  }
  connect(g){
    this.gamepad=g.index
    this.hint('Controller · A confirm · B back · D-pad navigate')
    this.device('pad')
    this.prev=[];this.repeat=[]
  }
  disconnect(index){
    if(this.gamepad!==index)return
    const active=this.source==='pad'
    this.gamepad=null;this.prev=[];this.repeat=[];this.padTurn=0
    if(active){
      this.device('keys')
      this.app.pause()
      this.hint('Controller disconnected · Use keys, touch or reconnect')
    }
  }
  poll(at){
    if(document.hidden||!navigator.getGamepads)return
    if(this.gamepad===null && at<this.padAt)return
    this.padAt=at+350
    let pads
    try{pads=navigator.getGamepads()}catch{return}
    if(this.gamepad===null){
      const g=[...pads].find(p=>p?.connected&&p.mapping==='standard')
      if(!g)return
      this.connect(g)
    }
    const pad=pads[this.gamepad]
    if(!pad?.connected){this.disconnect(this.gamepad);return}
    const a=this.app,{axes,buttons}=pad,x=axes[0]||0,y=axes[1]||0
    const b=buttons.map(v=>v?.pressed||v?.value>.57)
    if(a.modal){
      b[12]||=y<-.62;b[13]||=y>.62;b[14]||=x<-.62;b[15]||=x>.62
    }
    const hit=i=>b[i]&&!this.prev[i]
    const stick=Math.hypot(x,y)>.39
    if(stick||b.some((_,i)=>hit(i))){this.device('pad');a.sound.unlock()}
    this.padTurn=0
    if(a.lens.active&&(hit(2)||a.lens.clean&&(b.some((_,i)=>hit(i))||stick))){
      if(hit(1)||hit(9))a.do('back')
      else a.lens.hide(!a.lens.clean)
    }else if(hit(9)){
      if(a.modal)a.do('back')
      else a.do('pause')
    }else if(a.modal){
      if(hit(1))a.do('back')
      else if(hit(0)){
        if($('veil').contains(document.activeElement)&&document.activeElement.matches('button,a'))document.activeElement.click()
        else this.advance(1)
      }else {
        for(const i of [12,13,14,15,4,5]){
          if(b[i]&&(hit(i)||at>this.repeat[i])){
            if(i<6)this.advance(i===4?-1:1)
            else this.move(['Up','Down','Left','Right'][i-12])
            this.repeat[i]=at+(hit(i)?380:145)
            break
          }
        }
      }
    }else if(hit(1))a.do('forge')
    else if(hit(8))a.do('chart')
    else if(!a.started && hit(0))a.do('start')
    else{
      this.padTurn=Number(!!(b[5]||b[15]))-Number(!!(b[4]||b[14]))
      if(this.padTurn&&!a.started)a.start()
      if(stick&&!this.padTurn)a.aim(Math.round(Math.atan2(x,-y)*180/Math.PI+360)%360)
      for(const [i,action] of [[0,'use:3'],[2,'use:2'],[3,'use:4'],[11,'helm']])if(hit(i))a.do(action)
    }
    this.prev=b
  }
}
