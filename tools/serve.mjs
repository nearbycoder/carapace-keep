import { createServer } from 'node:http'
import { stat } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { resolve, extname } from 'node:path'
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.woff2':'font/woff2','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json','.wasm':'application/wasm','.mp3':'audio/mpeg','.mp4':'video/mp4','.vtt':'text/vtt','.txt':'text/plain'}
const prefix='/carapace-keep/'
const port=Number(process.env.PORT||47831)
export function serve(root=process.cwd(),listen=port){
  const server=createServer(async(req,res)=>{
    try{
      let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
      if(path==='/'||path==='/carapace-keep'){res.writeHead(302,{Location:prefix});return res.end()}
      if(!path.startsWith(prefix)||path.includes('..')||path.includes('/.')||path.includes('node_modules'))throw 404
      if(path.endsWith('/'))path+='index.html'
      const file=resolve(root,path.slice(prefix.length)),type=types[extname(file)]
      if(!type || !file.startsWith(root+'/'))throw 404
      const {size}=await stat(file)
      const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
      const start=range?+range[1]:0,end=range&&range[2]?Math.min(size-1,+range[2]):size-1
      if(start>end)throw 416
      res.writeHead(range?206:200,{'Content-Type':type,'Content-Length':end-start+1,'Accept-Ranges':'bytes','Cache-Control':'no-store',...(range?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
      if(req.method==='HEAD')return res.end()
      createReadStream(file,{start,end}).pipe(res)
    }catch(e){res.writeHead(e===416?416:404);res.end()}
  })
  server.listen(listen,'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+prefix))
  return server
}
if(import.meta.main)serve()
