import { branches, grafts } from './data.js'
import { aspects, weapons } from './story.js'
import { icon, relic, graftIcon, portrait, coin, btn, padded } from './icons.js'

const compare=[
  ['Shell'],['Capacity'],['Sockets'],['Turn',v=>v*30+'°/s'],['Half arc',v=>v+'°'],
  ['Vent',seconds],['Pulse delay',seconds],['Rescue',seconds],['Cannon'],['Pulse damage'],null,
  ['Brass/min'],['Ricochets'],['Reload',seconds],null,['Mine'],['Lance'],['Mortar'],['Sting'],['Barrier'],['Armor'],
  ['Cooling',v=>v+'/s'],['Reaction'],['SOS time',seconds]
]
function seconds(v){return +(v/30).toFixed(2)+'s'}
function comparison(g,id){
  const diff=[]
  for(const [i,stat] of compare.entries()){
    if(!stat)continue
    const before=g.stat(i),after=g.preview(id,i),format=stat[1]||String
    if(before!==after)diff.push(`<span>${stat[0]} <s>${format(before)}</s> ${icon('go')} <b>${format(after)}</b></span>`)
  }
  return diff.length?' <div class="compare">'+diff.slice(0,2).join('')+'</div>':''
}
function need(g,id){
  const owned=g.status(id)===1
  if(owned)return icon('check')+(id>=90?'Trained to the limit':'Fitted')
  const list=[]
  const p=g.parent(id)
  if(g.stat(10)<g.gate(id))list.push('Clear crossing '+g.gate(id))
  if(p>=0 && !g.w.tech[p])list.push(grafts[p].name)
  if(id<90 && id%10===9 && !g.w.tech[id-1])list.push(grafts[id-1].name)
  return list.length?icon('lock')+list.join(' + '):g.status(id)===4?(g.price(id)-g.w.brass)+' more brass needed':'Ready to fit'
}
const unlocked=(g,id)=>[0,4].includes(g.status(id))
const treeId=i=>grafts[i].branch
export const grown=w=>w.tech.subarray(0,90).reduce((sum,v)=>sum+v,0)
const ranks=w=>w.tech.subarray(90).reduce((sum,v)=>sum+v,0)

export class Forge {
  constructor(g){
    this.g=g
    this.reset()
  }
  reset(){
    this.tab=0
    this.node=0
    this.slot=0
    this.type=null
    this.focus=null
    this.receipt=-1
  }
  // Prefer a new action, then a synergy, then something for a different
  // branch. Offer a near-term goal when there is nothing affordable.
  picks(){
    const g=this.g,w=g.w
    const priority=[0,10,11,12,14,20,70,40,50,60,72,80,82,2,1,4,41,54,74,30,32,21,22,24,13,15,18,16,
      ...[[21,23,24,25,27,28,29,6],[32,34,36,57,65,37,39,69],[71,74,76,73,75,77,78,79]][(w.aspect||1)-1],
      ...grafts.map(v=>v.id)]
    const next=Array.from(new Set(priority)).filter(i=>unlocked(g,i))
    const chosen=[]
    for(const pass of [0,1,2,3]){
      for(const id of next){
        if(chosen.length===3)break
        if(chosen.includes(id))continue
        if(pass<2 && g.status(id)!==0)continue
        if(pass%2===0 && chosen.some(v=>treeId(v)===treeId(id)))continue
        chosen.push(id)
      }
    }
    // Preview the very next crossing's inventions on the first road.
    if(chosen.length<3){
      for(const id of priority){
        if(chosen.length===3)break
        if(!chosen.includes(id)&&g.status(id)===2)chosen.push(id)
      }
    }
    return chosen
  }
  inspect(id){
    this.tab=1;this.node=id
  }
  branch(n){
    const start=n*10
    let ids=Array.from({length:10},(_,i)=>i+start)
    ids.push(90+n)
    this.inspect(ids.find(i=>this.g.status(i)===0)??ids.find(i=>unlocked(this.g,i))??ids.find(i=>this.g.status(i)!==1)??start+9)
  }
  get preview(){
    return this.tab===2&&this.type?{slot:this.slot,kind:this.type}:null
  }
  buyButton(id,short=false){
    const g=this.g,status=g.status(id),ok=status===0
    if(status===1)return ' <div class="fitted">'+need(g,id)+'</div>'
    const price=coin(g.price(id))
    const lot=!short&&ok&&id>=90&&g.training(id)
    const bulk=lot&&lot.count>1?btn('bulk:'+id,'+'+lot.count+' '+coin(lot.cost),'dark-btn purchase','aria-label="Train '+lot.count+' ranks for '+lot.cost+' brass"'):''

    return btn('buy:'+id,(ok?(id<90?'Fit':'Train'):icon('lock'))+price,ok?'bronze purchase':'subtle purchase',
      'aria-label="'+(id<90?'Fit ':'Train ')+grafts[id].name+' for '+g.price(id)+' brass"'+(ok?'':' disabled'))+
      bulk+(ok||short&&status>1&&status!==4?'':'<small class="cost-note">'+need(g,id)+'</small>')
  }
  suggest(){
    const g=this.g,w=g.w
    const picks=this.picks()
    const lines=picks.map(id=>{
      const {name,description,icon:art}=grafts[id]
      const status=g.status(id)
      return `<div class="suggestion ${status?'':'possible'}">
        ${btn('node:'+id,graftIcon(id)+'<span><small>'+branches[treeId(id)].name+(id>=90?' · Rank '+(1+w.tech[id]):'')+'</small><strong>'+name+icon('next')+'</strong></span>','suggest-label')}
        <div class="description"><p>${description}</p>${comparison(g,id)}${status===2?'<small>'+need(g,id)+'</small>':''}</div>
        <div class="quote">${this.buyButton(id,true)}</div>
      </div>`
    }).join('')
    const says=w.tech[10]===0?(w.leg===1&&!w.phase?'Clear the first crossing for automatic aim.':'Fit the Clockwork Helm and I’ll take the wheel.'):w.tech[11]===0?'The Brass Rake gathers loose salvage while you steer.':w.molts>0&&w.phase===1?'Here at the well, you can try a new body or get all your brass back.':w.tech[40]&&w.tech[50]?'Heat that sap with Hot Glass for a beautiful blast.':'Choose any branch to see what we can build together.'
    return `<div class="suggest-intro">${portrait('Oren')}<div><small>Oren’s picks</small><p>${says}</p></div></div>
      <div class="suggestions">${lines||'<div class="empty">Every graft has taken root. Every crew is fully trained.</div>'}</div>
      <div class="tally"><span>${grown(w)} / 90 grafts · ${ranks(w)} training ranks</span>${btn('tab:1','All branches '+icon('next'),'text-btn')}</div>`
  }
  tree(){
    const g=this.g,w=g.w,id=this.node,n=treeId(id)
    const choices=branches.map((b,i)=>{
      let done=0,ready=0
      for(let j=0;j<10;j++){
        const k=i*10+j
        done+=w.tech[k]
        if(!g.status(k))ready++
      }
      return btn('branch:'+i,`${relic(b.icon)}<span>${b.name}</span><em>${done}/10</em>${ready?'<b></b>':''}`,'branch '+(i===n?'chosen':''),'aria-pressed="'+(n===i)+'"')
    }).join('')
    const dots=[[0,1],[1,0],[1,2],[2,0],[2,2],[3,0],[3,2],[4,0],[4,2],[5,1]]
    const lines=[],nodes=dots.map(([x,y],j)=>{
      const k=n*10+j
      if(j){
        const prev=j===1?[0]:j===9?[7,8]:[j-2]
        for(const q of prev){
          const [a,b]=dots[q]
          lines.push(`<path class="${w.tech[k]?'filled':w.tech[n*10+q]?'edge':''}" d="M${a*20} ${b*14} L${x*20} ${y*14}"/>`)
        }
      }
      const owned=!!w.tech[k],s=g.status(k)
      const options='aria-pressed="'+(k===id)+'" aria-label="'+grafts[k].name+(owned?', fitted':!s?', ready':', '+g.price(k)+' brass')+'" title="'+grafts[k].name+'" style="grid-column:'+(x+1)+';grid-row:'+(y+1)+'"'
      return btn('node:'+k,graftIcon(k)+
        '<em>'+(owned?icon('check'):s===0?icon('plus'):s===4?g.price(k):icon('lock'))+'</em>',
        'bud '+(owned?'grown':s===0?'possible':s===4?'later':'locked')+(k===id?' inspected':''),options)
    }).join('')
    const t=90+n,branch=branches[n]
    const {name,description,icon:art}=grafts[id]
    const detail=`<section class="details">
      <div class="details-top"><span class="big-relic">${graftIcon(id)}</span><div>
        <small>${id>=90?'Training · Rank '+w.tech[id]+' / 30':branch.name+(id%10===9?' · Crown':' · Graft '+(1+id%10))}</small>
        <h3>${name}</h3></div></div>
      <div class="details-text"><p>${description}</p>${comparison(g,id)}</div>
      <div class="quote">${this.buyButton(id)}</div>
    </section>`
    return `<div class="branch-view"><nav aria-label="Branches">${choices}</nav>
      <div class="cultivate">
        <div class="branch-title"><h3>${branch.name}</h3><span>${branch.label}</span></div>
        <div class="tree">
          <svg class="connections" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>${nodes}
        </div>
        ${btn('node:'+t,graftIcon(t)+'<span>Train · '+grafts[t].name+'</span><em>'+w.tech[t]+' / 30</em>','train '+(id===t?'chosen':''),'aria-pressed="'+(t===id)+'"')}
        ${detail}
      </div>
    </div>`
  }
  sockets(){
    const g=this.g,w=g.w,count=g.stat(2)
    const slot=this.slot=Math.min(count-1,this.slot)
    const actual=w.guns[slot].kind,kind=this.type||actual
    const selected=weapons[kind],locked=kind!==1&&!w.tech[selected[3]]
    const offsets=[0,180,90,270,45,225,135,315]
    const sockets=offsets.map((angle,i)=>{
      const gun=weapons[w.guns[i].kind]
      const attr=`style="--deg:${angle}deg" `
      if(i>=count)return '<span class="peg" '+attr+'>'+icon('lock')+'</span>'
      return btn('peg:'+i,(gun[3]?graftIcon(gun[3]):relic(gun[1]))+'<em>'+(i+1)+'</em>','peg '+(i===slot?'equipped':''),attr+'aria-pressed="'+(slot===i)+'" aria-label="Socket '+(i+1)+' · '+gun[0]+'"')
    }).join('')
    const list=weapons.slice(1).map(([name,art,_,key],j)=>{
      const i=j+1
      return btn('weapon:'+i,(key?graftIcon(key):relic(art))+name+(i===actual?icon('check'):key&&!w.tech[key]?icon('lock'):''),'fixture '+(i===kind?'chosen':''),'aria-pressed="'+(kind===i)+'"')
    }).join('')
    return `<div class="refit">
      <div class="layout">
        <small>${count} / 8 sockets · gold sight at top</small>
        <div class="orbit"><canvas width="480" height="480" id="portrait" aria-label="Preview of Pip and the selected weapon"></canvas>${sockets}</div>
        <small>${g.stat(4)*2}° cannon arc · ${g.stat(3)*30}° per second</small>
      </div>
      <div class="refit-info">
        <h3>Socket ${slot+1} <em>${offsets[slot]}°</em></h3>
        <p>Select a socket, then a weapon. Refits are free.</p>
        <div class="fixture-list">${list}</div>
        <p class="preview-text">${selected[2]}</p>
        ${locked?btn('node:'+selected[3],'Find '+grafts[selected[3]].name+icon('next'),'dark-btn'):kind===actual?'<div class="fitted">'+icon('check')+' Equipped</div>':btn('mount','Fit '+selected[0],'bronze')}
      </div>
    </div>`
  }
  body(){
    const w=this.g.w,can=w.phase===1&&w.molts>0
    return `<div class="bodies">
      <p>${!w.molts?'Defeat the first giant on crossing 6 to molt and choose a body.':!can?'Change your body for free at any well.':'Choose a body for the road ahead. Change it at any well.'}</p>
      <div class="body-list">${aspects.slice(1).map(([name,text,art],j)=>{
        const i=j+1
        return btn('aspect:'+i,relic(art)+'<span><strong>'+name+'</strong>'+text+'</span>'+(i===w.aspect?icon('check'):can?icon('next'):icon('lock')),'mutation '+(w.aspect===i?'chosen':''),'aria-pressed="'+(w.aspect===i)+'"'+(can?'':' disabled'))
      }).join('')}</div>
      <div class="rebuild"><span>${grown(w)} / 90 grafts · ${ranks(w)} ranks<br>${w.phase===1?'Refund all grafts and training.':'Rebuild for a full refund at a well.'}</span>
      ${btn('refund',icon('reset')+' Rebuild '+coin(w.spent),'dark-btn',w.phase!==1||!w.spent?'disabled':'')}</div>
    </div>`
  }
  html(){
    const tabs=['Picks','Branches','Sockets','Body']
    return `<nav class="tabs" aria-label="Forge sections">${tabs.map((name,i)=>btn('tab:'+i,name,'tab '+(this.tab===i?'active':''),'aria-pressed="'+(this.tab===i)+'"')).join('')}</nav>
      <div class="forge-content">${[this.suggest,this.tree,this.sockets,this.body][this.tab].call(this)}</div>`
  }
}
