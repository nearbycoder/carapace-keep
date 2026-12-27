// Waymarks are shared meshes. They move in the exact travel coordinate
// used in the ground shader, perpendicular to the keep's axle.
import { T, Kit, P, V, PI, TAU, DEG, random, group, flag, shadow, polar } from './model.js'
const {sin,cos}=Math
const axis=34*DEG,dx=sin(axis),dz=cos(axis)

function crystal(b,c,x,z,size,height,tilt,hue=P.mint) {
  const top=[x+sin(tilt)*height,height*cos(tilt),z-height*.2]
  const tip=[top[0]+sin(tilt)*size*1.42,top[1]+size*1.42,top[2]-size*.4]
  b.rod(c,[x,-44,z],top,size,size*.85,6,.82)
  b.rod(c,top,tip,size*.85,.015,6,1.27)
  b.rod(hue,[x,size,z+size*.84],[top[0],top[1],top[2]+size*.73],size*.082,size*.039,4,1.7)
}
function grove(index){
  const rng=random(83+index*56),b=new Kit()
  if(index===1){
    // Water wheels and fluted stone aqueducts.
    for(const s of [-1,1]){
      b.box(0x9a5656,[s*109,16,-42],[57,83,68])
      b.box(P.wall,[s*109,77,-42],[46,111,47])
      b.box(P.stone,[s*109,89,-16],[14,113,8])
      b.box(P.sea,[s*109,118,-42],[61,18,68])
    }
    for(let i=0;i<17;i++){
      const a=i*PI/16
      b.box(i%2?P.wall:P.stone,[cos(a)*107,122+sin(a)*107,-42],[27,36,51],[0,0,a])
    }
    b.box(P.stone,[0,218,-42],[288,34,68])
    b.box(P.gold,[0,240,-42],[304,12,73])
    b.box(P.jade,[0,247,-42],[304,3,47],null,1.8)
    for(const z of [-17,31]){
      b.ring(P.rust,[0,92,z],75,9,24,[0,0,0])
      b.ring(P.gold,[0,92,z+3],71,3,24,[0,0,0])
      for(let i=0;i<8;i++){
        const a=i*PI/4
        b.rod(P.oak,[0,92,z],[sin(a)*78,92+cos(a)*78,z],5,6,5)
        b.box(P.rust,[sin(a)*78,92+cos(a)*78,6],[34,6,57],[0,0,-a])
      }
    }
    b.rod(P.gold,[0,92,-45],[0,92,44],19,14)
    b.gem(P.mint,[0,92,48],[11,11,6])
  }
  if(index===2){
    b.drum(P.stone,[0,7,0],74,91,56,10)
    b.drum(P.sea,[0,38,0],83,70,13,10)
    b.drum(P.wall,[0,66,0],62,67,45,10)
    b.orb(P.jade,[0,98,0],[63,47,63],14)
    b.rod(P.gold,[0,93,0],[0,177,0],8,2)
    b.gem(P.orange,[0,170,0],[12,18,12])
    for(let j=0;j<10;j++){
      const a=TAU*j/10
      b.rod(P.stone,polar(a,62,23),polar(a,62,102),6,7)
      b.orb(P.leaf,polar(a,102,14),[38,19,24],8,[0,-a,0])
    }
  }
  for(let i=0;i<4+index;i++){
    const a=rng()*TAU
    const x=sin(a)*(91+index*23),z=cos(a)*149
    for(let j=0;j<7;j++){
      const h=rng()*64+45,v=rng()*6
      const p=[x+sin(v)*26,h,z+cos(v)*26]
      b.rod(j%2?P.leaf:0x1b8362,[x,0,z],p,5,2.2,4)
      if(j%3===1)b.rod(P.saffron,p,[p[0]+3,h+24,p[2]],4,2,5)
      b.orb(j%2?0x3f8857:P.leaf,[x+sin(v)*14,13,z+cos(v)*14],[26,10,30],8,[.2,v,.1])
    }
    const bloom=[P.white,P.pink,0xff593b][(i+index)%3]
    for(let j=0;j<6;j++){
      const a=j*TAU/6
      b.orb(bloom,[x+sin(a)*19,44,z+cos(a)*19],[10,7,21],7,[-.29,a,.1],.3)
    }
    b.orb(P.sun,[x,44,z],[16,21,16],8)
  }
  return b.geometry()
}
function glass(index){
  const b=new Kit(),rng=random(98+111*index)
  const bright=[0x96afff,0x5cd6f7,0xce8aec,0x7c9aff]
  const dark=[0x46459c,0x426ab4,0x834fa7,0x3d3987]
  for(let j=0;j<6;j++){
    const a=j*TAU/6
    const r=50+rng()*62
    b.drum(0x35234e,[cos(a)*94,4,sin(a)*94],r*.83,r,60+rng()*74,6,[rng()*.28,rng(),rng()*.25])
    b.drum(0x78548d,[cos(a)*94,40,sin(a)*94],r*.77,r*.9,15+rng()*38,6)
  }
  for(let j=0;j<13;j++){
    const x=rng()*242-121,z=rng()*188-94
    const h=(100+rng()*144)*(j<5?1.29:.58)
    const t=(j+index)%4
    crystal(b,j%2?bright[t]:dark[t],x,z,17+rng()*32,h,x*.005,bright[(t+1)%4])
  }
  for(let i=0;i<11;i++)b.gem(i%2?P.pink:0x87ffeb,[rng()*331-164,rng()*40+10,rng()*325-162],[11,17,13],[.33,0,.08],1.72)
  return b.geometry()
}
function kiln(index){
  const b=new Kit(),rng=random(76+index*3)
  for(let j=0;j<13;j++){
    const x=rng()*198-98,z=rng()*195-98
    const h=(70+rng()*245)*(j<5?1:.39)
    const r=20+rng()*33
    b.drum(j%2?0x441432:0x552036,[x,h*.27,z],r*.91,r,h*.93,6)
    b.drum(0xff6418,[x,h*.71,z],r*.93,r*.91,13,6,null,2.12)
    b.drum(0x533049,[x,h*.84,z],r*.87,r*.93,h*.21,6)
    b.drum(j%3?0xffd9ac:0xf2aba8,[x,h*.96,z],r*.77,r*.89,16,6)
    if(j%3===1)crystal(b,0xffb366,x+51,z-24,r*.45,h*.7,.22,P.orange)
  }
  for(let i=0;i<14;i++)crystal(b,0xf7dabb,rng()*279-140,rng()*242-121,13+rng()*15,18+rng()*45,rng()*1.6-.8,P.white)
  return b.geometry()
}

function crossing(mat,scene){
  // Two networks of small plinths mark the edges of the bridge. Keep the
  // center flat so Pip's feet, anchor chains and attackers always read.
  const parent=group(scene)
  const kit=new Kit()
  for(const s of [-1,1]){
    const x=s*657
    for(let i=0;i<4;i++){
      const z=i*112-168
      kit.box(P.rust,[x,-16,z],[61,51,113])
      kit.box(i%2?0xbc7c54:0xde925a,[x,10,z],[64,22,109])
      kit.box(P.stone,[x,23,z],[55,7,107])
      kit.box(i%2?P.sky:P.ruby,[x,27,z],[24,3,24],[0,.78,0])
    }
    kit.drum(0xb76a46,[x,26,0],58,61,99,8)
    kit.drum(P.stone,[x,76,0],64,59,23,8)
    kit.orb(s<0?P.cobalt:P.ruby,[x,93,0],[52,38,52],14)
    kit.ring(P.gold,[x,94,0],53,4,16)
    kit.rod(P.brass,[x,92,0],[x,134,0],12,6,8)
    kit.gem(P.mint,[x,137,0],[12,21,12],null,1.45)
    for(let i=0;i<8;i++){
      const a=i*PI/4
      kit.box(P.sea,[x+58.5*sin(a),54,58.5*cos(a)],[21,25,4],[0,a,0])
      kit.rod(P.gold,[x+52*sin(a),37,52*cos(a)],[x+50*sin(a),96,50*cos(a)],4,3,6)
    }
  }
  const g=kit.geometry(),rows=[]
  parent.rotation.y=-axis
  for(let i=0;i<12;i++){
    const m=new T.Mesh(g,mat)
    m.castShadow=m.receiveShadow=true
    parent.add(m);rows.push(m)
  }
  return (w,d)=>{
    parent.visible=!!w.escort
    if(!parent.visible)return
    for(let i=0;i<rows.length;i++)rows[i].position.z=2688-(d+i*448)%5376
  }
}

export function landmarks(scene,mat,islands){
  const sets=[null]
  let tone=-1,bridge
  return (w,d,t,camera)=>{
    const biome=w.escort?4:w.biome
    if(biome!==tone){
      tone=biome
      if(w.escort&&!bridge)bridge=crossing(mat,scene)
      if(biome>0&&biome<4&&!sets[biome]){
        const make=[null,grove,glass,kiln][biome]
        sets[biome]=[0,1,2].map(index=>make(index))
      }
      for(const [i,obj] of islands.entries()){
        const {m}=obj
        const mesh=m.children[0],use=biome>0&&biome!==4&&(biome>1||i%3!==0)
        if(!obj.base)obj.base=mesh.geometry
        mesh.geometry=use?sets[biome][i%3]:obj.base
        m.rotation.y=use?.52*sin(i*23):0
      }
    }
    if(bridge)bridge(w,d)
    for(const [i,{m,side,along}] of islands.entries()){
      const advance=(d+along+2080)%4160-2080
      const lateral=side*(biome===4?1.39:biome===2?1.13:1.02)
      m.position.set(lateral*dz+advance*dx,0,lateral*dx-advance*dz)
      m.visible=Math.abs(m.position.z)<1700&&Math.abs(m.position.x)<2210
      if(biome===4&&i%4!==0)m.visible=false
      const distance=Math.hypot(m.position.x,m.position.z)
      const scale=biome===4?.67:biome>0?.81+.18*sin(i*28):1
      m.scale.setScalar(scale)
      if(camera){
        const c=camera.position
        const forward=(m.position.x*c.x+m.position.z*c.z)/Math.max(1,Math.hypot(c.x,c.z))
        if(forward>450)m.scale.multiplyScalar(Math.max(0,1-(forward-450)/410))
        if(forward>860)m.visible=false
      }
      if(distance<1100&&m.visible){
        // Keep the closest battlefield lane clear of foreground scenery.
        m.scale.y*=.52+.48*Math.min(1,Math.max(0,(distance-760)/340))
      }
    }
  }
}
