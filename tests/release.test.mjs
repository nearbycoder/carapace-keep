import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,statSync,existsSync,readdirSync } from 'node:fs'
import { posix } from 'node:path'
import { grafts,branches } from '../src/data.js'
import { voices } from '../src/voices.js'
import { shots } from '../tools/takes.mjs'

const text=p=>readFileSync(p,'utf8')
const json=p=>JSON.parse(text(p))
const release=json('release.json')
const fields=['title','slug','play','repo','cover','screenshots','trailer','trailer720','poster','captions','transcript','voice','voiceText','voiceName','wasm','upgradeCount','tagline']

test('release manifest resolves below the Pages project prefix and points to real files',()=>{
  assert.deepEqual(Object.keys(release).sort(),fields.sort())
  assert.equal(release.repo,'https://github.com/nearbycoder/carapace-keep')
  assert.equal(release.slug,'carapace-keep')
  assert.equal(release.play,'play/')
  assert.equal(release.voice,'assets/sound/'+voices.pip.file+'.mp3')
  assert.equal(release.voiceText,voices.pip.text)
  assert.equal(release.wasm,'play/game.wasm')
  assert.equal(release.trailer720,'media/trailer-720.mp4')
  const folder='https://nearbycoder.github.io/'+release.slug+'/'
  const names=['cover','trailer','trailer720','poster','captions','transcript','voice','wasm'].map(key=>release[key])
  const screens=[...new Set(release.screenshots)]
  assert.ok(screens.length>=5)
  for(const file of [...screens,...names,release.play+'index.html','index.html','press/gameplay.mp4']){
    assert.ok(new URL(file,folder).href===folder+file)
    const size=statSync(file).size
    assert.ok(size>100&&size<100000000,file+' size')
  }
  for(const file of screens){
    const data=readFileSync(file)
    assert.equal(data.toString('ascii',8,12),'WEBP')
    const start=data.indexOf('VP8 ')+14
    assert.equal(data.readUInt16LE(start),1920)
    assert.equal(data.readUInt16LE(start+2),1080)
  }
  assert.equal(readdirSync('media/screens').length,screens.length)
  assert.equal(readdirSync('assets/sound').filter(s=>s.endsWith('.mp3')).length,40)
  assert.ok(!existsSync('play/stage.html')&&!existsSync('play/stage.js'))
})
test('public catalog enumerates all named grafts, matches the game and excludes training',()=>{
  const {title,upgrades}=json('upgrades.json')
  assert.equal(title,release.title)
  assert.equal(release.upgradeCount,90)
  assert.equal(upgrades.length,release.upgradeCount)
  for(const [id,row] of upgrades.entries()){
    const g=grafts[id]
    assert.deepEqual(row,{id,branch:branches[g.branch].name,name:g.name,description:g.description})
  }
  assert.equal(new Set(upgrades.map(r=>r.name)).size,90)
  const combos=json('guide-pairs.json')
  assert.equal(combos.length,3)
  for(const {name,ids,tip} of combos){
    assert.ok(name&&tip&&ids[0]!==ids[1]&&ids.length===2)
    for(const id of ids)assert.equal(upgrades[id]?.id,id)
  }
})
test('all site markup and styles resolve from the documented subpath',()=>{
  for(const page of ['index.html','play/index.html','site/home.css','assets/type.css','play/game.css','media/trailer/title.html']){
    const content=text(page)
    const paths=page.endsWith('.css')?content.matchAll(/url\(["']?([^()"']+)/g):content.matchAll(/(?:src|href|poster)="([^"]+)"/g)
    for(const [,url] of paths){
      if(url.startsWith('#')){assert.ok(content.includes('id="'+url.slice(1)+'"'),url);continue}
      if(url.startsWith('https://')){
        assert.ok(url.startsWith(release.repo)||url==='https://buymeacoffee.com/nearbycoder'||url.startsWith('https://nearbycoder.github.io/carapace-keep/'),url)
        continue
      }
      assert.ok(!url.startsWith('/')&&!url.includes(':'),page+' · '+url)
      const path=posix.join(posix.dirname(page),url.split('#')[0])
      assert.ok(!path.startsWith('..')&&existsSync(path),page+' · '+path)
    }
  }
  assert.ok(existsSync('.nojekyll'))
  assert.ok(text('index.html').includes(release.repo+'/blob/main/CREDITS.md'))
  for(const v of Object.values(voices))assert.ok(existsSync('assets/sound/'+v.file+'.mp3'))
})
test('English WebVTT fits the exact edit and agrees with the spoken transcript',()=>{
  const [header,...cues]=text(release.captions).trim().split(/\r?\n\r?\n/)
  assert.ok(header.startsWith('WEBVTT'))
  const seconds=code=>code.split(':').reduce((a,b)=>60*a+Number(b),0)
  const transcript=text(release.transcript).replace(/\s+/g,' ')
  let last=0,spoken=''
  for(const cue of cues){
    const [range,...lines]=cue.split(/\r?\n/)
    const [from,to]=range.split(' --> ').map(seconds)
    assert.ok(from>=last&&to>from&&to<=54,range)
    const words=lines.join(' ').replace(/\[.*?\]|Nima: /g,'').trim()
    if(words)spoken+=words+' '
    last=to
  }
  assert.equal(cues.length,23)
  assert.ok(last>53)
  assert.ok(transcript.replace(/\[.*?\]/g,'').replace(/\s+/g,' ').includes(spoken.trim()))
  assert.equal(shots.find(s=>s.name==='press').frame,1620)
})
test('both trailers and the press clip are fast-start MP4s',()=>{
  for(const filename of ['media/trailer.mp4','media/trailer-720.mp4','press/gameplay.mp4']){
    const data=readFileSync(filename)
    assert.ok(data.indexOf('moov')>0&&data.indexOf('moov')<data.indexOf('mdat'))
    assert.ok(data.indexOf('avc1')>=0)
  }
})

test('attribution, local documentation and public links resolve to the shipped files',()=>{
  const root='https://nearbycoder.github.io/carapace-keep/'
  for(const doc of ['README.md','INTEGRATION.md','CREDITS.md','docs/QA.md']){
    const input=text(doc)
    const links=[...input.matchAll(/\]\(([^)]+)\)/g)]
    assert.ok(links.length>0,doc)
    for(const [,url] of links){
      const file=url.split('#')[0]
      if(file.startsWith(root)){
        const local=file.slice(root.length)
        assert.ok(existsSync(local.endsWith('/')||!local?local+'index.html':local),url)
      }else if(!file.startsWith('https://')&&!file.startsWith('http://')){
        assert.ok(!file.startsWith('/')&&existsSync(posix.join(posix.dirname(doc),file)),doc+' '+url)
      }
    }
  }
  assert.match(text('LICENSE'),/MIT License/)
  assert.match(text('CREDITS.md'),/CC BY 4\.0/)
  assert.match(text('licenses/CC-BY-4.0.txt'),/Attribution 4\.0 International/)
  assert.match(text('assets/THREE-LICENSE.txt'),/three\.js authors/)
  for(const font of ['alegreya','barlow-semi-condensed','cinzel','nunito-sans'])
    assert.match(text('assets/fonts/'+font+'-OFL.txt'),/SIL Open Font License/)
  for(const file of ['LICENSE','THIRD-PARTY-NOTICES.md','UNICODE-LICENSE.txt'])
    assert.ok(statSync('licenses/blood/'+file).size>200)
  for(const key of Object.keys(json('art/prompts.json'))){
    assert.ok(statSync('art/'+key+'.png').size>5000)
    assert.ok(statSync('assets/art/'+key+'.webp').size>5000)
  }
  assert.deepEqual(Object.keys(json('art/sound.json')).sort(),[
    'march','tempest','watering-hole','iron','siege','nima','oren',
    'trailer-1','trailer-2','trailer-pickup','trailer-3'
  ].sort())
})
