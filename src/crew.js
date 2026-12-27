// Two inhabitants of the ramparts. Their balconies are part of the city
// mesh. The close camera follows the corresponding deck through Pip's gait.
import { Kit, P, PI, TAU, DEG, group, flag, smooth } from './model.js'
const {sin,cos}=Math
const stain=0x482039,hair=0x321827,umber=0x6b3432,leather=0x9c4528,garnet=0x8f2036
const cocoa=0xa95130,honey=0xe39756,amber=0xffb542,linen=0xffedc0,azure=0x242471

function balcony(k,x,y,z,angle,scout){
  const leg=scout?P.red:P.sea
  k.drum(P.oak,[x,48,z],6,12,14,10)
  k.drum(P.stone,[x,(y+41)/2,z],6,7,y-41,12)
  for(let j=0;j<12;j++){
    const a=j*TAU/12
    k.rod(P.brass,[x+sin(a)*7,40,z+cos(a)*7],[x+sin(a)*6,y-8,z+cos(a)*6],.53,.56,5)
    if(j%2)k.box(azure,[x+sin(a)*6.2,y-22,z+cos(a)*6.2],[2.1,10,1],[0,a,0])
    k.rod(P.rust,[x+sin(a)*5,y-14,z+cos(a)*5],[x+sin(a)*12,y-3,z+cos(a)*12],1.4,.73,6)
    k.rod(P.gold,[x+sin(a)*12,y,z+cos(a)*12],[x+sin(a)*12,y+5.5,z+cos(a)*12],.44,.33,7)
    k.orb(P.sun,[x+sin(a)*12,y+5.6,z+cos(a)*12],.71,8)
    if(j%3===1)k.gem(P.mint,[x+sin(a)*12.7,y-2.5,z+cos(a)*12.7],[1.4,2.2,1.3])
  }
  k.ring(P.gold,[x,y-11,z],7,.72,12)
  k.drum(P.gold,[x,y-4.1,z],13,9,2.4,16)
  k.drum(leg,[x,y-2.3,z],13.1,13.1,2,16)
  k.drum(P.gold,[x,y-1,z],13.8,13.8,1.1,16)
  k.drum(P.oak,[x,y-.3,z],13,13,.7,20)
  k.ring(P.brass,[x,y+.03,z],10.5,.3,20)
  for(let j=0;j<5;j++)k.box(P.rust,[x+(j-2)*4.4,y+.06,z],[.23,.15,j===2?24:20])
  k.ring(P.gold,[x,y+5.25,z],12,.35,24)
  k.ring(P.rust,[x,y+3.92,z],12,.18,24)
  // Two signal rods above the rear of each platform.
  const a=angle*DEG
  for(const s of [-1,1]){
    const px=x-8*sin(a)+s*7*cos(a),pz=z-8*cos(a)-s*7*sin(a)
    k.rod(P.brass,[px,y,pz],[px,y+27,pz],.45,.31,7)
    k.gem(P.sun,[px,y+27,pz],[.89,1.7,.89])
  }
}

function boots(k,scout){
  for(const sign of [-1,1]){
    const x=sign*(scout?1.65:2.1)
    k.rod(azure,[x,1.2,sign*.46],[sign*1.41,8.2,0],1.15,1.63,11)
    k.rod(stain,[x,1,sign*.46],[x,4.38,sign*.26],1.19,1.47,12)
    k.orb(hair,[x,1,sign*.45+.6],[1.4,1.05,2.05],12,[0,sign*.29,0])
    k.drum(leather,[x,4.42,sign*.26],1.53,1.54,.76,10)
    k.ring(P.gold,[x,4.48,sign*.26],1.52,.15,10)
  }
}
function outfit(k,scout){
  const coat=scout?azure:garnet,breadth=scout?3.2:4.1
  k.drum(coat,[0,-1,0],breadth-.64,breadth+.6,3.8,16)
  k.drum(P.gold,[0,-2.78,0],breadth+.56,breadth+.63,.24,16)
  k.drum(coat,[0,2.7,0],breadth+.57,breadth-.7,5.65,16)
  k.orb(scout?0x152981:0x8e1c2c,[0,4.4,0],[breadth+1,2.24,breadth+.2],15)
  k.rod(cocoa,[0,4,0],[0,7.6,0],2,1.56,12)
  k.drum(umber,[0,.09,0],breadth-.12,breadth,1.64,16)
  k.ring(P.gold,[0,.66,0],breadth-.16,.15,16)
  k.box(P.gold,[0,.07,breadth],[1.85,1.33,.33])
  k.box(P.oak,[0,.1,breadth+.22],[1,.66,.2])
  for(const s of [-1,1]){
    k.rod(P.gold,[s*1.22,1,breadth-.7],[s*2.66,5,breadth-.15],.15,.21,7)
    k.box(leather,[s*(breadth-.1),-.6,1.75],[1.5,2.1,2],[0,s*.85,0])
    k.orb(P.gold,[s*breadth,-.2,2.5],.31,7)
    if(!scout){
      k.drum(P.gold,[s*3.17,5,0],2.6,2.88,1.4,9,[0,0,-s*.33])
      k.orb(0xd68129,[s*3.17,5.69,0],[2.6,.82,2.63],10,[0,0,-s*.33])
    }
  }
  k.curl(leather,[[3.13,5,.8],[1.8,4,breadth+.14],[-2.2,.6,breadth-.8],[-2.9,.1,1.5]],[.54,.65,.58,.5],8,12)
  k.gem(P.gold,[.55,2.98,breadth+.07],[.66,.9,.33])
  if(scout){
    for(let i=0;i<3;i++)k.ring(i===2?0x3c42b8:0x342381,[0,5.6+i*.48,.28],3.45-i*.12,.7,22,[PI/2,.13,i===1?.26:-.13])
    k.curl(P.gold,[[-3.6,5.48,.9],[-2.43,5.05,2.88],[.15,4.4,3.9],[2.8,5,2.77],[3.5,5.5,1.22]],[.13,.14,.14,.14,.13],5,16)
    k.gem(P.jade,[-1.5,4.1,3.78],[.67,.88,.53])
  }else{
    for(let i=0;i<3;i++)for(let j=-2;j<=2;j++){
      const x=j*1.37
      k.orb(i===2?P.gold:0xd68c38,[x,1.44+i*1.21,breadth+.02-x*x*.079],[.82,.95,.4],7)
    }
    k.drum(garnet,[0,6,-.66],4.65,3.45,1.86,16)
    k.ring(P.sun,[0,6.86,-.66],4.63,.17,16)
  }
}
function face(parent,mat,scout){
  const pivot=group(parent,0,7.5,.3),head=group(pivot,0,2.43,0)
  const k=new Kit(),skin=scout?0xc46b3e:0xa64f2c, eyes=[]
  k.orb(skin,[0,0,0],[4.1,4.49,3.91],26)
  k.orb(skin,[0,-1.22,.56],[3.72,2.83,3.46],22)
  k.orb(hair,[0,1.51,-1.02],[4.74,4.93,4.44],20)
  for(const s of [-1,1]){
    k.orb(skin,[4*s,-.66,.24],[.92,1.27,.52],10)
    k.orb(cocoa,[4.15*s,-.6,.61],[.46,.7,.26],10)
    k.ring(P.gold,[4.26*s,-1.78,.82],.63,.14,15,[0,s*.4,0])
    if(scout){
      k.gem(P.gold,[4.27*s,-2.92,.93],[.58,1.03,.29])
      k.gem(P.jade,[4.27*s,-2.92,1.04],[.48,.76,.32])
    }
    const e=group(head,1.65*s,-.13,3.6)
    e.rotation.y=s*.35
    const wink=new Kit()
    wink.orb(hair,[0,.13,0],[1.18,1.17,.42],14)
    wink.orb(linen,[0,-.01,.1],[1.07,1.03,.44],14)
    wink.orb(0x562222,[-s*.08,.09,.37],[.77,.99,.4],14)
    wink.orb(0x150f25,[-s*.08,.17,.56],[.57,.77,.3],14)
    wink.orb(0xfffbd6,[.21,.45,.84],.216,9,null,1.34)
    wink.orb(P.sun,[-.39,-.18,.79],.074,8,null,1.23)
    wink.mesh(e,mat)
    eyes.push(e)
    k.curl(hair,[[s*.59,1.53,3.68],[s*1.44,1.71,3.56],[s*2.36,1.69,3.16],[s*3.02,1.35,2.53]],[.09,.23,.25,.05],7,12)
    k.orb(0xc8643c,[2.44*s,-1.25,3.1],[.68,.34,.23],9,[0,s*.6,0])
    if(scout)for(let i=0;i<3;i++)k.orb(0x843429,[s*(2.49-.3*i),-1.19-.15*(i%2),3.33+.17*i],.076,6)
    for(let j=0;j<5;j++){
      const a=.3+j*.36
      const x=s*(3.57+sin(a)*.93),y=2.97-j*1.19
      k.orb(j%2?hair:0x412131,[x,y,-.89+sin(a*2.61)],[1.46,1.52,1.94],11,[.23,0,s*.39])
    }
    k.curl(hair,[[s*1.82,3.7,2],[s*3.86,2.2,1.78],[s*3.74,.06,1.9],[s*3.61,-.74,1.32]],[.7,.93,.45,.04],9,15)
  }
  k.orb(0xc45e34,[0,-.93,4.01],scout?[.46,.4,.44]:[.8,.62,.87],13)
  k.curl(0x662336,[[-1.55,-1.79,3.55],[-.25,-2.18,3.79],[.73,-2.07,3.72],[1.54,-1.61,3.55]],[.04,.43,.33,.04],9,14)
  k.curl(0xffe8be,[[-1.24,-1.86,3.72],[-.21,-1.97,4.083],[.82,-1.87,3.885],[1.4,-1.66,3.65]],[.02,.137,.134,.04],8,13)
  if(scout){
    k.orb(0xff9812,[0,4.16,-1.36],[5.75,3.37,5.8],22,[.08,-.18,-.14])
    k.drum(amber,[0,3.46,-.65],5.74,5.43,1.79,25)
    for(let i=0;i<3;i++)k.ring(i%2?P.saffron:0xe96d10,[0,3.23+i*.7,-.93],5.34,.43,24,[PI/2,-.09,.081*i])
    k.ring(leather,[0,4.6,-.94],5.71,.58,26)
    for(const s of [-1,1]){
      k.orb(P.brass,[s*2.24,4.47,4.38],[2.29,2.12,.84],20,[0,s*.28,0])
      k.orb(0x28505f,[s*2.25,4.5,4.82],[1.97,1.84,.73],18,[0,s*.28,0])
      k.ring(P.gold,[s*2.31,4.5,5.31],1.9,.26,22,[0,s*.28,0])
      k.orb(0x7dcfc9,[s*2.25-.53,5.13,5.45],[.81,.4,.2],10,[0,s*.28,-.55],1.2)
      for(let i=0;i<3;i++)k.orb(P.sun,[s*(3.98-i*.32),4.54-i*.74,4.56],.16,7)
    }
    k.curl(hair,[[2.81,3,2.52],[.91,2.85,3.81],[-1.73,2.5,3.53],[-2.99,1.35,2.74]],[.53,.63,.41,.02],10,14)
  }else{
    k.orb(0x252374,[0,4.09,-1.1],[5.04,3.64,5.13],22,[.09,.19,.15])
    k.drum(azure,[0,3.35,-.53],5.2,5,1.88,23)
    k.ring(P.gold,[0,2.6,-.54],4.96,.19,23)
    k.ring(P.gold,[0,4.19,-.54],5.19,.23,23)
    for(let i=0;i<20;i++)k.gem(P.gold,[sin(i*PI/10)*5.21,3.44,cos(i*PI/10)*5.21-.58],[.38,.61,.32],null,.9)
    k.orb(hair,[0,-3.12,1.36],[3.91,2.66,3.04],18)
    for(let j=-4;j<=4;j++){
      const a=j*.3
      k.orb(Math.abs(j)<2?0x96867e:0x5e4342,[3.58*sin(a),-3.39+.23*Math.abs(j),3.97*cos(a)+.18],[1.01,2.14,.7],11,[.1,a,0])
    }
    for(const s of [-1,1])k.curl(0x402333,[[0,-1.33,4.45],[s*1.27,-1.33,4.41],[s*2.28,-1.81,3.95],[s*3.45,-1.21,2.92]],[.45,.79,.53,.03],10,12)
    k.curl(0xfcd6ae,[[-1.06,-2.19,4.87],[-.11,-2.39,4.97],[1.2,-2.07,4.82]],[.02,.18,.01],7,11)
  }
  k.mesh(head,mat)
  return {pivot,eyes,tail:scout?flag(head,mat,-4.3,5.75,-3.9,14,3.5,P.saffron,2.4):null}
}

function arm(body,mat,scout,s){
  const shoulder=group(body,(scout?3.36:4.03)*s,4.23,0),fore=group(shoulder,0,-3.7,0)
  const top=new Kit(),sleeve=new Kit()
  const coat=scout?0x2b2c7c:0x8e2235
  top.orb(coat,[0,-1.12,0],[1.41,2.46,1.41],14)
  top.drum(P.gold,[0,-2,0],1.46,1.41,.58,13)
  top.rod(scout?honey:cocoa,[0,-2.26,0],[0,-4,0],1.12,.88,11)
  top.mesh(shoulder,mat)
  sleeve.orb(scout?honey:cocoa,[0,0,0],1.03,11)
  sleeve.drum(leather,[0,-1.63,0],1.17,1.01,2.13,11)
  for(const y of [-.69,-2.36])sleeve.ring(P.gold,[0,y,0],1.12,.16,12)
  sleeve.orb(umber,[0,-3.16,0],[1.08,1.24,1.05],13)
  sleeve.orb(stain,[-s*.78,-3.19,.67],[.53,.72,.61],8)
  if(s===-1){
    for(let j=0;j<4;j++){
      const x=(j-1.5)*.51
      const end=[x*1.56,-4.78+.29*Math.abs(j-1.4),.31]
      sleeve.rod(umber,[x,-3.42,.15],end,.35,.27,8)
      sleeve.orb(scout?honey:cocoa,end,.31,9)
    }
  }
  sleeve.mesh(fore,mat)
  let prop
  if(s===1){
    const item=new Kit()
    if(scout){
      // A little brass sight with three draw tubes and a green objective.
      item.drum(leather,[0,0,0],1.14,.93,3.68,14)
      item.drum(P.gold,[0,3,0],1.34,1.18,2.52,14)
      item.drum(P.brass,[0,4.94,0],1.68,1.35,1.38,14)
      item.drum(0x11707b,[0,5.66,0],1.53,1.51,.35,14,null,1.51)
      item.drum(P.brass,[0,-2.66,0],.92,.78,1.89,12)
      for(const [y,r] of [[5.5,1.68],[3.94,1.36],[1.7,1.2],[-1.64,.97],[-3.51,.81]])item.ring(P.gold,[0,y,0],r,.19,14)
    }else{
      // The engineer's pin hammer.
      item.drum(leather,[0,.48,0],.48,.62,8.3,11)
      item.drum(P.gold,[0,-4,0],.66,.6,1,9)
      item.gem(P.mint,[0,-4.6,0],.58)
      item.box(0x343047,[0,4.9,0],[2.31,2.74,5.96])
      for(const j of [-1,1]){
        item.box(P.brass,[0,4.9,j*2.34],[2.64,3,.61])
        item.box(P.gold,[0,4.9,j*3.2],[2.43,2.79,.39])
      }
      item.gem(P.sun,[1.29,4.9,0],[.35,1.12,1.16],null,1)
    }
    prop=item.mesh(fore,mat,.18,-3.36,.75)
  }
  return (t,wave)=>{
    if(s===-1){
      shoulder.rotation.z=-.47-wave*(.91+sin(t*9)*.16)
      shoulder.rotation.x=-.21-wave*.33
      fore.rotation.x=-.37-wave*.29
      fore.rotation.z=-.1-wave*(1.56+sin(t*9)*.29)
    }else{
      shoulder.rotation.z=.51
      shoulder.rotation.x=-.48-.09*sin(t*2)
      fore.rotation.x=-.69+sin(t*2.2)*.2
      prop.rotation.x=1.43+.28*cos(t*1.62)
      prop.rotation.z=.32
    }
  }
}

function figure(stage,mat,scout){
  const root=group(stage),body=group(root,0,8.26,0)
  const a=new Kit(),b=new Kit()
  boots(a,scout);outfit(b,scout)
  a.mesh(root,mat);b.mesh(body,mat)
  const head=face(body,mat,scout)
  const arms=[arm(body,mat,scout,-1),arm(body,mat,scout,1)]
  return {root,animate(t,wave){
    const breath=sin(t*2.6)
    body.position.y=8.26+.13*breath+.41*wave
    body.rotation.z=.026*sin(t*1.77)+wave*.12
    body.rotation.y=.08*cos(t*1.1)
    head.pivot.rotation.y=(1-wave)*(.46*sin(t*.88)+.12*sin(t*2.86))
    head.pivot.rotation.x=-.06+.1*sin(t*1.7)-.12*wave
    head.pivot.rotation.z=.058*cos(t*2.4)
    const blink=1-.97*Math.pow(Math.max(0,cos(1+t*1.71+.3*sin(t*3))),167)
    for(const eye of head.eyes)eye.scale.y=blink
    for(const move of arms)move(t,wave)
    head.tail?.(t)
  }}
}

function miniature(parent,mat,scout){
  const b=new Kit()
  b.drum(scout?azure:garnet,[0,7,0],5,4,14,7)
  b.orb(cocoa,[0,17,0],[4.5,5,4.5],7)
  b.orb(scout?P.saffron:azure,[0,22,-1],[6,4,6],8)
  b.ring(P.gold,[0,21,0],5,.72,8)
  b.rod(P.gold,[4,13,0],[7,17,7],1.42,1.69,6)
  b.rod(scout?azure:garnet,[-4,13,0],[-9,17,3],2,1.25,5)
  return b.mesh(parent,mat)
}

export function crewDecks(base,town,mat){
  return [[-44,117,110,-22,true],[87,125,79,48,false]].map(([x,y,z,yaw,scout])=>{
    balcony(town,x,y,z,yaw,scout)
    const stage=group(base,x,y,z)
    stage.rotation.y=yaw*DEG
    const mark=group(stage,0,13,0)
    const tiny=miniature(stage,mat,scout)
    let detail
    return {mark,yaw,focus:false,
      update(t,greet){
        if(this.focus&&!detail)detail=figure(stage,mat,scout)
        tiny.visible=!this.focus
        if(!detail)return
        detail.root.visible=this.focus
        if(this.focus){
          const phase=t+(scout?0:4.88)
          const wave=Math.max(greet,smooth((sin(phase*.82)-.58)*3.8))
          detail.animate(phase,wave)
        }
      }
    }
  })
}
