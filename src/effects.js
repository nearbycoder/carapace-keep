import { T, PI, TAU, DEG, random, clamp, mix, smooth, V } from './model.js'
import { spot, high, radius, starPoint, rescuePoint, marker } from './actors.js'
import { carriage } from './procession.js'
import { OFFSETS } from './pip.js'

const {sin,cos,abs}=Math
const gold='#ffcc4b',cream='#fff2bc',jade='#5bffcb',ink='#261c35',red='#ef442b'
const scalar=(ctx,s)=>Math.max(1,s)
const circle=(c,x,y,r,fill,stroke,l=1)=>{
  c.beginPath();c.arc(x,y,Math.max(.01,r),0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}
}
function polygon(c,arr,fill,stroke,l=1){
  c.beginPath();arr.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=l;c.strokeStyle=stroke;c.stroke()}
}
function stroke(c,x,y,x2,y2,color,width){
  c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
function glow(c,x,y,r,color,alpha=1){
  if(r<.1||alpha<=0)return
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color+'00')
  const a=c.globalAlpha;c.globalAlpha=a*alpha
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=a
}
function flare(c,x,y,r,color){
  c.save();c.translate(x,y);c.rotate(.25)
  polygon(c,[[0,-r],[r*.18,-r*.15],[r*.74,0],[r*.16,r*.16],[0,r],[-r*.16,r*.16],[-r*.74,0],[-r*.16,-r*.16]],color)
  c.restore()
}

export class Sight {
  constructor(scene,game,lite){
    this.game=game
    const surface=document.createElement('canvas')
    surface.width=surface.height=lite?768:1536
    const map=this.map=new T.CanvasTexture(surface)
    map.colorSpace=T.SRGBColorSpace
    const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false})
    const plane=this.plane=new T.Mesh(new T.PlaneGeometry(1920,1920),mat)
    plane.rotation.x=-PI/2
    this.ground=new T.Group();this.ground.add(plane);this.ground.position.y=6
    scene.add(this.ground)
  }
  update(w,stretch,o){
    this.ground.scale.z=stretch
    this.plane.rotation.order='YXZ'
    this.plane.rotation.y=-w.bearing*DEG
    const angle=this.game.stat(4)
    const small=stretch>1.12||o.lite
    const key=angle+'-'+Array.from(w.guns,g=>g.kind).join('')+'-'+o.contrast+'-'+o.arcs+'-'+small
    this.ground.visible=w.phase===0
    if(key===this.key)return
    this.key=key
    const surface=this.map.image,c=surface.getContext('2d'),k=surface.width/1920
    c.setTransform(k,0,0,k,surface.width/2,surface.height/2)
    c.clearRect(-960,-960,1920,1920)
    const band=(r,a,b,width,tint,pattern=[])=>{
      c.beginPath();c.setLineDash(pattern);c.arc(0,0,r,a-PI/2,b-PI/2)
      c.strokeStyle=tint;c.lineWidth=width;c.stroke();c.setLineDash([])
    }
    const strength=o.contrast?1:.92
    c.globalAlpha=strength
    band(380,0,TAU,2,'#723d36aa',[17,8])
    band(385,0,TAU,2,'#fff6bdca',[17,8])
    for(let i=0;i<72;i++){
      c.rotate(PI/36)
      if(i%9===8)polygon(c,[[0,-369],[-6,-383],[0,-397],[6,-383]],'#fff0bc','#966033',1.8)
      else stroke(c,0,-377,0,-(i%3===2?394:388),'#76382d99',2.3)
    }
    for(let i=7;i>=0;i--){
      const kind=w.guns[i].kind
      if(!kind)continue
      c.save();c.rotate(OFFSETS[i]*DEG)
      const arch=angle*DEG,end=radius(895),hot=i===0
      const tint=['',gold,'#75ff9a','#5cefff','#f78c98'][kind]
      if(!hot){
        if(o.arcs!==false){
          band(404,-arch,arch,10,'#411f337e')
          band(404,-arch,arch,6,tint+'de')
        }
        c.restore();continue
      }
      c.globalAlpha=1
      const bg=c.createRadialGradient(0,0,317,0,0,end)
      bg.addColorStop(0,tint+'08');bg.addColorStop(.25,tint+'7a');bg.addColorStop(.76,tint+'39');bg.addColorStop(1,tint+'22')
      c.beginPath();c.arc(0,0,end,-PI/2-arch,-PI/2+arch);c.arc(0,0,340,-PI/2+arch,-PI/2-arch,true);c.closePath()
      c.fillStyle=bg;c.fill()
      for(const s of [-1,1]){
        const a=arch*s
        stroke(c,342*sin(a),-342*cos(a),end*sin(a),-end*cos(a),o.contrast?'#271127':'#53222dcc',small?13:8)
        stroke(c,340*sin(a),-340*cos(a),end*sin(a),-end*cos(a),'#fff2b6',small?5:3.5)
        c.save();c.rotate(a)
        polygon(c,[[0,-end-11],[11,-end],[0,-end+11],[-11,-end]],tint,ink,small?5:3)
        c.restore()
      }
      band(end,-arch,arch,small?13:8,o.contrast?'#271127':'#562133c9',[20,8])
      band(end,-arch,arch,small?6:3.5,'#fff2b6',[20,8])
      // The central 36 degrees are the manual focus bonus.
      band(end-14,-18*DEG,18*DEG,small?13:9,'#8a4123cc')
      band(end-14,-18*DEG,18*DEG,small?8:5,tint)
      band(384,-arch,arch,10,'#ab562f');band(384,-arch,arch,6,'#ffcd43')
      band(390,-arch,arch,3,'#fff1aa')
      c.setLineDash([8,10]);stroke(c,0,-450,0,-end,'#fff8c8d0',3);c.setLineDash([])

      c.restore()
    }
    this.map.needsUpdate=true
  }
}

export class Effects {
  constructor(view){
    this.view=view;this.particles=[];this.events=[];this.prints=[];this.rng=random(77249);this.shake=0
    this.wind=Array.from({length:110},()=>[this.rng(),this.rng(),this.rng(),this.rng()])
  }
  project(x,y,z){
    const v=this.view
    return [v.cx+x*v.ratio,v.cy+(z*v.sin-y*v.cos)*v.ratio]
  }
  pos(a,r,h=0){return this.project(...spot(a,r,h,this.view.stretch))}
  land(x,z){
    const v=this.view
    if(v.options.reduced||v.game.w.phase!==0)return
    this.prints.push({x,z,d:v.travel})
    this.spray(this.project(x,10,z),7,'#fff2c7',.68,0,2)
  }
  spray([x,y],n,color,life=.52,delay=0,kind=0){
    const {view:v,rng}=this
    if(v.options.reduced)n=Math.ceil(n*.28)
    if(v.options.lite)n=Math.ceil(n*.6)
    const k=v.ratio
    for(let i=0;i<n;i++){
      if(this.particles.length>560)break
      const a=rng()*TAU,f=rng()*k
      const speed=kind===2?112:kind===1?186:350
      this.particles.push({x,y,age:-delay,life:life*(.4+rng()*.7),vx:cos(a)*f*speed+(kind===2?35*k:0),vy:sin(a)*f*speed-76*k,
        angle:a,size:(kind===2?18+rng()*29:kind===1?9+rng()*13:3+rng()*7)*k,color,kind})
    }
  }
  event(e){
    const v=this.view, o=v.options,k=e.kind
    if(k===7){
      const giant=e.detail===9
      const xy=this.pos(e.a,e.r,34)
      this.spray(xy,giant?45:8,gold,.6,.106,0)
      this.spray(xy,giant?24:4,e.detail===12?'#ff844e':'#a22c38',.59,.128,1)
      this.spray(xy,giant?32:6,'#ffe1ac',.69,.12,2)
      if(giant)this.shake=8
    }
    if(k===12 || k===5 || k===8 || k===14 || k===29){
      const xy=this.pos(e.a,e.r,41)
      this.spray(xy,k===12?16:7,k===14||k===29?jade:k===8?red:gold,.6,.03)
      if(k===8)this.shake=Math.max(this.shake,4)
    }
    if(k===1&&e.power===0||k===2||k===3){
      const start=this.project(sin(e.a*DEG)*248,272,-cos(e.a*DEG)*248)
      this.spray(start,8,k===2?jade:k===3?'#8befff':'#ffd772',.28)
    }
    const length=[0,.39,.57,.28,.56,.34,.78,.6,.59,.65,.8,.74,.52,1.45,1.12,1,.86,.5,1,.44,.74,1,.45,.32,1.1,0,0,1,.75][k]??.4
    if(length===0 || k===6 && !o.numbers)return
    if(k===6){
      // A volley can land half a dozen hits on a single joint in the
      // same instant. Show their sum, preserving distinct targets.
      const last=this.events.find(hit=>hit.kind===6&&hit.b===e.b&&hit.age<.1)
      if(last){last.power+=e.power;return}
      if(this.events.length>60)return
    }
    this.events.push({...e,car:k===14?v.game.w.saved-1:0,age:-(k===1?e.power*.102:k===6||k===7?.11:0),length,drift:this.rng()-.5})
  }
  clear(){this.events.length=0;this.particles.length=0;this.prints.length=0;this.shake=0}
  draw(dt){
    const v=this.view,c=v.ctx
    if(!c)return
    const {width:w,height:h,game:{w:world},ratio:k,time:t,options:o}=v
    c.clearRect(0,0,w,h)
    c.save()
    c.lineJoin='round';c.lineCap='round'
    const grade=c.createRadialGradient(w*.5,h*.47,Math.min(w,h)*.3,w*.5,h*.47,Math.max(w,h)*.62)
    grade.addColorStop(0,'#24062500');grade.addColorStop(.72,'#27042410');grade.addColorStop(1,'#37082062')
    c.fillStyle=grade;c.fillRect(0,0,w,h)
    const fog=c.createLinearGradient(0,0,0,h*.27)
    const mist=world.watch?'#8363c5':world.biome===2?'#ffcbe3':world.biome===3?'#ffbd8e':'#fff1c5'
    fog.addColorStop(0,mist+'99');fog.addColorStop(1,mist+'00')
    c.fillStyle=fog;c.fillRect(0,0,w,h*.27)
    if(world.watch){
      c.save()
      for(const [a,b,d,u] of this.wind){
        const x=((a+1+(o.reduced?0:t*.006*d))%1)*w,y=b*h
        c.globalAlpha=.34+.28*(o.reduced?.5:sin(t*1.45+d*74))
        if(u>.84)flare(c,x,y,3+d*4,'#ffebaa')
        else circle(c,x,y,.7+u,cream)
      }
      c.restore()
    }
    if(!o.reduced){
      c.save()
      for(const [a,b,d,u] of this.wind){
        const x=((a+t*(.014+d*.02))%1)*w,y=((b+2-t*.006+sin(3*u+t*.34)*.016)%1)*h
        const m=(1+d*2)*Math.max(.6,k)
        c.globalAlpha=.35+sin(t*2+u*41)*.16
        if(world.biome===3)flare(c,x,y,m*1.6,'#fff15b')
        else stroke(c,x,y,x+m*(d>.91?17:2.2),y-m*(d>.91?5:1),cream,m)
      }
      c.restore()
    }
    this.prints=this.prints.filter(p=>{
      const d=v.travel-p.d
      if(d>535)return false
      const [x,y]=this.project(p.x+d*.559,3,p.z-d*.829)
      c.save();c.translate(x,y);c.rotate(.48);c.globalAlpha=clamp(d/18)*.33*(1-d/535)
      for(const s of [-1,1]){
        c.beginPath();c.ellipse(s*6*k,0,5*k,15*k,s*.27,0,TAU)
        c.fillStyle='#9b4726';c.fill()
      }
      c.restore();return true
    })
    this.events=this.events.filter(e=>{
      e.age+=dt
      if(e.age>e.length)return false
      if(e.age>=0)this.paint(c,e)
      return true
    })
    this.markers(c,world,t)
    this.particles=this.particles.filter(p=>{
      p.age+=dt
      if(p.age>p.life)return false
      if(p.age<0)return true
      const age=p.age,a=age/p.life
      const x=p.x+p.vx*age,y=p.y+p.vy*age+(p.kind===2?0:235*k*age*age)
      c.save();c.globalAlpha=(1-a*a)*(p.kind===2?.25:1)
      if(p.kind===2)glow(c,x,y,p.size*(.4+a),p.color)
      else if(p.kind===1){
        c.translate(x,y);c.rotate(p.angle+age*9)
        const r=p.size*(1-a*.58)
        polygon(c,[[-r*.6,0],[r*.2,-r*.55],[r*.63,.1*r],[0,.8*r]],p.color,ink,.6)
      }else flare(c,x,y,Math.max(1,p.size*(1-a*.6)),p.color)
      c.restore()
      return true
    })
    if(world.chase)this.star(c,world)
    this.shake=Math.max(0,this.shake-dt*29)
    if(!o.flashes&&!o.reduced && this.shake>0){
      v.canvas.style.transform='translate('+Math.round(sin(t*68)*this.shake)+'px,'+Math.round(cos(t*76)*this.shake)+'px) scale(1.015)'
    }else if(v.canvas.style.transform)v.canvas.style.transform=''
    c.restore()
  }
  text(c,x,y,label,color=cream,sz=14){
    c.font='700 '+sz+'px "Barlow", sans-serif';c.textAlign='center';c.lineWidth=3.5;c.strokeStyle=ink;c.fillStyle=color
    c.strokeText(label,x,y);c.fillText(label,x,y)
  }
  star(c,w){
    const v=this.view,g=v.game,sign=g.stat(47)
    const [x,y]=starPoint(v,w.beacon),on=g.stat(46)
    const tint=on?jade:'#ffdc83'
    const r=clamp(v.ratio*32,18,28)
    c.save()
    const a=w.beacon*DEG
    const direction=Math.atan2(sin(a)*sign*v.stretch*v.sin,cos(a)*sign)
    for(let i=9;i>0;i--){
      const [a,b]=starPoint(v,w.beacon-sign*i*3)
      c.globalAlpha=(10-i)*.08
      glow(c,a,b,r,tint,.57);circle(c,a,b,r*(10-i)*.051,tint)
    }
    c.globalAlpha=1
    // Lower dots show catches this crossing. The outer dial shows time left.
    glow(c,x,y,r*2.9,tint,.82)
    circle(c,x,y,r,'#301e56',ink,8)
    circle(c,x,y,r,null,'#8f69bc',3)
    c.beginPath();c.arc(x,y,r,-PI/2,TAU*w.chase/240-PI/2)
    c.strokeStyle=cream;c.lineWidth=3;c.stroke()
    c.beginPath();c.arc(x,y,r-4,-PI/2,TAU*w.lit/g.stat(30)-PI/2)
    c.strokeStyle=jade;c.lineWidth=4;c.stroke()
    flare(c,x,y,r*.76,tint)
    for(let i=-1;i<=1;i++)circle(c,x+i*11,y+r+10,4,w.stars>i+1?jade:ink,cream,1.25)
    c.translate(x,y);c.rotate(direction);c.translate(r+9,0)
    polygon(c,[[0,-7],[10,0],[0,7]],tint,ink,2.5)
    c.restore()
  }
  markers(c,w,t){
    const v=this.view,k=v.ratio,o=v.options
    if(w.phase!==0)return
    const base=clamp(k,.36,.88)
    if(w.shield>0){
      c.save();c.globalAlpha=.36+.12*sin(t*3);c.beginPath()
      c.ellipse(v.cx,v.cy-k*64,k*346,k*270,0,0,TAU)
      c.strokeStyle=jade;c.lineWidth=2;c.stroke();c.restore()
    }
    // Keep the flagship readable behind the tall city and in portrait.
    // The screen-space medallion is aligned to the ground projection.
    {
      const a=w.bearing*DEG,behind=Math.max(0,cos(a))
      const [x,y]=this.pos(w.bearing,346+262*behind**3,0)
      const csize=clamp(k*1.54,.69,1.3)
      c.save();c.translate(x,y)
      c.rotate(Math.atan2(sin(a),cos(a)*v.sin*v.stretch))
      c.scale(csize,csize)
      if(w.surge>0)glow(c,0,0,34,'#74ffed',.91)
      polygon(c,[[-14,10],[0,-18],[14,10],[0,5]],w.surge?jade:'#ffb41c',ink,3.5)
      polygon(c,[[-8,5],[0,-11],[8,5],[0,1]],cream)
      if(w.manual>0)stroke(c,0,-22,0,-36,cream,2)
      c.restore()
    }
    if(w.manual>0&&Math.abs(((w.bearing-w.aim+540)%360)-180)>4){
      const [x,y]=this.pos(w.aim,650,0)
      circle(c,x,y,14,null,ink,3);circle(c,x,y,14,null,cream,1.7)
      flare(c,x,y,9,cream)
    }
    if(w.warning>0){
      const a=w.gust,done=w.wings>0||abs(((w.bearing-a+540)%360)-180)<=v.game.stat(14)
      const color=done?jade:'#ff5f37'
      const [x,y]=marker(v,a,radius(706))
      c.save()
      for(let i=0;i<5;i++){
        const dist=435+((i*100+w.warning*4)%500)
        const [x1,y1]=this.pos(a-6,dist),[x2,y2]=this.pos(a+6,dist),[x3,y3]=this.pos(a,dist-66)
        c.globalAlpha=.75;stroke(c,x1,y1,x3,y3,ink,5);stroke(c,x2,y2,x3,y3,ink,5)
        stroke(c,x1,y1,x3,y3,color,3);stroke(c,x2,y2,x3,y3,color,3)
      }
      c.restore()
      circle(c,x,y,16,ink,color,2)
      this.text(c,x,y+5,done?'✓':Math.ceil(w.warning/30),color,16)
    }
    for(const u of w.units){
      if(!u.kind)continue
      const [x,y]=this.pos(u.a,u.r,high(u.kind,t,u.serial))
      const boss=u.kind===9,joint=u.kind===10
      const top=y-(boss?145:joint?56:46)*base
      const marked=!!(u.stun || u.wet || u.burn || u.mark)
      if(u.hp<u.life||boss||joint||marked||o.contrast){
        const len=clamp((boss?118:joint?70:48)*base,17,100)
        const color=u.wet?jade:u.burn?'#ffab27':u.mark?'#f98bfa':joint?'#ffd859':'#ff553d'
        c.fillStyle=ink;c.fillRect(x-len/2-1,top-2,len+2,boss?7:5)
        c.fillStyle=color;c.fillRect(x-len/2,top-1,len*u.hp/u.life,boss?5:3)
        if(u.stun>0)flare(c,x,top-6,5,gold)
        else if(u.burn>0)glow(c,x,y,24,'#ff8222',.58)
      }
      const heavy=([4,8,9,10,12].includes(u.kind))
      if(heavy&&u.clock<=30&&u.r<=735||u.kind===12){
        const steered=w.manual>30&&abs(((w.bearing-u.a+540)%360)-180)<=(w.mode===1?28:18)
        const covered=steered||w.wings>69
        const color=covered?jade:'#ff5126'
        const r=(boss?93:joint?62:48)*base
        const f=clamp(1-u.clock/(u.kind===12?12:30))
        circle(c,x,y,r,null,'#451531aa',4.3)
        circle(c,x,y,r,null,color,1.25)
        c.beginPath();c.arc(x,y,r,-PI*.5,TAU*f-PI*.5)
        c.strokeStyle=color;c.lineWidth=3.6;c.stroke()
        this.text(c,x+r*.84,top-4,covered?'✓':'!',covered?jade:cream,17)
      }
    }
    for(const f of w.signals){
      if(f.kind<2)continue
      const [x,y]=rescuePoint(v,f)
      const size=Math.max(17,31*base),fill=f.fill/(f.kind===3&&w.tech[15]&&w.mode!==1?10:20)
      const left=v.game.stat(23)-f.age
      const color=left<90?'#ffac6d':jade
      glow(c,x,y,size*2.5,color,.56)
      circle(c,x,y,size,'#15424a',cream,2.3)
      c.beginPath();c.arc(x,y,size+3,-PI*.5,TAU*clamp(fill)-PI*.5);c.strokeStyle=jade;c.lineWidth=4;c.stroke()
      stroke(c,x,y-size*.55,x,y+size*.55,color,3)
      stroke(c,x-size*.54,y,x+size*.54,y,color,3)
      this.text(c,x,y-size-9,'SOS  '+Math.ceil(left/30),cream,14)
    }
    const [sx,sy]=this.project(-14,325,50)
    glow(c,sx,sy,55*k,jade,.36+.21*sin(t*4))
    if(w.wings>0){
      const a=Math.min(1,w.wings/30,(91-w.wings)/15)
      for(let i=0;i<15;i++){
        const x=v.cx+sin(i*17.8)*k*394,y=v.cy+cos(i*7.4)*139*k-k*((t*200+i*23)%130)
        c.save();c.globalAlpha=a*.71;flare(c,x,y,(i%4+3)*k*2,jade);c.restore()
      }
    }
  }
  paint(c,e){
    const v=this.view,{ratio:k,options:o}=v
    const p=e.age/e.length, n=e.kind, f=clamp((1-p)*3), q=clamp(k,.39,1.1)
    const [x,y]=this.pos(e.a,e.r,n===7?32:58)
    const tiny=v.width<600
    const [u,b]=n===6?[0,0]:this.pos(e.b,e.s,35)
    const ring=(x,y,r,color,alpha=1,width=4,stretch=1)=>{
      c.save();c.globalAlpha*=clamp(alpha);c.beginPath()
      c.ellipse(x,y,r*k,r*k*v.sin*stretch,0,0,TAU);c.strokeStyle=color;c.lineWidth=Math.max(.75,width*q);c.stroke();c.restore()
    }
    c.save();c.globalAlpha=f
    if(n===1||n===2||n===4||n===19||n===23){
      const rebound=n===1&&e.power>0,enemy=n===19,bee=n===4
      const start=rebound||enemy||n===23?[x,y]:this.project(sin(e.a*DEG)*239,266,-cos(e.a*DEG)*239)
      const end=enemy?this.project(sin(e.a*DEG)*220,167,-cos(e.a*DEG)*220):[u,b]
      const color=enemy?'#ff4925':n===2?jade:bee?'#ffab43':rebound?'#ff8b22':'#ffb52f'
      const time=clamp(p*(n===2||bee?1.5:2.7))
      const at=r=>[mix(start[0],end[0],r)+(bee?sin(r*10)*k*32:0),
        mix(start[1],end[1],r)-sin(r*PI)*k*(n===2?123:bee?80:rebound?24:36)]
      c.save()
      c.globalAlpha=(1-p)*.88
      c.beginPath()
      for(let i=0;i<18;i++)c.lineTo(...at(time*i/17))
      c.lineWidth=8*q;c.strokeStyle=color;c.stroke()
      c.lineWidth=3*q;c.strokeStyle=cream;c.stroke()
      c.restore()
      const [px,py]=at(time)
      if(!o.flashes)glow(c,px,py,41*q,color,.84*f)
      if(time<1){
        circle(c,px,py,(bee?7:9)*q,ink,color,2.8*q)
        circle(c,px-1.5,py-2,3*q,cream)
      }else if(n===2)ring(u,b,e.detail*.64*smooth((p-.6)*3),jade,(1-p)*3,6)
      else flare(c,px,py,24*q*f,cream)
      if(p<.37&&!rebound&&!o.flashes)flare(c,...start,(1-p/.37)*43*q,cream)
    }else if(n===3){
      const start=this.project(sin(e.a*DEG)*235,284,-cos(e.a*DEG)*235)
      const col='#68feff'
      c.globalAlpha=(1-p)*.42;stroke(c,...start,u,b,col,36*q)
      c.globalAlpha=f;stroke(c,...start,u,b,col,(1-p)*17*q+.2);stroke(c,...start,u,b,'#fffceb',5*q)
      flare(c,...start,45*q*f,col)
    }else if(n===6&&o.numbers&&!e.hidden){
      if(e.ox===undefined){
        const origin=x+e.drift*24,top=y-q*58
        const width=tiny?24:31,height=tiny?15:18
        const taken=this.events.filter(h=>h!==e&&h.kind===6&&h.ox!==undefined&&!h.hidden&&h.age<h.length*.87)
        for(const [col,row] of [[0,0],[1,0],[-1,0],[0,-1],[1,-1],[-1,-1]]){
          const tx=clamp(origin+width*col,14,v.width-14),ty=top+height*row
          if(taken.every(h=>abs(h.ox-tx)>=width||abs(h.oy-ty)>=height)){
            e.ox=tx;e.oy=ty;break
          }
        }
        if(e.ox===undefined)e.hidden=true
      }
      if(!e.hidden)this.text(c,e.ox,e.oy-q*82*p,String(e.power),e.detail===9?'#ffa861':cream,tiny?12:15)
    }else if(n===7){
      ring(x,y,91*smooth(p),cream,1-p,4)
      if(e.detail===9)ring(x,y,230*smooth(p),gold,1-p,8)
    }else if(n===8){
      this.text(c,x,y-25*p,'−'+e.power,e.detail===e.power?jade:'#ff9b76',17)
      if(!o.flashes)glow(c,x,y,70*q,red,.7*f)
    }else if(n===9){
      const a=smooth(p),b=this.project(0,262,0),dx=mix(x,b[0],a),dy=mix(y,b[1],a)-57*sin(p*PI)
      if(!o.reduced)flare(c,dx,dy,10*q,gold)
      if(o.numbers&&e.power>1)this.text(c,x,y-19-p*38,'+'+e.power,gold,13)
    }else if(n===10){
      this.text(c,v.cx,v.cy-(185+p*160)*k,'+'+e.power,jade,17)
    }else if(n===11||n===16||n===22||n===20||n===21){
      const color=n===11?(e.detail?'#ff934f':jade):n===16?jade:n===20?gold:cream
      const center=n===22&&e.r?[x,y]:[v.cx,v.cy]
      const size=n===22?e.power:n===11?radius(970):n===16?radius(570):410
      ring(...center,size*(1-(1-p)**3),color,1-p,12,v.stretch)
      ring(...center,size*(1-(1-p)**2),cream,1-p,3,v.stretch)
      if(n===16&&e.detail)ring(v.cx,v.cy,radius(v.game.w.mine),gold,f,14,v.stretch)
    }else if(n===12||n===5){
      ring(x,y,(n===12?177:70)*smooth(p),gold,1-p,6)
      if(!o.flashes)glow(c,x,y,100*q,'#ffe77d',.75*(1-p))
      flare(c,x,y,28*q*f,cream)
    }else if(n===13||n===15){
      ring(x,y,139*p,jade,1-p,6)
    }else if(n===14){
      const target=e.detail===3?this.project(...carriage(e.car,v.time,v.stretch)):this.project(0,255,0),a=smooth(p*1.4)
      const dx=mix(x,target[0],a),dy=mix(y,target[1],a)-sin(a*PI)*31
      c.beginPath();c.moveTo(...target);c.quadraticCurveTo((dx+v.cx)*.5,dy+40*(1-p),dx,dy)
      c.strokeStyle=ink;c.lineWidth=4;c.stroke();c.strokeStyle=jade;c.lineWidth=2;c.stroke()
      flare(c,dx,dy,17,cream)
      this.text(c,x,y-p*38-25,'+'+e.power+'  RESCUED',jade,14)
    }else if(n===29){
      const [sx,sy]=this.pos(e.a,224,151),strip=smooth(p*4)
      stroke(c,sx,sy,mix(sx,x,strip),mix(sy,y,strip),jade,4*q*f)
      ring(x,y,100*smooth(p*2),jade,1-p,5)
      this.text(c,x,y-48*p-22,'PARRY  +4',jade,tiny?13:17)
    }else if(n===31){
      const size=Math.max(v.width,v.height)
      const [sx,sy]=starPoint(v,e.a)
      if(!o.flashes)glow(c,sx,sy,q*87,gold,.76*f)
      for(const sign of [-1,0,1]){
        const u=v.cx+sign*size*.74
        stroke(c,u,-30,sx,sy,'#b1faff9a',(1-p)*q*19)
        stroke(c,u,-30,sx,sy,cream,Math.max(1,(1-p)*q*5))
      }
      ring(sx,sy,1230*p,jade,1-p,9)
    }else if(n===24){
      const angle=e.a*DEG
      const [mx,my]=this.pos(e.a,945)
      c.save()
      c.translate(clamp(mx,22,v.width-22),clamp(my,74,v.height-94));c.rotate(Math.atan2(sin(angle),cos(angle)*v.sin*v.stretch))
      c.globalAlpha=.9*f
      polygon(c,[[-9,-5],[0,5],[9,-5],[0,-1]],'#ef512c','#6f2133',1.6)
      c.restore()
    }else if(n===28)this.text(c,x,y-65*p,e.detail?'BLOCK  +8':'SALT FIRE',e.detail?jade:'#ffa654',16)
    c.restore()
  }
}
