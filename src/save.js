import { Game } from './game.js'

const slot='carapace-keep:v1'
const old=slot+':previous',archive=slot+':archive',prefs=slot+':settings'
export const defaults={
  music:58, effects:74, speech:86, mute:false, captions:true, reduced:false, flashes:false,
  numbers:true, contrast:false, arcs:true, lite:false, speed:1, hints:true, aimAssist:false
}

// A typo/corruption check for a local, editable single-player game.
function check(str){
  let n=2166136261
  for(let i=0;i<str.length;i++)n=Math.imul(n^str.charCodeAt(i),16777619)
  return (n>>>0).toString(16).padStart(8,'0')
}
export function encode(g,at=Date.now()){
  if(!g.valid())throw Error('The current crossing could not be verified.')
  const data={format:'Carapace Keep',version:1,at,world:g.snapshot()}
  return JSON.stringify({...data,check:check(JSON.stringify(data))})
}
export function decode(module,raw){
  if(!raw || typeof raw!=='string'||raw.length>95000)throw Error('Select a Carapace Keep save file under 95 KB.')
  let data
  try{data=JSON.parse(raw)}catch{throw Error('This file is not valid JSON.')}
  const {format,version,at,world}=data||{}
  if(format!=='Carapace Keep'||version!==1)throw Error('This is not a supported Carapace Keep save.')
  if(!Number.isSafeInteger(at)||at<=0||at>8640000000000000)throw Error('This save has an invalid date.')
  if(data.check!==check(JSON.stringify({format,version,at,world})))throw Error('This save is incomplete or has changed. The original game is safe.')
  const g=new Game(module)
  if(!g.restore(world))throw Error('The crossing or grafts failed validation. The original game is safe.')
  return {at,g}
}
export function settings(storage,reduce=false){
  const o={...defaults,reduced:reduce,flashes:reduce}
  try {
    const v=JSON.parse(storage.getItem(prefs))
    for(const [key,value] of Object.entries(o)){
      if(typeof v?.[key]!==typeof value)continue
      if(typeof value==='number' && (!Number.isFinite(v[key])||v[key]<0||v[key]>100))continue
      if(key==='speed'&&![.5,1,1.5,2].includes(v[key]))continue
      o[key]=v[key]
    }
  }catch{}
  return o
}
export function writeSettings(storage,o){
  try{storage.setItem(prefs,JSON.stringify(o));return true}catch{return false}
}

export class Logbook {
  constructor(module,storage){
    this.module=module;this.storage=storage;this.error='';this.frozen=false;this.revision=null
  }
  read(key){
    try{return this.storage.getItem(key)}catch{
      this.error='Local saving is unavailable. Export a file before leaving.'
      return null
    }
  }
  open(g,now=Date.now()){
    const primary=this.revision=this.read(slot)
    const previous=this.read(old)
    for(const raw of [primary,previous]){
      if(!raw)continue
      try{
        const {at,g:verified}=decode(this.module,raw)
        if(!g.restore(verified.snapshot()))continue
        const elapsed=Math.max(0,Math.floor((now-at)/1000))
        const income=g.offline(elapsed)
        const recap={elapsed,minutes:Math.min(240,Math.floor(elapsed/60)),income,repaired:raw!==primary}
        if(recap.repaired || income>0)this.save(g,true,recap.repaired)
        return recap
      }catch{}
    }
    if(primary||previous){
      this.frozen=true
      this.error='Both autosaves are unreadable. Import a file or confirm a new journey to replace them.'
    }
    return null
  }
  save(g,force=false,repair=false){
    if(this.frozen&&!force)return false
    try{
      const data=encode(g)
      const latest=this.read(slot)
      if(!force && latest!==this.revision){
        this.frozen=true
        this.error='Another tab saved a different crossing. Reload to use it, or export this game first.'
        return false
      }
      if(latest&&!repair)this.storage.setItem(old,latest)
      this.storage.setItem(slot,data)
      this.revision=data;this.error='';this.frozen=false
      return true
    }catch{
      this.error='Could not save locally. Export a file to keep this crossing.'
      return false
    }
  }
  checkpoint(g){
    try{this.storage.setItem(archive,encode(g));return true}catch{return false}
  }
  alternate(){
    for(const key of [archive,old]){
      const data=this.read(key)
      try{if(data)return decode(this.module,data)}catch{}
    }
    return null
  }
  replace(g,other){
    if(!other.valid())return false
    const before=g.snapshot()
    if(!g.restore(other.snapshot()))return false
    try{
      const backup=new Game(this.module)
      if(backup.restore(before))this.checkpoint(backup)
    }catch{}
    this.save(g,true)
    return true
  }
}
export function download(g){
  const url=URL.createObjectURL(new Blob([encode(g)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url
  a.download='Carapace-Keep-'+String(g.w.leg).padStart(2,'0')+'-'+new Date().toISOString().slice(0,10)+'.json'
  document.body.appendChild(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),4000)
}
