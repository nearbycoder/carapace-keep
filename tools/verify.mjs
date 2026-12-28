// Compare every served game asset against the checkout, via the same URLs
// used by the public gallery and player. Optional HTTPS site root as argument.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {extname} from 'node:path'
import {once} from 'node:events'
import {serve} from './serve.mjs'

const remote=process.argv[2]||process.env.SITE
const local=remote?null:serve(process.cwd(),0)
if(local)await once(local,'listening')
const base=remote||'http://127.0.0.1:'+local.address().port+'/carapace-keep/'
assert.ok(base.endsWith('/'), 'Give a site root ending in /')
const paths=['','play/','release.json','guide-pairs.json','upgrades.json','press/gameplay.mp4','site/home.css']
const type={'.html':'text/html','.css':'text/css','.mp4':'video/mp4','.vtt':'text/vtt','.mp3':'audio/mpeg',
  '.txt':'text/plain','.wasm':'application/wasm','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json'}
for(const folder of ['assets','play','media']){
  for(const f of readdirSync(folder,{recursive:true,withFileTypes:true}).filter(f=>f.isFile())){
    const file=f.parentPath+'/'+f.name
    if(file==='play/index.html'||file.startsWith('media/trailer/')||file.endsWith('.DS_Store'))continue
    paths.push(file)
  }
}
let total=0,completed=0
const request=async(path,headers={})=>{
  const url=new URL(path,base).href
  let result
  for(let i=0;i<3;i++){
    result=await fetch(url,{signal:AbortSignal.timeout(120000),headers})
    if(result.status<500)break
    await result.body?.cancel()
  }
  assert.ok(result.ok,result.status+' '+url)
  assert.equal(result.url,url,'unexpected redirect')
  return result
}
async function verify(path){
  const expected=path.endsWith('/')||path===''?path+'index.html':path
  const r=await request(path)
  const mime=r.headers.get('content-type')?.split(';')[0]
  const ext=extname(expected)
  if(ext==='.js')assert.ok(['application/javascript','text/javascript'].includes(mime),mime)
  // The local server sends audio/mpeg. GitHub Pages serves MP3s as audio/mp3.
  else if(ext==='.mp3')assert.ok([type[ext],'audio/mp3'].includes(mime),expected+' · '+mime)
  else assert.equal(mime,type[ext],expected+' · '+mime)
  const bytes=Buffer.from(await r.arrayBuffer())
  assert.ok(bytes.equals(readFileSync(expected)),expected+' differs from checkout')
  total+=bytes.length
  if(ext==='.wasm'){
    const module=await WebAssembly.compile(bytes)
    assert.equal(WebAssembly.Module.imports(module).length,0)
    const {exports}=new WebAssembly.Instance(module,{})
    assert.ok(exports.game_size()>0)
  }
  if(path==='release.json'){
    const rls=JSON.parse(bytes)
    assert.equal(rls.upgradeCount,JSON.parse(readFileSync('upgrades.json')).upgrades.length)
    console.log(rls.title,'·',rls.screenshots.length,'screens ·',rls.upgradeCount,'grafts · cross-origin',r.headers.get('access-control-allow-origin')||'local')
  }
  completed++
}
try{
  const queue=paths.slice()
  await Promise.all(Array.from({length:4},async()=>{while(queue.length)await verify(queue.shift())}))
  for(const file of paths.filter(f=>f.endsWith('.mp4'))){
    const r=await request(file,{Range:'bytes=256-4095'})
    assert.equal(r.status,206,file+' byte range')
    assert.ok(r.headers.get('content-range')?.startsWith('bytes 256-4095/'))
    assert.ok(Buffer.from(await r.arrayBuffer()).equals(readFileSync(file).subarray(256,4096)))
  }
  console.log(completed,'responses matched',total,'bytes at',base,'· 3 byte-range checks passed')
}finally{local?.close()}
