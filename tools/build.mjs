import './schema.mjs'
import { build } from 'esbuild'
import { mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
const fonts={
  '@fontsource-variable/alegreya':['alegreya-latin-wght-normal','alegreya-latin-wght-italic'],
  '@fontsource-variable/cinzel':['cinzel-latin-wght-normal'],
  '@fontsource/barlow-semi-condensed':['barlow-semi-condensed-latin-600-normal','barlow-semi-condensed-latin-700-normal'],
  '@fontsource-variable/nunito-sans':['nunito-sans-latin-wght-normal']
}
for(const [pkg,files] of Object.entries(fonts)){
  const dir=join('node_modules',pkg)
  mkdirSync('assets/fonts',{recursive:true})
  for(const f of files)copyFileSync(join(dir,'files',f+'.woff2'),'assets/fonts/'+f+'.woff2')
  copyFileSync(join(dir,'LICENSE'),'assets/fonts/'+pkg.split('/')[1]+'-OFL.txt')
}
copyFileSync('node_modules/three/LICENSE','assets/THREE-LICENSE.txt')
for(const [entry,out] of [['src/main.js','play/keep.js'],['site/home.js','assets/home.js']]) {
  if(!existsSync(entry))continue
  await build({entryPoints:[entry], outfile:out,bundle:true,format:'esm',target:'es2020',charset:'utf8',minify:true,legalComments:'eof'})
}
