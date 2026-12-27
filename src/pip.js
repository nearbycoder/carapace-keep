import { T, Kit, P, PI, TAU, DEG, V, up, group, polar, mix, clamp, smooth, flag, shadow } from './model.js'
import { crewDecks } from './crew.js'
import { lacquer } from './lacquer.js'

export const OFFSETS=[0,180,90,270,45,225,135,315]
const {sin,cos}=Math
const yaw=-34*DEG

// Pip's face is built around two movable jewel eyes. The unusual three-tine
// crest and gold bridle echo the silhouette of the cover from a high camera.
function face(parent,mat){
  const head=group(parent,0,113,226), b=new Kit(),eyes=[],feelers=[]
  b.orb(P.ink,[0,-5,18],[124,83,110],32)
  b.orb(P.cobalt,[0,16,8],[125,79,102],36)
  b.orb(P.navy,[0,-30,71],[92,43,66],24)
  b.orb(P.sea,[0,21,-31],[128,75,92],32)
  for(const s of [-1,1]){
    b.orb(P.blue,[s*64,33,17],[67,63,103],28,[.18,s*.15,0])
    b.curl(P.gold,[[s*113,57,-40],[s*105,76,7],[s*75,80,56],[s*17,53,109]],[3,4,6,2],7,18)
    b.curl(P.brass,[[s*118,13,-18],[s*122,7,35],[s*97,-6,78],[s*47,-15,117],[0,-17,129]],[7,7,6,5,3],8,14)
    b.curl(P.gold,[[s*118,15,-18],[s*124,9,35],[s*97,-3,81],[s*49,-12,120],[0,-14,133]],[3,4,4,4,3],8,16)
    const socket=group(head,s*83,49,90)
    socket.rotation.set(-.61,s*.65,s*.36,'YXZ')
    socket.scale.set(1.08,1.17,1)
    const k=new Kit()
    k.orb(P.gold,[0,0,0],[42,24,19],24)
    k.orb(P.ink,[0,-1,5],[39,22,19],24)
    k.mesh(socket,mat)
    const jewel=new Kit()
    jewel.orb(P.sea,[0,0,11],[33,17,18],24)
    jewel.orb(P.mint,[0,1,15],[29,14,16],24,null,1.9)
    jewel.orb(0x06313d,[-s*2,1,27],[9,12,5],16)
    jewel.orb(P.white,[-s*6,6,31],[6,5,4],10,null,1.8)
    eyes.push(jewel.mesh(socket,mat))
    b.curl(P.gold,[[s*116,65,5],[s*94,91,42],[s*78,92,63],[s*48,69,99],[s*43,29,119]],[3,5,3,5,1],7,13)
    b.curl(P.sun,[[s*88,90,26],[s*70,99,37],[s*54,91,54]],[2,4,.4])
    b.curl(P.brass,[[s*122,55,-37],[s*126,66,-3],[s*131,50,24],[s*121,35,70]],[4,6,4,1])
    b.curl(P.gold,[[s*64,91,-28],[s*68,98,7],[s*62,101,16],[s*46,96,0],[s*50,97,-11]],[1,3,3,2,.3])
    b.gem(P.mint,[s*66,99,-24],[6,5,12],[.12,0,.1])
    b.orb(P.ink,[s*98,-17,51],[27,36,23],14)
    b.curl(P.ruby,[[s*109,-12,66],[s*131,-33,63],[s*136,-52,54],[s*124,-88,38]],[9,12,14,3],11)
    b.orb(P.gold,[s*108,-14,62],20,14)
    b.orb(P.sea,[s*114,-8,70],14,14)
    b.gem(P.mint,[s*118,-5,72],12)
    // Split mandibles and a little lower tusk.
    b.curl(P.black,[[s*61,-28,78],[s*75,-38,119],[s*62,-49,157],[s*23,-43,174]],[28,24,15,.7],12,18)
    b.curl(P.brass,[[s*72,-19,98],[s*88,-27,125],[s*72,-38,155],[s*27,-43,174]],[6,5,4,.3],8,13)
    b.curl(P.ink,[[s*50,-44,92],[s*45,-53,130],[s*23,-55,143]],[13,11,.7])
    const feel=new Kit()
    feel.curl(P.ink,[[0,0,0],[s*27,4,25],[s*49,13,62],[s*52,33,93]],[7,4.7,3,4])
    for(let i=0;i<3;i++)feel.orb(i===2?P.sun:P.brass,[s*(51+i*4),33+i*5,93+i*4],[8,5,11],10,[.6,s*.2,0])
    feelers.push(feel.mesh(head,mat,s*93,1,65))
  }
  b.orb(P.ink,[0,69,52],[56,43,71],24)
  b.curl(P.cobalt,[[0,40,69],[0,78,93],[0,104,119],[0,105,163],[0,120,193]],[44,39,29,23,16],16,26,1.04)
  b.curl(P.gold,[[0,45,115],[0,64,131],[0,79,158],[0,106,196]],[4,8,5,.4],9,16)
  for(const s of [-1,1]){
    b.curl(P.ink,[[s*7,105,160],[s*22,114,188],[s*45,141,220],[s*83,188,249]],[22,21,11,.35],12,18)
    b.curl(P.gold,[[s*17,127,162],[s*25,134,190],[s*47,152,214],[s*82,188,248]],[3,4,2,.15])
    b.curl(P.ink,[[s*95,58,4],[s*111,77,47],[s*135,114,58],[s*153,157,54]],[22,20,12,.1],12,15)
    b.curl(P.sun,[[s*74,69,6],[s*94,85,46],[s*127,119,55],[s*153,157,54]],[3,4,2,.3])
    b.curl(P.gold,[[s*18,112,101],[s*23,123,118],[s*12,129,151]],[6,3,.3])
  }
  b.curl(P.gold,[[0,90,0],[0,114,38],[0,117,75],[0,124,107],[0,127,131]],[2,5,4,6,.1])
  b.curl(P.gold,[[0,88,75],[0,116,102],[0,126,149],[0,132,170]],[8,9,6,.6],7)
  b.gem(P.gold,[0,113,104],[17,10,24],null,.9)
  b.gem(P.mint,[0,120,105],[10,6,18])
  b.gem(P.gold,[0,-7,132],[23,23,9],null,1)
  b.mesh(head,mat)
  const apple=new Kit()
  apple.curl(P.gold,[[0,0,0],[0,-13,0],[1,-18,3]],[2,1.4,1.7],5,4)
  apple.orb(P.ruby,[2,-34,1],[16,18,16],13)
  apple.orb(P.red,[5,-29,7],10,10)
  apple.ring(P.gold,[2,-35,1],16,1.5,13)
  apple.orb(P.leaf,[13,-15,0],[13,6,7],10,[0,.2,.31])
  apple.gem(P.sun,[2,-53,1],[6,7,6])
  const charm=apple.mesh(head,mat,48,147,220)
  return (t,step,hurt,rest,greet,lucky)=>{
    charm.visible=!!lucky
    charm.rotation.z=sin(step)*.18+greet*.45
    head.rotation.x=-.14+sin(step+.3)*.055+sin(t*1.4)*.024+hurt*.08
    head.rotation.y=-.145+sin(t*.94)*.074+sin(step*.5)*.019
    head.position.y=113+cos(step)*3+rest*5
    head.rotation.x-=greet*.32
    head.rotation.y+=greet*.25
    head.position.y+=greet*24
    const blink=Math.pow(Math.max(0,cos(t*1.35+sin(t*.51))),105)
    for(let i=0;i<2;i++){
      eyes[i].scale.y=Math.max(.06,1-blink-.43*hurt)
      feelers[i].rotation.x=sin(t*4.1+i*1.8)*.19+rest*.16
      feelers[i].rotation.y=cos(t*2.5+i*2.1)*.18
    }
  }
}

function elytra(parent,mat){
  const b=new Kit(),plates=[],membranes=[]
  b.orb(P.black,[0,98,-10],[213,95,261],32)
  for(let i=0;i<6;i++){
    const z=-225+i*70, r=201-Math.abs(i-3)*19
    b.orb(i%2===1?P.ink:P.navy,[0,91,z],[r,80,57],22)
    b.orb(P.brass,[0,92,z+14],[r+1,75,28],20)
  }
  b.orb(P.navy,[0,136,130],[205,88,104],30)
  b.ring(P.gold,[0,151,109],180,7,38,[PI/2,0,0],1,.54)
  b.mesh(parent,mat)
  for(const s of [-1,1]){
    const root=group(parent,s*84,140,98)
    const p=new Kit()
    p.orb(P.blue,[s*39,0,-140],[114,78,209],32,[.07,-s*.08,s*.08])
    p.orb(P.sea,[s*46,2,-138],[114,70,204],28,[.07,-s*.08,s*.08])
    p.orb(P.cobalt,[s*34,14,-138],[111,71,202],32,[.07,-s*.08,s*.08])
    for(let i=0;i<3;i++){
      const z=-70-i*71
      p.curl(P.gold,[[s*54,74,z+28],[s*97,62,z+14],[s*134,34,z-3],[s*147,7,z-25]],[3,5,4,1],7,12)
      p.gem(P.mint,[s*137,30,z-5],[7,7,14])
    }
    p.curl(P.brass,[[s*53,12,54],[s*131,29,-10],[s*152,20,-151],[s*117,17,-283],[s*53,20,-344]],[4,7,8,5,2],9,32)
    p.curl(P.sun,[[s*82,40,34],[s*140,37,-32],[s*150,32,-158],[s*119,26,-278],[s*54,24,-343]],[3,2,4,2,.5],8,32)
    p.mesh(root,mat)
    plates.push(root)
    const hinge=group(parent,s*128,128,95), wing=new Kit()
    const wingMat=new T.MeshStandardMaterial({color:0x58ffda,emissive:0x159c88,emissiveIntensity:.4,transparent:true,opacity:.44,roughness:.2,side:T.DoubleSide,depthWrite:false})
    const film=new T.Mesh(new T.SphereGeometry(1,24,14),wingMat)
    film.scale.set(117,5,232);film.position.set(s*40,-6,-174);hinge.add(film)
    for(let j=0;j<5;j++){
      const a=(j-2)*.57
      wing.curl(j%2?P.jade:P.mint,[[0,0,0],[s*(24+sin(a)*55),1,-132],[s*(40+sin(a)*91),0,-174-cos(a)*207]],[4,2,.8],6,14,1,1.5)
    }
    wing.mesh(hinge,mat,0,0,0,false);membranes.push(hinge)
  }
  return (t,lift)=>{
    for(let i=0;i<2;i++){
      const s=i?1:-1,h=membranes[i]
      plates[i].rotation.y=-s*lift*.46
      plates[i].position.x=s*(84+lift*69)
      plates[i].rotation.z=s*lift*.22
      h.visible=lift>.025
      h.rotation.y=-s*(.35+lift*.83)
      h.rotation.x=lift*(.26+sin(t*16)*.25)
      h.scale.setScalar(.26+.74*lift)
    }
  }
}

// Three independent joints per leg, solved to plant the tarsus on the moving
// sand. Left and right alternate tripods. Knee height follows the reach.
function legs(parent,mat,contact){
  const parts=[]
  for(const s of [-1,1])for(let i=0;i<3;i++){
    const thigh=new Kit(),shin=new Kit(),foot=new Kit()
    thigh.rod(P.ink,[0,0,0],[0,115,0],21,18,12)
    thigh.orb(P.cobalt,[0,62,0],[34,57,38],16)
    thigh.orb(P.blue,[0,74,5],[31,47,35],16)
    thigh.drum(P.gold,[0,90,0],31,34,9,16)
    thigh.orb(P.navy,[0,120,0],31,16)
    thigh.orb(P.brass,[s*17,121,0],[18,24,24],14)
    thigh.ring(P.gold,[0,127,0],30,3,15)
    thigh.gem(P.mint,[s*31,121,0],[7,13,13])
    shin.rod(P.black,[0,0,0],[0,147,0],26,12,12)
    shin.orb(P.navy,[0,54,0],[25,64,27],16)
    shin.drum(P.cobalt,[0,40,0],28,32,58,12)
    for(let k=0;k<4;k++){
      const a=k*PI*.5
      shin.curl(P.gold,[polar(a,31,14),polar(a+.23,32,35),polar(a+.1,29,61)],[2.7,3,.5],5,6)
      shin.gem(P.jade,polar(a+.27,30,32),[3.6,9,3.6],[0,-a,0],1.2)
      thigh.gem(P.gold,polar(a+.11,35,64),[5,16,6],null,.95)
    }
    shin.drum(P.brass,[0,13,0],33,32,10,12)
    shin.drum(P.gold,[0,65,0],27,29,6,12)
    shin.drum(P.gold,[0,118,0],16,18,7,12)
    for(let j=0;j<3;j++)shin.rod(P.ink,[s*12,60+j*19,5],[s*(32-j*2),51+j*19,15],10,.6)
    foot.orb(P.ink,[0,7,0],[18,19,23],14)
    foot.curl(P.black,[[0,7,0],[s*16,-12,16],[s*28,-10,39]],[14,10,.5],9)
    foot.curl(P.brass,[[0,5,3],[-s*3,-11,20],[s*5,-10,38]],[10,6,.4])
    parts.push({s,i,hip:V(s*[136,159,132][i],94,[110,0,-136][i]),
      upper:thigh.mesh(parent,mat),lower:shin.mesh(parent,mat),claw:foot.mesh(parent,mat),
      shadow:shadow(parent,contact,0,0,103,100)})
  }
  const A=V(),B=V(),C=V(),axis=V(),bend=V(),rail=V()
  function bone(m,a,b,l) {
    rail.subVectors(b,a)
    m.position.copy(a);m.scale.y=rail.length()/l
    m.quaternion.setFromUnitVectors(up,rail.normalize())
  }
  return (stride,bob,idle,land)=>{
    for(const p of parts){
      const {s,i}=p, ph=(stride+i*.5+(s===1?.5:0)+10)%1
      const lift=ph>.62?sin((ph-.62)/.38*PI):0
      const step=ph<.62?.5-ph/.62:smooth((ph-.62)/.38)-.5
      A.copy(p.hip);A.y+=bob
      C.set(s*[271,306,270][i],17+lift*62*(1-idle),[240,2,-224][i]+step*107*(1-idle))
      axis.subVectors(C,A)
      const d=axis.length()
      axis.normalize();bend.set(.38*s,1.4,(1-i)*.54)
      bend.addScaledVector(axis,-bend.dot(axis)).normalize()
      const L=141,R=173,reach=(L*L+d*d-R*R)/(2*d)
      B.copy(A).addScaledVector(axis,reach).addScaledVector(bend,Math.sqrt(Math.max(1,L*L-reach*reach)))
      bone(p.upper,A,B,120);bone(p.lower,B,C,147)
      p.claw.position.copy(C);p.claw.rotation.y=s*(.3+.69*i)
      p.shadow.position.set(C.x,3,C.z)
      p.shadow.scale.set(100-lift*42,100-lift*42,1)
      if(p.air && lift<.08 && idle<.1)land(C.x,C.z)
      p.air=lift>.08
    }
  }
}

export function turret(kind){
  const b=new Kit()
  b.drum(P.black,[0,2,0],30,34,12,16)
  b.drum(P.brass,[0,10,0],28,32,9,16)
  b.ring(P.sun,[0,14,0],26,3,18)
  if(kind===1){
    for(const s of [-1,1]){
      b.box(P.rust,[s*17,23,0],[9,22,38],[.2,0,0])
      b.orb(P.gold,[s*22,27,-2],[5,11,11],12)
      b.orb(P.ink,[s*26,27,-2],[3,6,6],9)
    }
    b.orb(P.brass,[0,29,12],[19,20,19],14)
    b.rod(P.gold,[0,28,9],[0,37,-55],18,13,16)
    b.rod(P.ink,[0,32,-14],[0,33,-22],18,17,16)
    b.rod(P.sun,[0,34,-29],[0,34,-33],16,16,16)
    b.rod(P.brass,[0,36,-46],[0,38,-60],17,20,16)
    b.rod(P.sun,[0,38,-57],[0,39,-62],20,20,16)
    b.rod(P.black,[0,39,-62],[0,39,-63],15,15,16)
    b.rod(P.orange,[0,39,-63],[0,39,-64],8,8,12,1.3)
    b.gem(P.red,[0,50,11],8)
  }
  if(kind===2){
    b.orb(P.leaf,[0,29,0],[24,24,24],16)
    b.rod(P.jade,[0,30,-6],[0,55,-35],19,25,14)
    b.rod(P.gold,[0,49,-31],[0,59,-39],25,28,14)
    b.rod(P.ink,[0,59,-39],[0,60,-40],22,22,16)
    b.orb(P.lime,[0,60,-41],16,12,null,1.35)
    for(let i=0;i<4;i++)b.orb(P.mint,polar(i*1.2+1.3,23,23),8,9)
  }
  if(kind===3){
    b.drum(P.sea,[0,29,0],14,25,30,9)
    b.gem(0xa6fdff,[0,51,-6],[17,18,44],[.31,0,0],2.2)
    for(const s of [-1,1]){
      b.curl(P.gold,[[0,21,9],[s*27,31,6],[s*32,55,-10],[s*17,68,-35]],[8,7,6,.4])
      b.gem(P.sky,[s*25,50,-2],[8,19,8])
    }
  }
  if(kind===4){
    b.orb(P.ruby,[0,37,0],[23,30,23],12)
    for(let i=0;i<4;i++)b.ring(P.gold,[0,20+i*10,0],23-Math.abs(i-1.5)*3,5,12)
    for(const s of [-1,1])b.orb(P.orange,[s*13,58,0],[9,20,11],10,[0,0,-s*.52])
    b.orb(P.ink,[0,34,-21],[10,10,7])
    b.gem(P.mint,[0,36,-26],7)
  }
  return b.geometry()
}

function platform(parent,mat){
  const rack=group(parent,0,205,-8)
  const deck=new Kit(),gear=new Kit(),slots=[]
  deck.drum(P.ink,[0,-20,0],212,172,42,48)
  deck.drum(P.rust,[0,-4,0],216,217,24,56)
  deck.ring(P.gold,[0,-15,0],214,5,60)
  deck.drum(P.navy,[0,9,0],202,213,14,56)
  deck.ring(P.brass,[0,12,0],205,7,60)
  deck.ring(P.sun,[0,17,0],203,2.7,60)
  deck.ring(P.mint,[0,16,0],155,3,55,undefined,1.8)
  deck.ring(P.gold,[0,17,0],150,5,56)
  for(let i=0;i<32;i++){
    const a=i*TAU/32
    deck.box(i%2?P.wall:P.stone,polar(a,138,27),[22,20,21],[0,-a,0])
    deck.box(P.gold,polar(a,138,39),[23,6,22],[0,-a,0])
    if(i%4===0)deck.gem(P.mint,polar(a,148,37),9)
  }
  deck.mesh(rack,mat)
  const track=group(rack)
  for(let i=0;i<64;i++){
    const a=i*TAU/64
    gear.box(i%2?P.gold:P.brass,polar(a,185,18),[14,5,27],[0,-a,0])
    if(i%2===0)gear.orb(P.gold,polar(a,216,-2),5,7)
  }
  for(let i=0;i<8;i++){
    const a=i*PI/4
    gear.drum(P.ink,polar(a,197,19),37,34,14,12)
    gear.drum(P.brass,polar(a,197,27),34,38,9,12)
    gear.drum(P.navy,polar(a,197,32),30,32,6,12)
    gear.ring(P.gold,polar(a,197,34),28,2,16)
    gear.gem(P.gold,polar(a,197,36),[11,4,11],null,.9)
    gear.box(P.ruby,polar(a,226,-2),[38,47,6],[0,-a,0])
    gear.box(P.gold,polar(a,230,11),[40,6,5],[0,-a,0])
    gear.gem(P.sun,polar(a,231,-6),[11,15,11],[0,-a,0],.9)
  }
  gear.mesh(track,mat)
  const models=[null,...[1,2,3,4].map(turret)]
  for(let i=0;i<8;i++){
    const anchor=group(track,...polar(OFFSETS[i]*DEG,197,37))
    const barrel=new T.Mesh(models[1],mat)
    barrel.castShadow=true;barrel.receiveShadow=true
    anchor.add(barrel)
    slots.push([anchor,barrel])
  }
  return (w,preview)=>{
    track.rotation.y=-w.bearing*DEG
    for(let i=0;i<8;i++){
      const g=w.guns[i], [mount,barrel]=slots[i]
      const demo=preview?.slot===i, kind=demo?preview.kind:g.kind
      mount.visible=!!kind
      if(!kind)continue
      const goal=demo?OFFSETS[i]:(g.dir-w.bearing)
      mount.rotation.y=-goal*DEG
      barrel.geometry=models[kind]
      barrel.position.z=g.shot*2
      barrel.rotation.x=g.shot*.023
      barrel.scale.setScalar(demo?1.25:i===0?1.23:1.02)
    }
  }
}

function tower(b,x,y,z,r,h,roof,n=12){
  b.drum(P.rust,[x,y+3,z],r+4,r+7,9,n)
  b.drum(P.stone,[x,y+h/2,z],r*.92,r,h,n)
  b.drum(P.wall,[x,y+h*.62,z],r+2,r+1,5,n)
  b.drum(P.gold,[x,y+h-2,z],r+4,r+1,6,n)
  b.drum(P.rust,[x,y+h+2,z],r+3,r+4,4,n)
  for(let j=0;j<n;j++){
    const a=j*TAU/n,s=sin(a),c=cos(a)
    b.box(j%4===0?P.mint:P.navy,[x+s*r*.948,y+h*.78,z+c*r*.948],[r*.26,h*.22,3],[0,a,0],j%4===0?1.9:0)
    if(j%2===0)b.rod(P.brass,[x+s*r*.93,y+8,z+c*r*.93],[x+s*r*.93,y+h,z+c*r*.93],2,2,5)
  }
  b.orb(roof,[x,y+h+5,z],[r+2,r*.9,r+2],n+4)
  b.drum(roof,[x,y+h+r*.78,z],2,r*.74,r*.88,n)
  b.ring(P.gold,[x,y+h+7,z],r+2,2.3,n)
  for(let i=0;i<8;i++){
    const a=i*PI/4
    b.curl(P.sun,[[x+sin(a)*(r+2),y+h+5,z+cos(a)*(r+2)],[x+sin(a)*r*.85,y+h+r*.57,z+cos(a)*r*.85],[x,y+h+r*1.23,z]],[1.2,1.6,.4],5,6)
  }
  b.orb(P.gold,[x,y+h+r*1.19,z],r*.15,9)
  b.rod(P.sun,[x,y+h+r*1.15,z],[x,y+h+r*1.73,z],2.7,.55,7)
}

function city(parent,mat,crew){
  const base=group(parent,0,224,-8), t=new Kit(), flags=[],growth=[]
  t.drum(P.wall,[0,0,0],130,132,35,28)
  t.drum(P.stone,[0,17,0],129,132,8,28)
  t.drum(P.brass,[0,23,0],98,105,14,22)
  t.drum(P.rust,[0,36,0],83,98,19,18)
  t.drum(P.sea,[0,45,0],84,82,6,20)
  for(let i=0;i<16;i++){
    const a=i*TAU/16, p=polar(a,105,28)
    t.box(i%2?P.wall:P.stone,p,[34,17+9*(i%3),23],[0,-a,0])
    t.box(P.rust,polar(a,106,39+5*(i%3)),[37,5,28],[0,-a,0])
    t.box(i%3===0?P.red:P.orange,polar(a,106,42+5*(i%3)),[34,4,24],[0,-a,0])
    t.box(P.navy,polar(a,117,30),[7,13,4],[0,-a,0])
    t.rod(P.mint,polar(a,128,19),polar(a,94,48),1.3,1.5,6,1.4)
  }
  tower(t,-9,43,-22,46,92,P.blue,16)
  tower(t,-67,27,20,21,57,P.sea)
  tower(t,66,27,-56,21,74,P.cobalt)
  tower(t,42,34,48,24,45,P.blue)
  // A sap cistern that stores the city's drinking water.
  t.drum(P.gold,[-14,60,58],24,29,51,10)
  t.orb(P.jade,[-14,89,58],[22,30,22],18,null,1.45)
  t.gem(P.mint,[-14,100,58],[11,29,11])
  t.ring(P.sun,[-14,85,58],24,3,16)
  for(let i=0;i<6;i++){
    const a=i*PI/3
    t.curl(P.gold,[[sin(a)*23-14,69,cos(a)*23+58],[sin(a)*25-14,93,cos(a)*25+58],[-14,117,58]],[3,2,1],5,10)
  }
  for(const [x,z,h,w,c] of [[-9,-22,263,177,P.red],[-94,-44,195,119,P.orange],[93,36,177,103,P.red],[-62,75,128,82,P.orange]]){
    t.rod(P.brass,[x,26,z],[x,h,z],2.9,1.6,7)
    t.gem(P.gold,[x,h+3,z],[4,8,4])
    flags.push(flag(base,mat,x,h-3,z,w,w*.33,c,.27))
  }
  for(let i=0;i<6;i++){
    const a=(i+.43)*TAU/6
    const [x,,z]=polar(a,88)
    tower(t,x,25,z,10,58+i%3*18,i%2?P.red:P.blue,8)
  }
  for(let i=0;i<14;i++){
    const [x,,z]=polar(i*TAU/14,126)
    t.orb(i%3?P.darkleaf:P.leaf,[x,36,z],[10,15,10],8)
    if(i%2===0)t.orb(P.pink,[x+3,44,z],7,8)
  }
  crew.push(...crewDecks(base,t,mat))
  t.mesh(base,mat)
  for(let i=0;i<3;i++){
    const b=new Kit()
    for(let j=0;j<2;j++){
      const a=([-.9,.79,-2.07,2.5,-.15,1.59][i*2+j])
      const [x,,z]=polar(a,100)
      tower(b,x,29,z,15+i*1.7,54+24*i+j*16,j?P.sea:P.blue,10)
    }
    growth.push(b.mesh(base,mat))
  }
  const garden=new Kit()
  for(let j=0;j<10;j++){
    const a=j*TAU/10, [x,,z]=polar(a,122)
    garden.rod(P.oak,[x,16,z],[x,64,z],4,3)
    for(let i=0;i<6;i++){
      const k=i*TAU/6
      garden.orb([P.leaf,P.jade,P.lime][(i+j)%3],[x+10*sin(k),62+5*(i%2),z+10*cos(k)],[7,8,22],8,[i%2?.41:-.5,k,0,'YXZ'])
    }
    garden.orb(P.pink,[x,67,z],9,8)
  }
  const grove=garden.mesh(base,mat)
  return (w,t)=>{
    flags.forEach(f=>f(t))
    growth.forEach((m,i)=>m.visible=w.molts>i)
    grove.visible=!!w.tech[70] || w.aspect===3
  }
}

function ornaments(parent,mat){
  const wheels=[],lanterns=[],swarm=[],pennants=[]
  for(const s of [-1,1]){
    const k=new Kit()
    k.drum(P.navy,[0,0,0],40,39,21,14)
    k.ring(P.brass,[0,12,0],41,6,24)
    k.ring(P.gold,[0,18,0],33,3,24)
    k.drum(P.sea,[0,13,0],27,27,10,14)
    k.gem(P.mint,[0,17,0],[18,23,18],null,1.87)
    for(let j=0;j<12;j++){
      const a=j*PI/6
      k.box(P.gold,polar(a,43,4),[12,13,18],[0,-a,0])
      k.rod(P.sun,polar(a,18,18),polar(a,36,19),2.3)
    }
    const hub=group(parent,s*216,164,15);hub.rotation.z=-s*.72
    wheels.push(k.mesh(hub,mat))
    const garden=new Kit()
    for(let j=0;j<6;j++){
      const a=j*PI/3
      garden.rod(P.leaf,[0,8,0],polar(a,46,28),8,.21,6)
      garden.orb(j%3?P.leaf:P.lime,polar(a,35,25),[13,7,27],8,[.16,-a,0])
    }
    garden.drum(P.rust,[0,12,0],32,26,28,8)
    garden.orb(P.orange,[0,30,0],[30,36,30],13)
    for(let j=0;j<4;j++)garden.ring(P.gold,[0,14+j*13,0],30-Math.abs(j-1)*4,4.1,15)
    garden.orb(P.ink,[0,32,22],12,9)
    garden.orb(P.sun,[0,65,0],9,8,null,1.4)
    lanterns.push(garden.mesh(parent,mat,s*197,147,55))
  }
  const bee=new Kit()
  bee.orb(P.ink,[0,0,0],[10,9,18],10)
  bee.orb(P.sun,[0,0,9],10,10)
  bee.orb(P.gold,[0,0,-5],[10,9,5],8)
  for(const s of [-1,1])bee.orb(P.mint,[s*12,6,0],[15,3,8],8,[0,s*.28,.15],1.34)
  const shape=bee.geometry()
  for(let i=0;i<4;i++){
    const m=new T.Mesh(shape,mat)
    swarm.push(m);parent.add(m)
  }
  const colors=[P.sea,P.pink,P.orange,P.sky,P.leaf]
  for(let i=0;i<5;i++){
    const [x,y,z]=polar((i-2)*.57,151,265)
    const pole=group(parent,x,y,z)
    const b=new Kit()
    b.rod(P.brass,[0,-14,0],[0,98,0],2.8,1.4,6)
    b.gem(P.sun,[0,103,0],[4,8,4])
    b.mesh(pole,mat)
    pennants.push([pole,flag(pole,mat,0,97,0,66,22,colors[i],.55)])
  }
  const orchard=new Kit()
  for(let i=0;i<11;i++){
    const a=i*TAU/11
    const [x,y,z]=polar(a,128,309+(i%3)*6)
    orchard.orb(P.orange,[x,y,z],10,10)
    orchard.orb(P.lime,[x+8,y+9,z],[11,3,6],8,[.1,a,.5])
  }
  const fruit=orchard.mesh(parent,mat)
  return (w,t)=>{
    fruit.visible=!!w.tech[79]
    wheels.forEach((m,i)=>{m.visible=w.aspect===2;m.rotation.y=t*(i?1:-1)*(w.surge?7:3)})
    lanterns.forEach(m=>m.visible=w.aspect===3)
    for(let i=0;i<swarm.length;i++){
      const b=swarm[i],a=t*(1.5+i*.13)+i*1.8
      b.visible=w.aspect===3||w.tech[72]&&i<2
      if(!b.visible)continue
      b.position.set(...polar(a,272+sin(i*19+t*3)*48,226+sin(7*t+i)*36))
      b.rotation.set(.14,PI*.5-a,cos(a*7)*.28)
    }
    pennants.forEach(([pole,wave],i)=>{
      pole.visible=w.medals[i]>0
      if(pole.visible)wave(t)
    })
  }
}

export class Pip {
  constructor(parent,mat,contact){
    this.base=group(parent)
    const body=group(this.base), shell=group(body)
    const gait=group(this.base)
    shell.rotation.y=gait.rotation.y=yaw
    shadow(this.base,contact,0,0,675,720)
    const walk=legs(gait,mat,contact),look=face(shell,mat),open=elytra(shell,mat)
    this.crew=[]
    const rotate=platform(body,mat),grow=city(body,mat,this.crew)
    const spines=new Kit()
    for(let i=0;i<18;i++){
      const a=i*TAU/18
      spines.rod(P.gold,polar(a,203,153),polar(a,257,174),14,.8,6)
    }
    const armor=spines.mesh(body,mat)
    const dress=ornaments(body,mat)
    let enamel=0
    this.helloAt=-10
    this.greet=t=>{this.helloAt=t}
    this.update=(w,t,travel,settings,land,preview)=>{
      const choice=preview?.lacquer??w.lacquer
      if(enamel!==choice){lacquer(this.base,choice);enamel=choice}
      const stride=travel/172, step=stride*TAU
      const idle=+(w.phase!==0)
      const motion=settings.reduced?.24:1
      const bob=sin(step*2-1)*4.1*(1-idle)*motion+sin(t*2)*2.4
      const hurt=(settings.flashes?0:w.hurt/10)
      body.position.y=bob
      body.rotation.z=(sin(step)*.028*(1-idle)+hurt*.038)*motion
      body.rotation.x=sin(step*2)*.009*motion
      const age=(t-this.helloAt)/(settings.reduced?.44:1)
      const greet=age>=0&&age<1.48?Math.sin(age/1.48*PI)*(.65+.35*sin(age*12)):0
      look(t,step,hurt,idle,greet,settings.fruit)
      dress(w,t)
      walk(stride,bob,idle,(x,z)=>land(x*cos(yaw)+z*sin(yaw),-x*sin(yaw)+z*cos(yaw)))
      open(t,smooth(Math.min(w.wings/18,(91-w.wings)/14)))
      rotate(w,preview)
      grow(w,t)
      for(const person of this.crew)person.update(t,greet)
      armor.visible=!!w.tech[22]||w.aspect===1
    }
  }
}
