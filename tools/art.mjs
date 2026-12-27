// Re-encode the layered web presentation from the original, full-size
// paintings and icon sheets. No remote assets or generation credentials.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync } from 'node:fs'
mkdirSync('assets/art',{recursive:true})
for(const file of readdirSync('art').filter(s=>s.endsWith('.png')).sort()){
  const name=file.slice(0,-4)
  const quality=({atlas:89,rain:88,logotype:92})[name]??(name.startsWith('forge')?85:90)
  execFileSync('cwebp',['-quiet','-q',String(quality),'-m',name==='hero'?'5':'6','art/'+file,'-o','assets/art/'+name+'.webp'])
}
