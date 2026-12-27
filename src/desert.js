import { landmarks } from './landmarks.js'
import { Sightlines } from './sightlines.js'
import { T, Kit, P, V, PI, TAU, DEG, random, group, flag, shadow, clamp, polar } from './model.js'

const {sin,cos}=Math
const sx=sin(34*DEG),sz=cos(34*DEG)
export const biomes=[
  // sand, ridges, deep, sun, stone, plants, haze
  [0xffc674,0xfc9958,0xc25a39,0xffefbd,0xbf5336,0x15817a,0xffe5be],
  [0xffe3a5,0xeab36d,0x9e6555,0xffedc0,0xb05746,0x047d72,0xffedcb],
  [0xababd2,0x817ab1,0x57416f,0xffc79d,0x733954,0x37cead,0xdfbded],
  [0xffaa61,0xd67453,0x743246,0xffeba4,0x7c3241,0xc0b164,0xffb882],
]
function sand(scene,grain){
  const geo=new T.PlaneGeometry(6500,5400,174,148)
  geo.rotateX(-PI/2)
  const mat=new T.MeshStandardMaterial({roughness:1,metalness:0})
  const u={uD:{value:0},uTone:{value:0},uWatch:{value:0},uTide:{value:0},uPepper:{value:grain},uLo:{value:new T.Color()},uHi:{value:new T.Color()},uDark:{value:new T.Color()}}
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u)
    const header=`
      varying vec2 vSand;
      varying float vSlope;
      uniform float uD;
      uniform float uTone;
      uniform float uTide;
      uniform float uWatch;
      uniform sampler2D uPepper;
      vec2 ride(vec2 p){
        return p-vec2(.559193,-.829038)*uD;
      }
      float dune(vec2 p){
        if(uTone==4.)return 0.;
        float wall=smoothstep(770.,1730.,length(p*vec2(1.,1.08)));
        p=ride(p);
        return wall*(65.+45.*sin(.008*p.x+.005*p.y+1.8*sin(.005*p.y))+
          62.*cos(.004*p.x-.009*p.y)+36.*sin(.011*p.y+.007*p.x));
      }
    `
    s.vertexShader=header+s.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      vec2 xz=position.xz;
      objectNormal=normalize(vec3(dune(xz-vec2(4.,0.))-dune(xz+vec2(4.,0.)),8.,dune(xz-vec2(0.,4.))-dune(xz+vec2(0.,4.))));
      vSlope=objectNormal.x;
    `).replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vSand=ride(position.xz);
      transformed.y=dune(position.xz);
    `)
    s.fragmentShader=header+`
      uniform vec3 uLo;
      uniform vec3 uHi;
      uniform vec3 uDark;
      float speck(vec2 p){
        return texture2D(uPepper,p/256.).r;
      }
      float valueNoise(vec2 p){
        vec2 h=floor(p),d=fract(p);
        d=d*d*(3.-2.*d);
        return mix(mix(speck(h+.5),speck(h+vec2(1.5,.5)),d.x),
        mix(speck(h+vec2(.5,1.5)),speck(h+1.5),d.x),d.y);
      }
      vec3 sea(vec2 p,float n,float latitude) {
        vec2 water=p*.033;
        float t=uTide;
        float offset=sin(.47*water.x+sin(water.y*.83-t*.44)+t*.5);
        float caustic=cos(water.x*.83+1.72*sin(water.y*.67+t*.66)+t*.37);
        float lace=sin(water.y*.62+t*.59+offset*2.1);
        float shimmer=sin(.16*p.y+sin(.081*p.x+.39*t)*3.+5.*n+t);
        float waves=.41+.33*lace+.21*caustic+.12*shimmer;
        vec3 waterTint=mix(vec3(.008,.115,.215),vec3(.011,.61,.49),.23+.55*n+(1.-latitude)*.38);
        waterTint+=vec3(.05,.105,.13)*(waves+.75*pow(max(0.,shimmer),12.));
        waterTint+=vec3(.36,.46,.35)*pow(max(0.,.4*caustic+.6*lace),5.);
        waterTint+=vec3(.57,.37,.19)*pow(max(0.,lace*.32+shimmer*.68),19.);
        return waterTint;
      }
    `+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=vSand;
      float n=valueNoise(p*.0028)*.64+valueNoise(p*.009)*.27+valueNoise(p*.023)*.09;
      float wash=sin(p.y*.013+p.x*.005+4.*n+sin(p.x*.006));
      float r = p.y*.27+p.x*.058+n*11.+sin(p.x*.028)*1.4+sin(p.y*.019)*2.;
      float ripple = max(0.,sin(r))*max(.0,cos(n*18.))*.135;
      float fleck=speck(.47*p)-.5;
      float ridges = .21*wash+.08*sin(p.y*.027+p.x*.012+7.*n);
      float sun = smoothstep(-.8,.87,vSlope*1.1+(n-.53)*1.9+ridges);
      vec3 color=mix(uLo,uHi,sun);
      color=mix(color,uDark,.52*smoothstep(.68,1.,n)+.19*(1.-smoothstep(-1.,-.8,wash)));
      float line=abs(p.x*.829038+p.y*.559193);
      float lane=smoothstep(160.,650.,line);
      color*=1.-ripple+.105*fleck+.026*step(.9,speck(p*.135));
      color+=.11*pow(max(0.,wash),17.)*uHi;
      if(uTone==1.){
        float water=smoothstep(.51,.58,n+.28*lane+.05*wash-.23);
        color=mix(color,sea(p,n,lane),water);
        color+=vec3(.15,.27,.18)*smoothstep(.001,.024,water)*(1.-smoothstep(.03,.49,water));
      }
      if(uTone==2.){
        float dust=step(.967,speck(p*.24))*smoothstep(.42,.72,n);
        float crystal=abs(sin(.013*p.y+.017*p.x+sin(.003*p.y)+2.*n));
        color+=vec3(.03,.19,.19)*pow(1.-crystal,18.)*lane;
        color+=vec3(.18,.2,.17)*dust;
      }
      if(uTone==3.){
        float sediment=pow(max(0.,cos(n*23.+.006*p.x+sin(.009*p.y))),6.);
        float salt=smoothstep(.46,.73,n+.09*lane-.11*wash);
        color=mix(color,vec3(.96,.73,.58),salt*.8);
        color+=vec3(.13,.07,.04)*sediment;
        float fracture=abs(sin(n*17.+p.y*.008+p.x*.005+sin(p.x*.017)));
        float lava=(1.-smoothstep(.01,.16+.1*lane,fracture))*smoothstep(.28,.66,n+lane*.2);
        color=mix(color,vec3(.34,.04,.014),lava*.67);
        color+=vec3(1.62,.282,.006)*pow(lava,4.)*(.9+.16*sin(p.x*.03+uTide*2.));
      }
      if(uTone==4.){
        float along=p.y*.829038-p.x*.559193;
        vec2 tile=vec2(line/191.,along/112.);
        tile.x+=.5*mod(floor(tile.y),2.);
        vec2 edge=abs(fract(tile)-.5);
        float grout=smoothstep(.476,.5,max(edge.x,edge.y));
        float big=smoothstep(.48,.495,abs(fract(along/448.-.5)-.5));
        float m=speck(floor(tile)+.5);
        vec3 path=mix(vec3(.63,.31,.185),vec3(.95,.67,.355),.43+.21*n+.32*m);
        path*=1.-.28*grout-.21*big+.085*fleck+.026*wash;
        float band=abs(line-522.);
        if(band<38.){
          path=vec3(.26,.066,.06);
          if(band<29.)path=vec3(.035,.182,.257);
          if(band<17.-abs(fract(along/53.)-.5)*60. || abs(band-27.)<3.)path=vec3(1.,.51,.075);
        }
        float channel=smoothstep(660.,1420.,line);
        vec3 tide=sea(p,n,channel);
        tide+=vec3(.22,.26,.15)*(1.-smoothstep(664.,750.+n*124.,line))*(.71+.32*wash);
        color=line<660.?path:tide;
      }
      if(uWatch>0.){
        float moon=dot(color,vec3(.28,.56,.16));
        color=mix(color*.41,moon*vec3(.27,.32,.84),.46+uWatch*.12);
        color+=vec3(.02,.025,.12)*pow(max(0.,wash),5.);
      }
      diffuseColor.rgb=color;
    `)
  }
  const floor=new T.Mesh(geo,mat)
  floor.receiveShadow=true
  scene.add(floor)
  return (travel,b,t,sea,night)=>{
    u.uWatch.value=night
    u.uD.value=travel;u.uTone.value=sea?4:b;u.uTide.value=t
    const [hi,lo,dark]=biomes[b];u.uHi.value.set(hi);u.uLo.value.set(lo);u.uDark.value.set(dark)
  }
}

function stone(b,x,z,r,h,c,seed=0){
  const n=5+seed%3
  const rot=[seed*.03,seed*2.1,.13*sin(seed)]
  b.drum(c,[x,h*.32,z],r*.82,r,h*.95,n,rot)
  b.drum(0xf2975c,[x+r*.05,h*.71,z],r*.76,r*.85,h*.21,n,rot)
  b.drum(c,[x+r*.08,h*.87,z],r*.61,r*.74,h*.23,n,rot)
}
function palm(b,x,z,size,rng){
  const top=size*(1+rng()*.5)
  const k=rng()*32-16
  b.curl(P.rust,[[x,-4,z],[x+k,top*.43,z+4],[x+k,top,z]],[size*.12,size*.067,size*.063],6,7)
  for(let i=0;i<10;i++){
    const a=i*TAU/10+top*.7
    const w=(i%2?.48:.69)*size
    b.curl([P.leaf,0x43954e,0x057968,0x53b376][i%4],[[x+k,top,z],[x+k+cos(a)*w*.58,top+w*.24,z+sin(a)*w*.58],[x+k+cos(a)*w,top-w*(.21+rng()*.55),z+sin(a)*w]],[4,size*.103,.2],5,6,.47)
  }
  b.orb(P.orange,[x+k,top-5,z],size*.115,7)
}
function ruin(b,seed){
  const h=180+seed*7
  b.drum(P.oak,[0,18,0],88,110,49,6)
  b.drum(P.wall,[0,47,0],83,92,22,6)
  b.drum(P.stone,[0,h*.54,0],51,74,h*.75,6)
  b.drum(P.rust,[0,h*.8,0],63,65,25,6)
  b.drum(P.brass,[0,h*.85,0],67,62,14,6)
  b.drum(P.wall,[0,h*.94,0],56,68,h*.14,6)
  b.drum(P.stone,[0,h,0],47,51,16,6)
  b.gem(P.blue,[0,h+12,0],[28,27,29],null,.41)
  for(let i=0;i<6;i++){
    const a=i*PI/3+PI/6
    b.box(P.rust,polar(a,55,h*.62),[15,h*.26,7],[0,-a,0])
    b.box(P.jade,polar(a,59,h*.67),[6,h*.14,5],[0,-a,0])
  }
}
function camp(scene,mat,contact){
  const root=group(scene),b=new Kit()
  b.drum(P.brass,[0,4,0],112,117,18,12)
  b.drum(P.stone,[0,23,0],94,109,32,12)
  b.drum(P.wall,[0,55,0],60,76,58,12)
  b.orb(P.cobalt,[0,83,0],[62,49,62],16)
  b.ring(P.sun,[0,85,0],60,4)
  b.rod(P.brass,[0,100,0],[0,190,0],4,2)
  const wave=flag(root,mat,0,188,0,93,27)
  for(let i=0;i<6;i++){
    const a=i*TAU/6
    b.drum(P.rust,polar(a,89,41),21,23,37,10)
    b.rod(P.gold,polar(a,87,62),polar(a,131,72),13,10,10)
    b.gem(P.mint,polar(a,94,45),7)
  }
  b.mesh(root,mat);shadow(root,contact,0,0,332,310)
  return {root,wave}
}
export class Desert {
  constructor(scene,mat,contact,texture){
    this.sightlines=new Sightlines(mat)
    const cover=this.sightlines.material
    const floor=sand(scene,texture),rng=random(722)
    const islands=[]
    for(let i=0;i<40;i++){
      const m=group(scene),k=new Kit(), edge=i<20?1:-1
      const side=edge*(i%4===0?1090+rng()*360:735+rng()*620)
      const along=(i%20)*208-2000+rng()*120
      const seed=Math.floor(rng()*11)
      if(i%5===0 || i===14){
        ruin(k,seed)
        k.box(P.wall,[93,13,55],[53,52,124],[.31,.61,.13])
        k.box(P.stone,[110,22,-50],[47,48,130],[-.24,.45,-.21])
      }else if(i%3===0){
        for(let j=0;j<3;j++)palm(k,rng()*145-60,rng()*131-72,70+rng()*94,rng)
      }else{
        const h=65+rng()*175
        for(let j=0;j<5;j++){
          const r=24+rng()*75
          stone(k,rng()*182-91,rng()*164-82,r,h*(1-.14*j),j%2?0xbb5542:0xcd6942,j)
        }
      }
      for(let j=0;j<8;j++){
        const x=rng()*330-165,z=rng()*280-140
        k.gem(j%3?0xa64731:P.wall,[x,13,z],[19+rng()*32,8+rng()*34,15+rng()*27],[.2,rng()*3,.3],0)
      }
      k.mesh(m,cover)
      shadow(m,contact,22,30,354,359)
      islands.push({m,side,along})
    }
    // Repeated strips of hand-placed desert litter are far cheaper than a
    // separate object per pebble. The floor uses the same travel coordinate.
    const gravel=[]
    for(let j=0;j<8;j++){
      const k=new Kit()
      for(let i=0;i<120;i++){
        const x=(rng()-.5)*3500,z=(rng()-.5)*560
        const scale=2+5*rng()+(Math.abs(x)>686?10*rng():0)
        for(let l=0;l<1+Math.floor(rng()*4);l++){
          const p=scale*(.7+rng()*.9)
          k.gem([0xc65b35,0xffe6ac,0xca7341,0xeba158][(i+l)%4],[x+rng()*32,1,z+rng()*35],[p,1+p*.76,p*.78],[.38,rng()*2,.2],0)
        }
        if(i%19===0){
          for(let l=0;l<8;l++)k.rod(i%2?0xd48135:0xeab048,[x,0,z],[x+sin(l*2)*15,7+20*rng(),z+cos(l*2)*12],3,.2,4)
        }
        if(i%17===5 && Math.abs(x)>575){
          for(let l=0;l<10;l++)k.orb(l%2?P.darkleaf:P.leaf,[x+sin(l)*13,9,z+cos(l)*11],[7,6,21],7,[-.2-rng(),l,0,'YXZ'])
          k.orb(P.saffron,[x,18,z],8,8)
        }
      }
      const m=k.mesh(scene,mat,0,0,0,false)
      m.rotation.y=-34*DEG
      gravel.push(m)
    }
    const station=camp(scene,cover,contact),terrain=landmarks(scene,cover,islands)
    this.update=(w,t,d,camera,tactical)=>{
      floor(d,w.biome,t,w.escort,w.watch)
      terrain(w,d,t,camera)
      for(let i=0;i<gravel.length;i++){
        const a=(d+i*560+2240)%4480-2240
        gravel[i].visible=!w.escort
        gravel[i].position.set(a*sx,0,-a*sz)
      }
      const trail=w.tick*2
      station.root.visible=w.leg>1 && !w.escort && w.phase===0 && trail<1330
      this.sightlines.reset(camera?null:tactical,station.root.visible)
      if(station.root.visible){
        station.root.position.set((trail+557)*sx,0,-(trail+557)*sz)
        station.wave(t)
      }
    }
  }
}
