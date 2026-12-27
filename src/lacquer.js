import { T, P } from './model.js'

// Only recolor the inlaid enamel. Keep the brass, eyes, foliage, relief and
// material response. Restoring blue uses the original palette, not a tint.
const glazes=[
  ['ink','iron','navy','cobalt','blue','sky','sea'],
  [0x112432,0x13413f,0x055044,0x037f70,0x0ec592,0xa7ffcf,0x25816e],
  [0x300e26,0x5b1836,0x63102d,0x9a132a,0xe52e1e,0xff8c46,0xd15424],
  [0x21183e,0x59368e,0x6a529e,0xdfdbff,0xfff4de,0xfffbeb,0x9284de]
]
const catalog=new Map(glazes[0].map((name,i)=>[P[name],glazes.map((p,j)=>new T.Color(j?p[i]:P[name]))]))
export function lacquer(root,scheme){
  root.traverse(o=>{
    const ranges=o.geometry?.userData.inlays
    if(!ranges)return
    const {color,normal}=o.geometry.attributes
    let changed=false
    for(let i=0;i<ranges.length;i+=2){
      const shade=catalog.get(ranges[i+1])?.[scheme]
      if(!shade)continue
      changed=true
      const end=ranges[i+2]??color.count
      for(let j=ranges[i];j<end;j++){
        const k=.9+.1*normal.getY(j)
        color.setXYZ(j,shade.r*k,shade.g*k,shade.b*k)
      }
    }
    if(changed)color.needsUpdate=true
  })
}
