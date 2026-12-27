import { traveller, carriage, husk } from './procession.js'
import { T, P, Kit, V, DEG, PI, TAU, up, clamp, mix, polar } from './model.js'


const {sin,cos,abs}=Math
// Compress the empty space near the horizon so every lane remains available
// on a narrow screen. The angle is always the simulation's true bearing.
export const radius=r=>r<300?r*1.33:399+(r-300)*.604
// Move critical targets along their bearing to clear the controls.
// Pointer tests use the same projection. Allow headroom for the SOS label.
export function marker(s,a,d,top=26,bottom=26,height=0){
  const angle=a*DEG
  const dx=sin(angle)*d*s.ratio,dy=-(cos(angle)*d*s.stretch*s.sin+height*s.cos)*s.ratio
  let t=1
  for(const box of s.occupied||[]){
    const l=box.left-27-s.cx,r=box.right+27-s.cx,u=box.top-bottom-s.cy,b=box.bottom+top-s.cy
    if(abs(dx)<.001&&(l>0||r<0)||abs(dy)<.001&&(u>0||b<0))continue
    const x1=l/(dx||.0001),x2=r/(dx||.0001),y1=u/(dy||.0001),y2=b/(dy||.0001)
    const start=Math.max(Math.min(x1,x2),Math.min(y1,y2))
    const end=Math.min(Math.max(x1,x2),Math.max(y1,y2))
    if(start<=end&&start>0)t=Math.min(t,start)
  }
  return [s.cx+dx*t,s.cy+dy*t]
}
export const starPoint=(s,a)=>marker(s,a,radius(680),26,36)
export const rescuePoint=(s,f)=>marker(s,f.a,radius(f.r),50,27,76)
export const worldRadius=(r,scale=1)=>radius(r)*scale
export function spot(a,r,h=0,stretch=1){
  const [x,,z]=polar(a*DEG,radius(r))
  return [x,h,z*stretch]
}
export const high=(kind,t,serial)=>kind===7||kind===12?78+sin(t*5+serial)*16:kind===9?70:kind===10?53:31
const sizes=[0,1,1,1.29,1.17,.98,1.22,1.06,1.25,2.65,1.59,.77,1.03]

class Batch {
  constructor(parent,geo,mat,count=96,shadow=true){
    const m=this.mesh=new T.InstancedMesh(geo,mat,count)
    m.count=0;m.frustumCulled=false
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    m.castShadow=shadow;m.receiveShadow=shadow
    parent.add(m);this.object=new T.Object3D()
  }
  reset(){this.mesh.count=0}
  add(pos,scale=1,yaw=0,pitch=0,roll=0,color=null) {
    const m=this.mesh,o=this.object
    if(m.count>=m.instanceMatrix.count)return
    o.position.set(...pos)
    if(Array.isArray(scale))o.scale.set(...scale);else o.scale.setScalar(scale)
    if(yaw?.isQuaternion)o.quaternion.copy(yaw)
    else o.rotation.set(pitch,yaw,roll,'YXZ')
    o.updateMatrix();m.setMatrixAt(m.count,o.matrix)
    if(color)m.setColorAt(m.count,color)
    m.count++
  }
  commit(){
    const m=this.mesh
    m.visible=!!m.count
    if(m.count){
      m.instanceMatrix.needsUpdate=true
      if(m.instanceColor)m.instanceColor.needsUpdate=true
    }
  }
}
const carmine=0xc52430, wine=0x761334, purple=0x581747, amber=0xff8f22
function creature(kind,variant=1){
  const k=new Kit()
  if(kind===12){
    k.gem(0x5a1535,[0,0,0],[29,29,47],[.24,0,.4],.45)
    for(let i=0;i<6;i++){
      const a=i*PI/3
      k.gem(i%2?0xff4824:amber,[sin(a)*18,cos(a)*18,-16-i*3],[10,14,38+i*4],[.23,0,a],1.7)
    }
    k.orb(P.sun,[0,0,27],[16,16,19],10,null,2)
    return k.geometry()
  }
  if(kind===10){
    k.orb(purple,[0,1,-14],[32,27,34],14)
    k.ring(P.brass,[0,0,-28],27,5,12,[0,0,0])
    for(const s of [-1,1]){
      k.curl(s>0?0xfe5524:carmine,[[s*6,2,0],[s*27,11,21],[s*22,17,53],[s*6,22,65]],[17,19,9,.3],8,9)
      k.curl(P.pale,[[s*36,16,26],[s*28,19,51],[s*7,22,65]],[4,4,.3],5,6)
      k.gem(P.white,[s*11,24,-2],[5,5,11],null,1.9)
    }
    return k.geometry()
  }
  const shade=[0,carmine,0x993186,0xbd3649,0x8a2456,0x994131,0x851855,0xff6735,0xa42639,[carmine,0x6a33b5,0x731c47][variant-1],0,0xfe543c][kind]
  const deep=kind===9?0x231539:wine
  k.orb(P.ink,[0,-7,0],[29,19,38],12)
  k.orb(shade,[0,7,-6],[31,24,37],14)
  k.orb(deep,[0,0,23],[25,21,23],12)
  for(const s of [-1,1]){
    k.orb(P.black,[s*14,6,33],[12,10,9],8,[0,0,s*.32])
    k.orb(0xffec85,[s*15,9,37],[8,7,6],8,[-.2,0,s*.46],1.85)
    k.rod(P.ink,[s*8,-5,32],[s*21,-9,48],7,2.5,6)
    k.rod(P.pale,[s*20,-8,46],[s*8,-10,53],4,.2,6)
    k.orb(kind===2?0xd345af:shade,[s*14,10,-11],[16,19,32],10,[.12,-s*.15,0])
    k.rod(P.ink,[s*14,8,26],[s*32,20,44],2,.7,5)
    k.orb(amber,[s*32,20,44],2.7,6,null,1.35)
  }
  k.rod(deep,[0,27,-28],[0,28,6],2.3,3,6)
  if(kind===1||kind===11){
    for(const s of [-1,1]){
      k.gem(P.orange,[s*14,28,-15],[6,3,10],[0,s*.35,0],.25)
      k.orb(P.ruby,[s*24,10,11],8,8)
    }
  }else if(kind===2){
    for(const s of [-1,1]){
      k.curl(P.white,[[s*16,8,-10],[s*26,16,-36],[s*39,26,-62]],[7,5,.5],6,6)
      k.gem(0xff78bd,[s*13,28,-13],[8,5,24],[0,-s*.18,0])
    }
  }else if(kind===3){
    for(let j=0;j<3;j++){
      const z=-23+j*18
      k.orb(P.iron,[0,14,z],[36,25,13],10)
      k.orb(j===2?P.rust:0x923647,[0,18,z+3],[35,24,11],10)
      k.rod(P.pale,[0,32,z],[0,54,z-9],8,.3,6)
    }
    k.curl(P.white,[[0,16,23],[0,28,44],[0,52,62]],[12,8,.2],7,8)
  }else if(kind===4){
    k.curl(0x821644,[[0,-6,-31],[0,17,-60],[0,53,-49],[0,60,-19]],[10,11,8,9],8,11)
    k.orb(P.ruby,[0,55,-13],[17,17,19],10)
    k.gem(0xff9b30,[0,56,3],[11,12,25],[.36,0,0],1.7)
  }else if(kind===5){
    k.gem(P.iron,[0,25,-5],[17,39,36],[.34,0,0],.5)
    k.gem(P.red,[0,42,-11],[8,22,26],[.34,0,0],1.15)
  }else if(kind===6){
    k.orb(purple,[0,13,-11],[35,33,38],11)
    for(let i=0;i<6;i++){
      const a=i*TAU/6
      k.orb(i%2?amber:P.sun,[21*sin(a),34,21*cos(a)-9],10,8,null,1.2)
    }
  }else if(kind===7){
    k.orb(P.darkleaf,[0,8,-14],[11,15,42],9)
    k.rod(P.sun,[0,21,-27],[0,29,-41],7,.4)
  }else if(kind===8){
    for(let j=0;j<7;j++){
      const a=j*TAU/7
      k.gem(j%2?P.ruby:0xff5016,[23*sin(a),25,23*cos(a)-15],[10,38,12],[cos(a)*.65,0,-sin(a)*.65],j%2?.74:1.76)
    }
    k.orb(P.sun,[0,33,-12],15,9,null,1.8)
  }else if(kind===9){
    k.orb(shade,[0,9,-17],[43,32,46],18)
    for(let j=0;j<5;j++){
      const z=-44+j*12
      k.orb(deep,[0,22,z],[42,25,11],16)
      k.orb(shade,[0,25,z+2],[41,25,10],16)
      for(const s of [-1,1])k.rod(P.pale,[s*33,26,z],[s*(53+j*2),35,z-13],6,.4,7)
    }
    k.orb(P.black,[0,47,-12],[17,11,21],14)
    k.gem(variant===2?0xff47eb:0xff5111,[0,55,-11],[13,17,17],null,1.95)
    for(const s of [-1,1]){
      k.curl(P.pale,[[s*14,4,23],[s*28,12,47],[s*26,25,69],[s*14,39,77]],[9,10,6,.2],9,14)
      k.curl(P.gold,[[s*26,13,11],[s*18,20,27],[s*3,21,31]],[5,5,.5])
      if(variant===2)k.gem(0xd752ae,[s*44,31,-27],[17,12,56],[.41,-s*.94,0],.83)
      if(variant===3)k.curl(P.black,[[s*16,16,-43],[s*25,39,-68],[s*16,77,-63],[s*22,96,-24]],[12,10,7,.5])
    }
    if(variant===1)k.curl(P.ruby,[[0,10,-53],[0,42,-80],[0,91,-58],[0,81,-18]],[14,12,11,.3])
  }
  return k.geometry()
}
function legs(tripod){
  const k=new Kit()
  for(const s of [-1,1])for(let i=0;i<3;i++){
    if((s+1)/2===(i+tripod)%2)continue
    const z=24-i*23,x=43-(i%2)*-5
    k.rod(P.ink,[s*14,-3,z*.56],[s*x,9,z],6,5,5)
    k.rod(wine,[s*x,9,z],[s*(x+4),-21,z*1.37],6,3,6)
    k.rod(P.black,[s*(x+4),-21,z*1.37],[s*(x+12),-30,z*1.5],4,.1,5)
    k.orb(carmine,[s*x,9,z],7,7)
  }
  return k.geometry()
}
function sailwing(){
  const k=new Kit()
  k.orb(0xfc643a,[36,0,-10],[44,4,19],12,[0,.39,0])
  k.orb(0xffba5c,[30,1,13],[35,3,14],10,[0,-.33,0])
  k.orb(P.ruby,[52,2,-15],[18,3,14],9)
  k.orb(P.pale,[54,3,-15],[10,2,10],9)
  return k.geometry()
}
function skiff(rescue){
  const b=new Kit()
  b.orb(P.oak,[0,12,0],[29,15,50],14)
  b.orb(P.wall,[0,19,0],[28,10,47],12)
  for(const s of [-1,1]){
    b.rod(P.rust,[s*29,5,-39],[s*29,5,37],4,4)
    b.rod(P.gold,[s*29,5,37],[s*29,17,51],4,2)
  }
  if(rescue){
    b.rod(P.rust,[0,17,-11],[0,85,-11],3,2)
    b.drum(P.leaf,[0,49,-12],10,42,22,10)
    b.orb(P.white,[0,62,-12],9,9)
    b.box(P.white,[14,78,-12],[29,20,3],[.1,.15,.11])
    b.orb(P.blue,[0,32,23],[12,14,10],9)
    b.orb(P.rust,[0,50,23],10,9)
    b.orb(P.orange,[0,55,23],[13,9,12],9)
    for(const s of [-1,1])b.rod(P.brass,[s*6,34,24],[s*21,53,26],4,3)
  }else{
    b.rod(P.gold,[0,27,0],[0,31,51],12,10,9)
    b.orb(P.cobalt,[0,34,2],15)
    b.gem(P.orange,[0,50,0],[10,18,10])
  }
  return b.geometry()
}
function anchor(){
  const k=new Kit()
  k.orb(P.ink,[0,0,0],31,14)
  k.ring(P.gold,[0,0,0],31,4,16)
  k.orb(P.orange,[0,28,0],10,10,null,1.65)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    k.rod(P.brass,polar(a,22),polar(a,49),11,.4)
  }
  return k.geometry()
}
const color=new T.Color(),link=V(),q=new T.Quaternion()
export class Actors {
  constructor(scene,mat,contact){
    const batches=[],batch=(g,n,material=mat,cast=true)=>{
      const b=new Batch(scene,g,material,n,cast);batches.push(b);return b
    }
    this.batches=batches
    this.bodies=Array.from({length:13},(_,i)=>i===0?null:batch(creature(i),i===9?1:96))
    this.giants=[this.bodies[9],batch(creature(9,2),1),batch(creature(9,3),1)]
    this.sets=[batch(legs(0),114),batch(legs(1),114)]
    this.migrants=[batch(traveller(true),12),batch(traveller(false),12)]
    this.cinder=batch(husk(),96)
    this.wings=batch(sailwing(),192)
    this.shadows=batch(new T.PlaneGeometry(1,1),144,contact,false)
    this.skiffs=batch(skiff(false),3)
    this.boats=batch(skiff(true),8)
    this.mines=batch(anchor(),2)
    this.chain=batch(new Kit().ring(P.brass,[0,0,0],9,2.6,8,[0,0,0],.95,1.6).geometry(),80)
    this.joint=batch(new Kit().drum(wine,[0,0,0],1,1,1,9).geometry(),40)
    this.knob=batch(new Kit().orb(P.ruby,[0,0,0],1,9).geometry(),40)
    this.drops=batch(new Kit().drum(P.sun,[0,0,0],10,10,6,8,undefined,1.2).geometry(),40)
  }
  segment(p,b,r){
    const d=link.set(b[0]-p[0],b[1]-p[1],b[2]-p[2]).length()
    this.joint.add([(p[0]+b[0])*.5,(p[1]+b[1])*.5,(p[2]+b[2])*.5],[r,d,r],q.setFromUnitVectors(up,link.normalize()))
    this.knob.add(p,r*1.25)
  }
  update(w,t,o,stretch=1,sightlines){
    const place=(a,r,h)=>spot(a,r,h,stretch)
    for(const b of this.batches)b.reset()
    for(const e of w.units){
      const k=e.kind;if(!k)continue
      const a=-e.a*DEG,phase=t*16+e.serial*.75
      const size=sizes[k],hide=k===5&&e.r>545
      const h=hide?-22:high(k,t,e.serial)+3*sin(phase)+e.lunge
      const p=place(e.a,e.r-e.lunge*3,h), [x,,z]=p
      if(!hide)sightlines?.add(p,size)
      const wobble=sin(phase*.5)*.075
      const tint=e.hit>0&&!o.flashes?color.setRGB(2.2,1.9,1.4):e.burn?color.setRGB(1.9,.8,.3):e.wet?color.setRGB(.65,1.6,1.3):color.setRGB(1,1,1)
      const ash=w.leg>18&&w.leg<=24&&[1,2,7,11].includes(k)
      const body=ash?this.cinder:k===9?this.giants[w.boss_type-1]||this.bodies[9]:this.bodies[k]
      body.add(p,size,a+wobble,k===12?t*4:e.lunge*.05,wobble,tint)
      this.shadows.add([x,3,z],[size*158,size*146,1],0,-PI/2)
      if(k===10 && w.boss){
        const root=w.units[w.boss-1], r=place(root.a,root.r,72)
        const h=place(e.a-6*e.side,root.r+77,99)
        this.segment(r,h,24);this.segment(h,p,21)
      }else if(k===7){
        for(const s of [-1,1])this.wings.add(p,size,a+(s>0?0:PI),0,sin(t*29)*.86)
      }else if(k!==12 && !hide){
        for(let j=0;j<2;j++){
          const s=j?1:-1
          this.sets[j].add([x,h+Math.max(0,s*cos(phase))*9,z],size,a+wobble+s*sin(phase)*.145,0,s*cos(phase)*.16)
        }
      }
    }
    const count=w.escort?w.saved:w.leg>18&&w.leg<=23?Math.min(3,1+w.saved):0
    for(let i=0;i<count;i++){
      const p=carriage(i,t,stretch),angle=-34*DEG+sin(t*1.3+i)*.075
      this.migrants[i%2].add(p,1.01,angle,0,sin(7*t+i)*.026)
      const [x,y,z]=p
      this.shadows.add([x,2,z],[141,165,1],0,-PI/2)
      for(let j=0;j<2;j++){
        const s=j?1:-1,ph=i*7+t*12
        this.sets[j].add([x,y+Math.max(0,s*cos(ph))*7,z],.94,angle+s*sin(ph)*.117,0,s*cos(ph)*.11)
      }
    }
    for(const f of w.signals){
      if(f.kind===1)this.drops.add(place(f.a,f.r,27+sin(7*t+f.serial)*8),1,0,t*4.8)
      if(f.kind>1){
        const p=place(f.a,f.r,0)
        sightlines?.add([p[0],45,p[2]],f.kind===3?1.45:1)
        this.boats.add(p,f.kind===3?1.45:1.2,-34*DEG,0,sin(t*3)*.1)
        this.shadows.add([p[0],2,p[2]],[148,192,1],0,-PI/2)
      }
    }
    if(w.tech[82])for(const a of w.tech[88]?[69,354]:[69]){
      const p=place(a,381,7+sin(t*4)*5)
      this.skiffs.add(p,1.04,-34*DEG,0,sin(t*2.6)*.14)
      this.shadows.add([p[0],3,p[2]],[119,146,1],0,-PI/2)
    }
    if(w.tech[60])for(let i=0;i<1+w.tech[65];i++){
      const a=w.bearing+180*i, r=radius(w.mine),n=Math.floor((r-180)/19)
      const p=place(a,w.mine,38+sin(t*7)*6)
      this.mines.add(p,1,t*2)
      this.shadows.add([p[0],2,p[2]],[107,107,1],0,-PI/2)
      for(let j=0;j<n;j++){
        const k=j/n
        const linkAt=polar(a*DEG,mix(203,r,k),33+159*(1-k)**3)
        linkAt[2]*=mix(1,stretch,k)
        this.chain.add(linkAt,1,-a*DEG+PI/2,0,j%2?PI/2:PI/3)
      }
    }
    for(const b of this.batches)b.commit()
  }
}
