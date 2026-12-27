// The diorama uses a shared palette and a small metalwork kit. Each rigid
// part is packed into one indexed mesh, including all inlays and fasteners.
import * as T from 'three'
export { T }
export const PI = Math.PI, TAU = PI * 2, DEG = PI/180
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const up=V(0,1,0)
export const P={
  ink:0x181630, iron:0x262144, black:0x0e142c, steel:0x464065, band:0x4b2942,
  blue:0x173ca4, sky:0x397fec, cobalt:0x202279, navy:0x142658, sea:0x107c85,
  jade:0x0bbfa7, mint:0x5cffcc, pale:0xffefba, gold:0xffbb3e, sun:0xffda65,
  brass:0xc16b21, rust:0x7f3925, oak:0x8e492b, stone:0xffcb84, wall:0xf19542,
  orange:0xff9407, saffron:0xffb20b, red:0xe53619, ruby:0xa91e32, violet:0x623391,
  leaf:0x119482, lime:0x95db4b, darkleaf:0x126465, pink:0xff6263, white:0xfff7d8
}
export function random(seed=13){
  let x=seed|0
  return ()=>{ x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296 }
}
export const polar=(a,r,y=0)=>[Math.sin(a)*r,y,-Math.cos(a)*r]
export const mix=(a,b,t)=>a+(b-a)*t
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
export const smooth=t=>(t=clamp(t))*t*(3-2*t)
export function group(parent,x=0,y=0,z=0) {
  const g=new T.Group()
  g.position.set(x,y,z)
  if(parent)parent.add(g)
  return g
}
const colors=new Map(), base=new Map()
const geom=(name,make)=>{if(!base.has(name))base.set(name,make());return base.get(name)}
const rgb=c=>{if(c?.isColor)return c;if(!colors.has(c))colors.set(c,new T.Color(c));return colors.get(c)}
const trans=new T.Matrix4(), quat=new T.Quaternion(), euler=new T.Euler(), scale=V(), tmp=V(), normal=new T.Matrix3()
const isGold=c=>[P.gold,P.brass,P.sun,P.rust].includes(c)
const finish=c=>isGold(c)?.92:([P.blue,P.cobalt,P.sea,P.sky,P.navy,P.jade,P.ink].includes(c)?.6:0)

export class Kit {
  constructor(){ this.xyz=[];this.nrm=[];this.rgb=[];this.finish=[];this.idx=[];this.inlays=[] }
  add(g,color,pos,sc=[1,1,1],rot=null,f=finish(color)){
    const n=this.xyz.length/3, a=g.attributes.position, b=g.attributes.normal, col=rgb(color)
    if(this.inlays.at(-1)!==color)this.inlays.push(n,color)
    if(rot?.isQuaternion)quat.copy(rot)
    else if(rot)quat.setFromEuler(euler.set(...rot))
    else quat.identity()
    trans.compose(tmp.set(...pos),quat,scale.set(...sc))
    normal.getNormalMatrix(trans)
    for(let i=0;i<a.count;i++){
      tmp.fromBufferAttribute(a,i).applyMatrix4(trans)
      this.xyz.push(tmp.x,tmp.y,tmp.z)
      tmp.fromBufferAttribute(b,i).applyMatrix3(normal).normalize()
      this.nrm.push(tmp.x,tmp.y,tmp.z)
      const k=.9+.1*tmp.y
      this.rgb.push(col.r*k,col.g*k,col.b*k)
      this.finish.push(f)
    }
    if(g.index){for(const i of g.index.array)this.idx.push(n+i)}
    else for(let i=0;i<a.count;i++)this.idx.push(n+i)
    return this
  }
  orb(c,p,s,n=12,rot=null,f){
    return this.add(geom('s'+n,()=>new T.SphereGeometry(1,n,Math.max(5,Math.round(n*.65)))),c,p,typeof s==='number'?[s,s,s]:s,rot,f)
  }
  gem(c,p,s,rot=null,f=1.6){
    return this.add(geom('o',()=>new T.OctahedronGeometry(1)),c,p,typeof s==='number'?[s,s,s]:s,rot,f)
  }
  box(c,p,s,rot=null,f){
    return this.add(geom('b',()=>new T.BoxGeometry()),c,p,s,rot,f)
  }
  drum(c,p,top,bot,h,n=16,rot=null,f){
    const m=Math.max(top,bot)
    return this.add(geom('d'+n+':'+(top/m).toFixed(3)+':'+(bot/m).toFixed(3),()=>new T.CylinderGeometry(top/m,bot/m,1,n)),c,p,[m,h,m],rot,f)
  }
  ring(c,p,r,t,n=32,rot=[PI/2,0,0],f,ell=1) {
    const k=t/r
    return this.add(geom('r'+n+':'+k.toFixed(3),()=>new T.TorusGeometry(1,k,6,n)),c,p,[r,r*ell,r],rot,f)
  }
  rod(c,a,b,r,s=r,n=8,f){
    const start=V(...a),end=V(...b),v=end.clone().sub(start)
    const height=v.length()
    if(height<.001)return this
    const q=new T.Quaternion().setFromUnitVectors(up,v.normalize())
    return this.drum(c,start.add(end).multiplyScalar(.5).toArray(),s,r,height,n,q,f)
  }
  // Tapered swept curves, with optional elliptical cross sections.
  curl(c,points,radii,n=8,steps=12,flat=1,f) {
    const path=new T.CatmullRomCurve3(points.map(p=>V(...p)))
    const frames=path.computeFrenetFrames(steps,false)
    const pts=path.getSpacedPoints(steps), data=[],idx=[]
    for(let i=0;i<=steps;i++){
      const k=i/steps*(radii.length-1),m=Math.floor(k)
      const r=mix(radii[m],radii[m+1]??radii[m],k-m)
      for(let j=0;j<n;j++){
        const a=j*TAU/n
        const p=pts[i].clone().addScaledVector(frames.normals[i],r*Math.cos(a)).addScaledVector(frames.binormals[i],r*Math.sin(a)*flat)
        data.push(...p.toArray())
        if(i>0){
          const q=(i-1)*n+j,d=(i-1)*n+(j+1)%n
          idx.push(q,d,q+n,d,d+n,q+n)
        }
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.setIndex(idx);g.computeVertexNormals()
    return this.add(g,c,[0,0,0],undefined,null,f)
  }
  geometry(){
    const g=new T.BufferGeometry()
    for(const [name,v,size] of [['position',this.xyz,3],['normal',this.nrm,3],['color',this.rgb,3],['finish',this.finish,1]])
      g.setAttribute(name,new T.Float32BufferAttribute(v,size))
    g.setIndex(this.idx)
    g.userData.inlays=this.inlays
    g.computeBoundingSphere()
    return g
  }
  mesh(parent,mat,x=0,y=0,z=0,shadow=true) {
    const m=new T.Mesh(this.geometry(),mat)
    m.castShadow=shadow;m.receiveShadow=true
    m.position.set(x,y,z);parent?.add(m);return m
  }
}

export function patina(seed=987){
  const rng=random(seed),size=256,b=new Uint8Array(size*size*4)
  for(let i=0;i<b.length;i+=4){
    b[i]=rng()*256;b[i+1]=rng()*256;b[i+2]=0;b[i+3]=255
  }
  for(let i=0;i<380;i++){
    const x=rng()*size,y=rng()*size,ang=rng()*2-1,len=rng()*14+1
    for(let j=0;j<len;j++)b[4*((((y+j*ang)|0)&255)*size+(((x+j)|0)&255))+2]=rng()*120+135
  }
  const tex=new T.DataTexture(b,size,size)
  tex.needsUpdate=true
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.magFilter=T.LinearFilter;tex.generateMipmaps=true
  return tex
}
export function enamel(texture){
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:.06})
  material.onBeforeCompile=s=>{
    s.uniforms.uWear={value:texture}
    const varying='varying float vFinish; varying vec3 vPiece;\n'
    s.vertexShader='attribute float finish;\n'+varying+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vFinish=finish; vPiece=position;
    `)
    s.fragmentShader='uniform sampler2D uWear;\n'+varying+s.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 coord = (vPiece.xz + vPiece.y * vec2(.53,-.71)) * .004;
        vec3 chips = texture2D(uWear,coord).rgb;
        float burnish = min(vFinish,1.);
        float sap = max(vFinish - 1.,0.);
        float broad = texture2D(uWear,coord*.032).r;
        diffuseColor.rgb *= .82 + .18*chips.g + .21*broad;
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.94,.53,.15),chips.b * burnish * .57);
        totalEmissiveRadiance += diffuseColor.rgb*sap*1.45;
      `)
      .replace('#include <metalnessmap_fragment>',`
        #include <metalnessmap_fragment>
        metalnessFactor = .06 + .37 * burnish;
        roughnessFactor = .86 - .57*burnish + .13*(chips.r-.5);
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        normal = normalize(normal + .043*(chips - vec3(.5,.5,.0)));
      `)
      .replace('#include <opaque_fragment>',`
        float rim = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        vec3 sky = mix(vec3(.035,.12,.19),vec3(.34,.32,.25),smoothstep(-.5,.7,normal.y));
        outgoingLight += (rim*.63+.045)*burnish*sky;
        outgoingLight += burnish*vec3(.12,.22,.36)*pow(max(0.,dot(normal,normalize(vec3(-.25,.42,.86)))),18.);
        #include <opaque_fragment>
      `)
  }
  return material
}

// A tapered pennant is a real strip. Its edge and crest catch the wind at
// different phases. Pins at the mast never move.
const silk=new WeakMap()
export function flag(parent,mat,x,y,z,len,height,c=P.red,angle=.65){
  const geo=new T.BufferGeometry(),arr=[],idx=[],colors=[],finish=[],steps=12
  for(let i=0;i<=steps;i++)for(let j=0;j<=4;j++){
    const k=i*5+j
    arr.push(0,0,0)
    const shade=rgb(j===0||j===4||i===1?P.sun:c)
    colors.push(shade.r,shade.g,shade.b);finish.push(0)
    if(i&&j)idx.push(k-6,k-5,k-1,k-1,k-5,k)
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(arr,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setAttribute('finish',new T.Float32BufferAttribute(finish,1));geo.setIndex(idx)
  if(!silk.has(mat)){
    const fabric=mat.clone()
    fabric.side=T.DoubleSide;fabric.onBeforeCompile=mat.onBeforeCompile
    silk.set(mat,fabric)
  }
  const cloth=new T.Mesh(geo,silk.get(mat))
  cloth.position.set(x,y,z);cloth.rotation.y=angle;cloth.frustumCulled=false;parent.add(cloth)
  return t=>{
    const p=geo.attributes.position
    for(let i=0;i<=steps;i++){
      const a=i/steps,s=Math.sin(a*9-t*5+x),b=Math.cos(a*11-t*4+z)
      for(let j=0;j<=4;j++){
        const q=j/4
        p.setXYZ(i*5+j,len*a,-height*(q*(1-.84*a)+a*.26)+a*(s*height*.25-3),a*(b*len*.098+q*s*6))
      }
    }
    p.needsUpdate=true;geo.computeVertexNormals()
  }
}
export function contactMaterial(){
  const c=document.createElement('canvas');c.width=c.height=128
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,4,64,64,64)
  g.addColorStop(0,'rgba(30,13,36,.7)');g.addColorStop(.58,'rgba(47,20,42,.32)');g.addColorStop(1,'rgba(45,18,40,0)')
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  return new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})
}
export function shadow(parent,mat,x,z,w,d,y=2){
  const m=new T.Mesh(geom('flat',()=>new T.PlaneGeometry(1,1)),mat)
  m.rotation.x=-PI/2;m.position.set(x,y,z);m.scale.set(w,d,1);parent.add(m)
  return m
}
