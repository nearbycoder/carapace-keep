import { graftIcon, icon, padded } from '../src/icons.js'
import { grafts } from '../src/data.js'
import { voices } from '../src/voices.js'

const $=q=>document.querySelector(q)
const all=q=>[...document.querySelectorAll(q)]
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const menu=$('#menu'),toggle=$('#toggle'),music=$('#tunes')
const trigger=$('#play')
const viewer=$('#viewer'),cinema=$('#cinema'),video=$('#movie'),cc=$('#cc')
const closeMenu=()=>{toggle.ariaExpanded='false';menu.classList.remove('expanded')}
toggle.onclick=()=>{
  const next=toggle.ariaExpanded!=='true'
  menu.classList.toggle('expanded',next)
  toggle.ariaExpanded=''+next
  if(next&&toggle.matches(':focus-visible'))menu.querySelector('a').focus()
}
document.addEventListener('click',e=>{if(!toggle.contains(e.target))closeMenu()})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('expanded')){closeMenu();toggle.focus()}
  if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1))
  }
})
for(const d of [viewer,cinema]){
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{
    const box=d.getBoundingClientRect()
    if(e.target===d&&(e.clientX<box.left||e.clientY<box.top||e.clientX>box.right||e.clientY>box.bottom))d.close()
  }
}
for(const el of all('.close'))el.innerHTML=icon('close')
function resume(){
  try{
    const save=JSON.parse(localStorage.getItem('carapace-keep:v1'))
    trigger.querySelector('span').textContent=save?.format==='Carapace Keep'&&Array.isArray(save.world)?'Resume':'Play now'
  }catch{}
}
resume()
window.addEventListener('storage',resume)
window.addEventListener('pageshow',resume)

const dust=$('.dust')
if(!reduced.matches)for(let n=0;n<26;n++){
  const grain=document.createElement('i')
  grain.style.cssText=`--x:${n*37%100}%;--y:${55+n*29%45}%;--d:-${n*3.6}s;--s:${8+n*17%9}s;--r:${2+n%3}px`
  dust.append(grain)
}

const gallery=[
  ['regent','Crossing 12','The Glass Regent','Turn a pair of mirror beams through the Regent’s guard. A good sweep can catch the next swarm on the other side.','Mirror beams cut across the water as an armored giant attacks Pip’s right flank.'],
  ['sunspoke','Crossing 01','Sunspoke Pass','You start with a single brass cannon. Catch two runners in the same arc and that first ball can hit them both.','Pip’s only cannon bounces a shot through the first pack on the golden dunes.'],
  ['gatekeeper','Crossing 06','The Gatekeeper','Read the red rings. Meet an incoming blow with the gold sight to parry it, or vent and catch it on Pip’s wings.','Pip spreads translucent jade wings as the Gatekeeper reaches for him with red claws.'],
  ['forge','At any time','The forge','Pause between volleys to fit a new graft. A wider beam can turn a near miss into a clean hit.','The Mirrors branch with a preview of Fan of Light and the cost of 54 brass.'],
  ['outposts','At the well','A town on the trail','When Pip sheds his shell, the people who stay behind make a town of it. Pick your next route and carry its gifts into battle.','A map of the first two outposts and a choice of routes from a well.'],
  ['lookout','From the lookout','The high dome','Pause to walk around the keep. Spin the view, get close to the towers or save a photo of your own Pip in the moonlight.','A low view of Pip with a pomegranate on his horn under a violet sky.'],
  ['nima','On the ramparts','Nima’s perch','Choose Crew in Lookout to meet our scout. Watch for the yellow scarf on the forward balcony. Tap the scene and she’ll wave.','Nima waves from a brass balcony. She wears goggles and carries a telescope.'],
  ['oren','On the ramparts','Oren’s workshop','Choose Oren for a visit to the engineer’s side of the city. Bring the camera in close to see the little brass hammer he carries.','Oren in a gold-trimmed cap waves from his balcony under a violet sky.'],
  ['mother','Crossing 18','Mother of Embers','A shield protects the giant until you disarm her. Time a pulse to keep the hatchlings away while you turn toward the joints.','A four-jointed desert giant circles the fortress in the purple crystal valley.'],
  ['fire','Crossing 23','The Burning Narrows','Tow anchor mines through one flank while the mirror array lights up the other. Mind the heat when all eight sockets are full.','Crossed lances and two chain mines light up a wave on a salt flat.'],
  ['bridge','Crossing 24','Bridge of Wings','Keep a rescue line ready. When the little green signal appears, cast the line or hold your sight on it to lead the caravan to safety.','A crowded rescue on a tiled bridge spanning bright turquoise water.'],
  ['watch','Caravan roads','Star Watch','Chase a star through the night with your leading gun. Guide all three outpost mirrors to earn a new shell color on the road beyond the story.','Pip wears red lacquer while tracking a glowing star in a night crossing.']
]
const shotURL=n=>'media/screens/'+gallery[n][0]+'.webp'
const thumbs=$('.thumbnails')
const buttons=gallery.map((slide,i)=>{
  const b=document.createElement('button')
  b.ariaLabel='Show '+slide[2]
  b.innerHTML=`<img loading="lazy" width="1920" height="1080" alt="" src="${shotURL(i)}">`
  b.onclick=()=>show(i)
  thumbs.append(b)
  return b
})
let current=0
function show(n){
  current=(n+gallery.length)%gallery.length
  const [,stage,name,text,alt]=gallery[current]
  for(const el of [$('#enlarge img'),...viewer.open?[$('#viewer img')]:[]]){
    el.src=shotURL(current);el.alt=alt
  }
  buttons.forEach((b,i)=>b.ariaPressed=''+(i===current))
  $('.scene-kicker').textContent=stage
  $('.scene-text h3').textContent=name
  $('.scene-text p').textContent=text
  $('.index').textContent=padded(current+1)+' / '+padded(gallery.length)
  $('#viewer p').textContent=padded(current+1)+' · '+name
  const b=buttons[current]
  thumbs.scrollTo({left:b.offsetLeft-thumbs.offsetLeft-(thumbs.clientWidth-b.offsetWidth)/2,behavior:reduced.matches?'instant':'smooth'})
}
show(0)
$('#enlarge').onclick=()=>{viewer.showModal();show(current)}
for(const [n,cls] of [[1,'next'],[-1,'prev']])for(const b of all('button.'+cls)){
  b.innerHTML=icon(cls);b.onclick=()=>show(current+n)
}
for(const el of [$('#enlarge'),$('#viewer img')]){
  let x,y
  el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
  el.addEventListener('touchend',e=>{
    const t=e.changedTouches[0],delta=t.clientX-x
    if(Math.abs(delta)>65&&Math.abs(delta)>Math.abs(t.clientY-y)*1.6){
      e.preventDefault();show(current+(delta>0?-1:1))
    }
  },{passive:false})
}

const recipes=[
  ['Heavy Bastion',[20,22,26],'Put a thorn in every plate. An attacker that gets close takes damage, and each hit on the shell brings your next pulse nearer.','“Sometimes the best weapon is an elbow.”'],
  ['Spin Engine',[32,57,65],'Swing a second mine opposite the first. Every quarter turn charges the guns and sends a free mirror beam along the gold sight.','“Once around the dial. Four streaks of light.”'],
  ['Living Swarm',[70,72,78],'Let the garden mend the shell while wasps hunt in every direction. Their pollen coats a target in sap, ready for a spark.','“We planted one tree. The rest moved in.”']
]
function build(i){
  const [name,ids,words,quote]=recipes[i]
  for(const b of all('[data-build]'))b.ariaPressed=''+(Number(b.dataset.build)===i)
  $('#blueprint-content').innerHTML=`<h3>${name}</h3><div class="recipe">${ids.map(n=>'<div>'+graftIcon(n)+'<strong>'+grafts[n].name+'</strong></div>').join('')}</div><p>${words}</p><span class="recipe-note">${quote}</span>`
}
for(const b of all('[data-build]'))b.onclick=()=>build(+b.dataset.build)
build(0)

// No audio is started until a visitor deliberately asks for it. Music fades
// under samples. The film owns the mix while its player is open.
const score=new Audio(),call=new Audio()
score.preload=call.preload='none'
score.loop=true;score.volume=.34
let requested=false,fade,clip,balloonTimer
function gain(value){
  clearInterval(fade)
  fade=setInterval(()=>{
    const d=value-score.volume
    score.volume=Math.max(0,Math.min(1,score.volume+Math.sign(d)*Math.min(Math.abs(d),.035)))
    if(Math.abs(d)<.036)clearInterval(fade)
  },33)
}
function ambience(){
  music.ariaPressed=''+requested
  music.querySelector('b').textContent=requested?'on':'off'
  music.title=requested?'Pause the score':'Play Six Footfalls'
  if(!requested||cinema.open||document.hidden){score.pause();return}
  if(!score.src)score.src='assets/sound/march.mp3'
  score.play().catch(e=>{if(e.name!=='AbortError'){requested=false;ambience()}})
}
music.onclick=()=>{requested=!requested;ambience()}
function quiet(){
  call.pause();clip=null
  for(const b of all('[data-person]'))b.ariaPressed='false'
  gain(.34)
}
call.onended=quiet
function sample(file){
  quiet();clip=file;gain(.105)
  call.src='assets/sound/'+file+'.mp3'
  call.play().catch(e=>{if(e.name!=='AbortError')quiet()})
}
for(const b of all('[data-person]')){
  const n=b.dataset.person,v=voices[n]||{text:'[Pip trills and clicks his mandibles.]',file:'pip'}
  b.querySelector('.cameo').insertAdjacentHTML('beforeend',icon('sound'))
  b.onclick=()=>{
    if(clip===v.file){quiet();return}
    $('#crew-line').textContent=n==='growl'?v.text:'“'+v.text+'”'
    sample(v.file);b.ariaPressed='true'
  }
}
const fruit=$('#fruit')
function fed(){
  fruit.classList.add('fed');fruit.title=fruit.ariaLabel='Greet Pip'
}
try{if(localStorage.getItem('carapace-keep:fruit')==='1')fed()}catch{}
let count=0
fruit.onclick=()=>{
  let saved=false
  try{localStorage.setItem('carapace-keep:fruit','1');saved=true}catch{}
  const first=!fruit.classList.contains('fed')
  const line=first?'[Happy crunch] '+(saved?'Pip will wear the fruit on his horn when you play.':'Pip loves pomegranates!'):
    ['[A long trill] Pip is asking for seconds.','[Two clicks] Oren says you’ve started something.','[A contented hum] Only a whole orchard to go.'][count++%3]
  sample('pip');fed()
  const box=$('.balloon')
  box.textContent=line;box.hidden=false
  clearTimeout(balloonTimer);balloonTimer=setTimeout(()=>box.hidden=true,4800)
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){quiet();video.pause()}
  ambience()
})
window.addEventListener('pagehide',()=>{quiet();score.pause();video.pause()})

let quality=0
let captions=false
const ccState=()=>{
  cc.ariaPressed=''+captions
  if(video.textTracks[0])video.textTracks[0].mode=captions?'showing':'hidden'
}
cc.onclick=()=>{captions=!captions;ccState()}
video.textTracks.addEventListener?.('change',()=>{
  if(video.readyState){
    captions=video.textTracks[0]?.mode==='showing'
    cc.ariaPressed=''+captions
  }
})
const playFilm=()=>{
  $('#playback').hidden=true
  video.play().catch(e=>{
    if(!cinema.open||e.name==='AbortError')return
    const notice=$('#playback')
    notice.textContent=video.error?'This video could not load. Try the other resolution or open the transcript.':'Use the player’s Play button to begin.'
    notice.hidden=false
  })
}
function loadFilm(size){
  const at=video.ended?0:video.currentTime,play=!video.src||!video.paused||video.ended
  quality=size
  for(const b of all('[data-quality]'))b.ariaPressed=''+(+b.dataset.quality===size)
  video.preload='metadata'
  video.src=size===720?'media/trailer-720.mp4':'media/trailer.mp4'
  video.onloadedmetadata=()=>{if(at>0&&at<video.duration)video.currentTime=at;ccState()}
  video.load()
  if(play)playFilm()
}
for(const b of all('[data-quality]'))b.onclick=()=>{if(quality!==+b.dataset.quality)loadFilm(+b.dataset.quality)}
for(const a of all('.watch'))a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault();quiet();cinema.showModal();ambience()
  if(video.src&&!video.error)playFilm()
  else loadFilm(quality||((matchMedia('(max-width: 900px)').matches||navigator.connection?.saveData)?720:1080))
}
cinema.onclose=()=>{video.pause();ambience()}
video.onplay=()=>$('#playback').hidden=true

// The launcher is usable from the sofa, too. Only start polling if a
// standard controller connects. Existing connections are discovered on load.
let polling=false,last=[],padIndex
const pointerPrompts=()=>document.body.classList.remove('pad')
window.addEventListener('pointerdown',pointerPrompts)
window.addEventListener('keydown',pointerPrompts)
function poll(){
  let pads
  try{pads=navigator.getGamepads?.()}catch{}
  const pad=pads&&(pads[padIndex]?.connected?pads[padIndex]:[...pads].find(p=>p?.connected&&p.mapping==='standard'))
  if(!pad){polling=false;last=[];pointerPrompts();return}
  padIndex=pad.index
  const b=pad.buttons.map(k=>k.pressed)
  b[12]||=pad.axes[1]<-.65;b[13]||=pad.axes[1]>.65;b[14]||=pad.axes[0]<-.65;b[15]||=pad.axes[0]>.65
  const hit=n=>b[n]&&!last[n]
  // An idle pad should never force layout or take focus from the pointer.
  if(![0,1,2,4,5,12,13,14,15].some(hit)){last=b;requestAnimationFrame(poll);return}
  document.body.classList.add('pad')
  const modal=$('dialog[open]'),root=modal||document
  const items=[...root.querySelectorAll('button:not(:disabled),a[href]:not(.skip),summary')].filter(e=>e.getClientRects().length)
  const selected=items.indexOf(document.activeElement)
  if(hit(1)&&modal)modal.close()
  else if(viewer.open&&(hit(14)||hit(15)))show(current+(hit(15)?1:-1))
  else if(cinema.open&&hit(2))video.paused?playFilm():video.pause()
  else if(hit(0)){
    if(selected<0&&!modal)trigger.focus()
    else if(selected>=0)items[selected].click()
  }else if([12,13,14,15,4,5].some(hit)){
    const step=hit(4)||hit(12)||hit(14)?-1:1
    const el=selected<0&&!modal?trigger:items[(selected+step+items.length)%items.length]
    el?.focus({preventScroll:true});el?.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  last=b
  requestAnimationFrame(poll)
}
const connect=()=>{if(!polling){polling=true;poll()}}
window.addEventListener('gamepadconnected',connect)
connect()
