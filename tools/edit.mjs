// Conform the shot list, add the title over a moving shot and deliver the
// two streaming masters. Everything before the title is direct game capture.
import { host,launch } from './browser.mjs'
import { shots } from './takes.mjs'
import { mkdirSync, writeFileSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const work='.work/film',fps=30
const title=shots.find(s=>s.name==='title')
const cuts=shots.filter(s=>s.name!=='press')
const check=(s,i)=>{if(i>0&&s.frame!==cuts[i-1].frame+cuts[i-1].frames)throw Error('Noncontiguous edit at '+s.name)}
cuts.forEach(check)
const ff=(...args)=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-nostdin',...args],{stdio:'inherit'})
const video=['-c:v','libx264','-profile:v','high','-level:v','4.1','-preset','slow','-threads','8','-pix_fmt','yuv420p',
  '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-g','60','-movflags','+faststart','-map_metadata','-1']
const sound=['-c:a','aac','-ar','48000','-ac','2','-b:a','192k']
const cmd=process.argv[2]
if(!cmd||cmd==='press'){
  mkdirSync('press',{recursive:true})
  ff('-i',work+'/press.mp4','-an','-vf','scale=1600:900:flags=lanczos',...video,'-crf','16','-maxrate','10M','-bufsize','12M','press/gameplay.mp4')
  if(statSync('press/gameplay.mp4').size>12000000)throw Error('Trim press bitrate')
}
if(!cmd||cmd==='title'||cmd==='trailer'){
  const h=await host(),browser=await launch()
  try{
    const p=await browser.newPage({viewport:{width:1920,height:1080}})
    await p.goto(h.url+'media/trailer/title.html')
    await p.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode()));await document.fonts.ready})
    await p.screenshot({path:work+'/mark.png',omitBackground:true})
  }finally{await browser.close();h.close()}
  const overlay='[1:v]format=rgba,fade=t=in:st=0:d=0.42:alpha=1[title];[0:v][title]overlay=0:0:shortest=1:format=auto,format=yuv420p'
  ff('-i',work+'/title.mp4','-loop','1','-framerate','30','-i',work+'/mark.png','-filter_complex',overlay,
    '-frames:v',String(title.frames),'-an',...video,'-crf','12',work+'/outro.mp4')
}
if(!cmd||cmd==='trailer'){
  writeFileSync(work+'/order.txt',cuts.map(s=>"file '"+(s===title?'outro':s.name)+".mp4'").join('\n')+'\n')
  // Decode at the common camera resolution, reset timestamps from the actual
  // frame count, and encode both releases from this edit in a single pass.
  const fade='setpts=N/('+fps+'*TB),fade=t=out:st=53.77:d=0.23'
  const input=['-f','concat','-safe','1','-i',work+'/order.txt','-i',work+'/mix.flac']
  const max=['-map','0:v','-map','1:a','-t','54','-r',String(fps)]
  ff(...input,...max,'-vf',fade,...video,'-crf','19','-maxrate','6900k','-bufsize','8M',...sound,'media/trailer.mp4',
    ...max,'-vf',fade+',scale=1280:720:flags=lanczos',...video,'-crf','22','-maxrate','2800k','-bufsize','4M',...sound,'media/trailer-720.mp4')
}
