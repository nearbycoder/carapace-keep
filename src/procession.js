import {P, Kit, PI, DEG, TAU} from './model.js'
const {sin,cos}=Math

// Families travel at Pip's heel. The same cupola and white signal flag are
// visible both on the arriving craft and in the growing line on the bridge.
export function traveller(rill){
  const k=new Kit()
  const color=rill?0xe53a28:P.sky
  k.orb(0x481934,[0,3,0],[32,21,41],12)
  k.orb(color,[0,14,-7],[34,28,39],14)
  k.orb(rill?P.ruby:P.navy,[0,2,27],[23,19,21],12)
  for(const s of [-1,1]){
    k.orb(P.ink,[s*13,9,39],[9,8,9],9)
    k.orb(P.white,[s*13,11,44],[6,5,6],8,null,1.84)
    k.curl(P.gold,[[s*18,-5,35],[s*28,-3,51],[s*12,6,56]],[5,3,.3],6,6)
    k.box(P.oak,[s*26,24,-10],[22,16,38],[0,0,-s*.24])
    k.box(P.gold,[s*29,31,-10],[16,5,29],[0,0,-s*.24])
    k.rod(P.wall,[s*25,24,-24],[s*20,64,-24],2,2,5)
  }
  k.drum(P.brass,[0,38,-9],22,25,7,10)
  k.orb(P.pale,[0,44,-10],[19,21,18],12)
  k.orb(P.leaf,[0,58,-12],[25,13,24],10)
  k.ring(P.gold,[0,60,-12],25,3,12)
  k.rod(P.oak,[0,60,-21],[0,102,-21],2.3,1.7,6)
  k.box(P.pale,[13,95,-21],[27,16,3],[.1,.16,-.15])
  k.gem(P.mint,[0,102,-21],6,null,1.67)
  k.orb(P.navy,[0,29,17],[11,16,12],9)
  k.orb(P.oak,[0,45,18],[9,11,10],10)
  k.orb(P.saffron,[0,51,17],[12,7,13],9)
  return k.geometry()
}

export function carriage(index,t,stretch){
  const file=index%3-1,rank=Math.floor(index/3),heading=34*DEG
  const depth=516+rank*148+(index%3===1?55:0)+sin(t*2.2+index)*12
  const width=file*160+sin(t*1.35+index*2)*14
  const x=sin(heading)*depth+cos(heading)*width
  const z=-cos(heading)*depth+sin(heading)*width
  return [x,29+sin(12*t+index*7)*2,z*(1+(stretch-1)*.53)]
}

export function husk(){
  // An empty shell runs on salt flame. The glowing fissure across it
  // makes its silhouette different from the living red-backed travelers.
  const k=new Kit()
  k.orb(0x28162c,[0,0,3],[32,25,41],12)
  k.orb(0xff4516,[0,13,-4],[28,24,38],12,null,1.79)
  for(const s of [-1,1]){
    k.orb(0x492340,[s*17,18,-11],[17,21,34],10,[.02,-s*.25,0])
    k.rod(0xffeabe,[s*28,11,12],[s*43,26,-28],7,1,5)
    k.curl(0xf7b275,[[s*20,21,-24],[s*29,20,5],[s*15,20,32]],[3,4,1],5,5)
    k.gem(0xffbf36,[s*14,14,33],[10,5,13],[0,.02,s*.2],2.1)
    k.rod(P.iron,[s*12,-4,30],[s*21,-3,57],7,.3,4)
  }
  for(let j=0;j<4;j++){
    k.gem(j%2?0xffb730:0xff4221,[0,36,-29+j*16],[5,22-j*2,9],[.72,0,0],1.85)
  }
  return k.geometry()
}
