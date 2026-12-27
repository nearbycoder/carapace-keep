// 48 kHz stereo trailer edit. Music and foley are local game assets.
// Speech runs on the center channel. Keep a little space around each word
// when deriving the faders, so a breath never pumps the music.
import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { shots, crossing, sequence } from './takes.mjs'

const rate=48000,duration=54,frames=rate*duration,folder='.work/film'
mkdirSync(folder,{recursive:true})
const clamp=x=>Math.max(0,Math.min(1,x))
function ff(args,input){
  const r=spawnSync('ffmpeg',['-hide_banner','-v','error','-y',...args],{maxBuffer:96000000,input})
  if(r.status!==0)throw Error(String(r.stderr))
  return r.stdout
}
function source(path,channels,filter='anull'){
  const b=ff(['-i',path,'-af',filter,'-ar','48000','-ac',String(channels),'-f','f32le','-'])
  return new Float32Array(b.buffer,b.byteOffset,b.byteLength/4)
}
const speech=source('media/trailer/scout.flac',1)
const score=source('assets/sound/tempest.mp3',2,'equalizer=f=1650:t=q:w=0.82:g=-2')
const folderFx='assets/sound/'
const mix=new Float32Array(frames*2),effects=new Float32Array(frames*2)
const fx={}
const gain={step:.52,roar:.48,ratchet:1.08,chain:.67,ping:1.37,lance:.75,splash:1.05,vent:1.36,shatter:1.3,coins:1.4,gun:.48,pip:1.11,lock:.87,pulse:.61,build:1.06}
const interval={ratchet:5,gun:6,lance:13,chain:13,ping:3,coins:7,step:8,splash:9,shatter:7,lock:3,bell:4,vent:9,pulse:9}
const recent={}
function play(at,name,level=1,pan=0,speed=1){
  if(at-(recent[name]??-50)<(interval[name]||3))return
  recent[name]=at
  const track=fx[name]??=source(folderFx+name+'.mp3',1)
  const start=Math.round(at*rate/30)
  const g=level*(gain[name]||1)
  const l=g*Math.sqrt(1-pan),r=g*Math.sqrt(1+pan)
  const rateChange=speed*(1+.039*Math.sin(at*17.4))
  for(let i=0;i+start<frames;i++){
    const pos=i*rateChange,k=Math.floor(pos)
    if(k+1>=track.length)break
    const v=track[k]+(pos-k)*(track[k+1]-track[k])
    const idx=(start+i)*2
    effects[idx]+=l*v;effects[idx+1]+=r*v
  }
}
const cues=[
  [1,'punch',.43,0,.83],[114,'pip',.33,-.3,1.22],[186,'ratchet',.38,.28,.79],
  [256,'vent',.7,.13],[346,'chain',.54,-.15],[423,'coins',.58,.31],
  [528,'coins',.72,.2],[581,'ratchet',.40,-.16],
  [681,'lance',.54,-.2],[821,'chain',.77,.12],[891,'bell',.42,-.15],
  [1019,'roar',.63,.17,.96],[1094,'step',.77,-.1,.75],
  [1170,'vent',.64,-.31,.85],[1327,'chain',.43,.2],
  [1495,'build',.56],[1554,'bell',.53],[1565,'pip',.31,.15,1.04]
]
for(const s of shots){
  if(s.name==='press')continue
  for(const [i,n,g,p] of sequence(s).fx)if(i<s.frames)cues.push([s.frame+i,n,g,p])
  if(s.look){
    // Planting alternates left and right tripods every half stride.
    const t=crossing(s).w.total+(s.warm||0)
    const stride=30*172/79
    for(let i=0;i<s.frames;i++){
      if(Math.floor(2*(i+t)/stride)!==Math.floor(2*(i+t+1)/stride))
        cues.push([s.frame+i,'step',s.look.includes('crew')?.23:s.frame<280?.59:.4,Math.sin(i)*.26,.77])
    }
  }
}
cues.sort((a,b)=>a[0]-b[0])
for(const cue of cues)play(...cue)
const voiceIn=Math.round(rate*.115),start=Math.round(rate*13.88)
const envelope=new Float32Array(frames)
let env=0
for(let i=0;i<frames;i++){
  const x=Math.abs(speech[i-voiceIn]||0)
  env=Math.max(x,env*.99990)
  envelope[i]=clamp(env*7)
}
env=0
for(let i=frames-1;i>=0;i--){
  env=Math.max(env*.99958,envelope[i])
  envelope[i]=env
}
let duck=0
for(let i=0;i<frames;i++){
  const t=i/rate
  duck+=(envelope[i]-duck)*.00088
  const fire=clamp((t-36.1)/1.2)*clamp((45.75-t)/1.1)
  const intimate=clamp((t-35.6)/.8)*clamp((45.2-t)/.7)
  const crescendo=clamp((t-46)/3.2)
  const end=clamp((duration-t)/.68)
  const bed=(.69-duck*.308+.076*crescendo-.146*fire)*clamp(t/.14)
  const dialogue=(speech[i-voiceIn]||0)*(.825+.1*intimate)
  for(let j=0;j<2;j++){
    const k=2*i+j
    const effectsBus=effects[k]*(.94-.37*duck)*(1-.22*clamp(t-21)-.2*fire)
    const music=score[(i+start)*2+j]*bed
    mix[k]=(music+effectsBus+dialogue)*end
  }
}
ff(['-f','f32le','-ar','48000','-ac','2','-i','-','-af','alimiter=limit=.78:level=0:latency=1','-sample_fmt','s32','-c:a','flac','-map_metadata','-1',folder+'/mix.flac'],Buffer.from(mix.buffer))
