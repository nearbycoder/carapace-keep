// Asset validation needs ffmpeg and ffprobe. Run after any sound or movie edit.
import {readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {voices} from '../src/voices.js'

const probe=file=>JSON.parse(execFileSync('ffprobe',['-v','error','-of','json','-show_streams','-show_format',file]))
const decode=file=>execFileSync('ffmpeg',['-v','error','-xerror','-nostdin','-i',file,'-f','null','-'])
function loudness(file){
  const raw=execFileSync('ffmpeg',['-nostdin','-v','error','-i',file,'-vn','-af','ebur128=metadata=1:peak=true,ametadata=print:file=-','-f','null','-'],{encoding:'utf8',maxBuffer:4000000})
  const read=key=>+raw.trim().split('lavfi.r128.'+key+'=').at(-1).split('\n')[0]
  return {lufs:read('I'),peak:Math.round(20*Math.log10(read('true_peak'))*10)/10}
}
for(const [file,width,height,frames,hasSound] of [
  ['media/trailer.mp4',1920,1080,1620,true],['media/trailer-720.mp4',1280,720,1620,true],
  ['press/gameplay.mp4',1600,900,216,false]
]){
  const {streams,format}=probe(file),v=streams[0],a=streams[1]
  assert.deepEqual([v.codec_name,v.width,v.height,v.pix_fmt,v.avg_frame_rate,+v.nb_frames],
    ['h264',width,height,'yuv420p','30/1',frames])
  assert.ok(Math.abs(Number(format.duration)-frames/30)<.03)
  assert.equal(streams.length,hasSound?2:1)
  if(hasSound){
    assert.deepEqual([a.codec_name,+a.sample_rate,+a.channels],['aac',48000,2])
    assert.ok(Math.abs(+v.duration-Number(a.duration))<.04)
    const {lufs,peak}=loudness(file)
    assert.ok(Number.isFinite(peak)&&peak<-.45&&lufs>-19&&lufs<-13)
    console.log(file,frames,'frames',lufs,'LUFS',peak,'dBTP')
  }else{
    assert.ok(Number(format.size)<=12000000)
    // Check every frame at reduced resolution for black frames and motion.
    const bytes=execFileSync('ffmpeg',['-v','error','-nostdin','-i',file,'-vf','scale=96:54,format=gray','-f','rawvideo','-'],{maxBuffer:2000000})
    const pixels=96*54
    assert.equal(bytes.length,frames*pixels)
    let min=255
    for(let n=0;n<frames;n++){
      const at=n*pixels,part=bytes.subarray(at,at+pixels)
      assert.ok(part.reduce((a,b)=>a+b,0)/pixels>18)
      if(n)min=Math.min(min,part.reduce((a,b,j)=>a+Math.abs(b-bytes[at-pixels+j]),0)/pixels)
    }
    assert.ok(min>.08,'motion across all press frames')
    console.log(file,frames,'silent frames, minimum mean pixel change',min.toFixed(2))
  }
  decode(file)
}
const sounds=readdirSync('assets/sound').filter(n=>n.endsWith('.mp3'))
for(const file of sounds){
  const path='assets/sound/'+file
  const {streams,format}=probe(path)
  const v=Object.values(voices).find(v=>v.file+'.mp3'===file)
  assert.equal(streams.length,1)
  assert.equal(streams[0].codec_name,'mp3')
  assert.ok(+format.duration>.05)
  if(v)assert.ok(Math.abs(+format.duration-v.duration)<.09,v.file)
  decode(path)
}
assert.equal(probe('media/trailer/scout.flac').streams[0].codec_name,'flac')
decode('media/trailer/scout.flac')
console.log('Decoded all',sounds.length,'self-hosted sounds and the narration stem.')
