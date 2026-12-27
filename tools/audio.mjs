// Optional remaster from the uncut private WAVs. The playable encodes and
// edited narration stem are part of the repo, so a normal build needs no keys,
// generative tools or original recording session.
import {execFileSync} from 'node:child_process'
import {mkdirSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'
const path=process.argv[2]||'.work/audio'
const root='assets/sound'
mkdirSync(root,{recursive:true})
const run=args=>execFileSync('ffmpeg',['-v','error','-y',...args])
const source=name=>join(path,name+'.wav')
const encode=(name,origin,start,end,filter,channels=1,bitrate=128)=>{
  run(['-ss',String(start),'-t',String(end-start),'-i',source(origin),'-vn','-af',filter,'-ar','48000','-ac',String(channels),'-map_metadata','-1','-codec:a','libmp3lame','-b:a',bitrate+'k',join(root,name+'.mp3')])
}
const parts={
  nima:[
    ['pip',.16,4.92,"That’s Pip. Six legs, two wings, and the last city in the world."],
    ['turn',5.55,8.67,"Swarm ahead! Turn the guns!"],
    ['bounce',9.37,12.21,"Oh, did you see that bounce?"],
    ['hot',12.82,15.57,"Too hot! Open the wings!"],
    ['signal',16.22,19.36,"A signal flare! Cast a line!"],
    ['welcome',20.13,22.71,"Got you. Welcome aboard."],
    ['forest',23.37,27.01,"There’s a whole forest growing on his back."],
    ['tracks',27.69,31.87,"Look at their tracks. They’re moving the same way we are."],
    ['cradles',32.54,37.16,"Those are cradles. They’re running from the salt fire, too."],
    ['bridges',37.97,41.48,"Lower the bridges! Everyone crosses!"],
    ['rain',42.23,45.11,"Hear that, Pip? That’s rain."]
  ],
  oren:[
    ['walking',.29,3.75,"Still walking. That’s my boy."],
    ['brass',4.4,7.72,"Enough brass for a new gun!"],
    ['bolted',8.43,11.37,"Bolted down and ready."],
    ['wheel',11.97,14.88,"I’ll take the wheel."],
    ['joints',15.81,18.97,"Strike the joints! Break its grip!"],
    ['patch',19.7,23.68,"Easy, Pip. We’ll patch you up."],
    ['town',24.43,28.92,"A whole town, right where he shed his shell."],
    ['brace',29.69,32.53,"Brace for impact!"],
    ['table',33.04,36.59,"We saved them a place at the table."]
  ]
}
const voices={}
for(const [person,rows] of Object.entries(parts))for(const [name,start,end,text] of rows){
  const file=person+'-'+name
  voices[name]={person,text,file,duration:+(end-start).toFixed(2)}
  encode(file,person,start,end,'highpass=f=75,loudnorm=I=-17:LRA=9:TP=-3,aresample=48000,alimiter=limit=0.77:level=0:latency=1,afade=t=in:d=0.018,afade=t=out:d=0.10:st='+(end-start-.1),1,144)
}
writeFileSync('src/voices.js','// Cut list and captions from tools/audio.mjs\nexport const voices='+JSON.stringify(voices,null,2)+'\n')
const sounds=[
  ['ratchet','iron',0,.37,1],['lock','iron',2.665,3.21,0],
  ['punch','iron',5.10,5.92,0],['ping','iron',8.065,8.95,-3],
  ['shatter','iron',10.01,11.0,-1],['coins','iron',12.61,13.71,1],
  ['vent','iron',14.91,17.66,10],['pip','iron',18,20.59,4],
  ['build','iron',21.36,23.32,-2],['bell','iron',21.36,21.73,-3],
  ['gun','siege',0,1.3,0],['lance','siege',3.008,5.52,-3],
  ['step','siege',6,6.7,0],['pulse','siege',9.07,11.86,2],
  ['chain','siege',11.99,13.85,-2],['splash','siege',14.96,17.18,-1],
  ['roar','siege',18,22.97,2]
]
for(const [name,origin,start,end,db] of sounds){
  const fade=Math.min(.18,(end-start)*.19)
  encode(name,origin,start,end,'afade=t=in:d=0.003,afade=t=out:d='+fade+':st='+(end-start-fade)+',volume='+db+'dB,alimiter=limit=.9:level=0:latency=1',1,144)
}
for(const [name,len,gain,tail] of [['march',85.2,2.4,2.6],['tempest',68.8,-1,2.3],['watering-hole',79,2.1,1.6]]){
  encode(name,name,0,len,'afade=t=in:d=0.025,afade=t=out:st='+(len-tail)+':d='+tail+',volume='+gain+'dB,alimiter=limit=.92:level=0:latency=1',2,192)
}
// Resolve the dropped syllable with a short pickup from the same performer.
// The two versions share the pause immediately before "when the giants come".
const cuts=[['trailer-1',0,19.05],['trailer-2',0,13.46],['trailer-pickup',13.46,15.25],['trailer-2',15,17.3],['trailer-3',0,16.2]]
const master=[]
cuts.forEach(([n,a,b],i)=>{
  const file=join(path,'dialogue-'+i+'.wav')
  run(['-ss',String(a),'-t',String(b-a),'-i',source(n),'-af','afade=t=in:d=0.012,afade=t=out:st='+(b-a-.035)+':d=0.035','-ac','1','-ar','48000',file])
  master.push('-i',file)
})
run([...master,'-filter_complex','[0:a][1:a][2:a][3:a][4:a]concat=n=5:v=0:a=1,highpass=f=70,acompressor=threshold=.16:ratio=2:attack=10:release=130,loudnorm=I=-16:TP=-2:LRA=9,aresample=48000,alimiter=limit=0.8:level=0:latency=1','-ar','48000','-map_metadata','-1','media/trailer/scout.flac'])
