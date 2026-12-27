const artwork={pip:0,wing:1,burst:2,rope:3,cannon:4,helm:5,shield:6,gear:7,flask:8,ray:9,mine:10,leaf:11,coin:12,forge:13,skiff:14,fruit:15}
const alias={socket:'gear',rebound:'cannon',volley:'cannon',crack:'cannon',speed:'gear',flame:'burst',magnet:'gear',sight:'helm',ward:'shield',spike:'mine',stomp:'pip',horn:'burst',lantern:'skiff',heat:'wing',spin:'gear',splash:'flask',root:'leaf',sun:'ray',prism:'ray',drop:'flask',bee:'wing',flag:'skiff'}
export const relic=(name,extra='')=>{
  const id=artwork[alias[name]||name]??0
  return '<i aria-hidden="true" class="relic '+extra+'" style="--ix:'+(id%4*100/3)+'%;--iy:'+(Math.floor(id/4)*100/3)+'%"></i>'
}
const paths={
  play:'M8 5 20 12 8 19Z',pause:'M8 5v14M16 5v14',close:'M6 6l12 12M18 6 6 18',down:'M5 9l7 7 7-7',
  prev:'m14.5 5-7 7 7 7',next:'m9.5 5 7 7-7 7',go:'M4 12h16M13 5l7 7-7 7',return:'M19 12H4m7-7-7 7 7 7',
  lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
  sound:'M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',check:'m4 12 5 5L20 6',
  reset:'M4 11a8 8 0 1 1 1 5M4 4v7h7',ccw:'M4 11a8 8 0 1 1 1 6M4 4v7h7',
  cw:'M20 11a8 8 0 1 0-1 6M20 4v7h-7',book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6Zm0 0v14',
  camp:'M4 20V8l8-5 8 5v12H4Zm5 0v-8h6v8M2 8l10-6 10 6',map:'M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2V5Zm7-2v16m6-14v16',
  export:'M4 15v5h16v-5m-8 0V3M7 8l5-5 5 5',import:'M4 15v5h16v-5M12 3v12M7 10l5 5 5-5',
  settings:'M3 6h3m4 0h11M3 12h11m4 0h3M3 18h6m4 0h8M6 4h4v4H6zm8 6h4v4h-4zm-5 6h4v4H9Z',
  route:'M5 19h11a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6h10m-3-3 3 3-3 3M3 17h4v4H3Z',
  bolt:'m14 2-10 12h7l-1 8 10-13h-7z',
  flame:'M12 22c-5 0-8-3-8-7q0-4 4-8l1 5q5-5 3-10 8 6 8 13 0 7-8 7Z',
  gem:'M12 2 22 12 12 22 2 12Z',heart:'M12 21 4 13Q0 7 6 4q4-1 6 3 2-4 6-3 6 3 2 9Z',
  time:'M5 3h14M5 21h14M7 3c0 5 1 7 5 9-4 2-5 4-5 9m10-18c0 5-1 7-5 9 4 2 5 4 5 9',
  shield:'M12 2 21 6v5q0 7-9 11-9-4-9-11V6Z',
  eye:'M2 12Q12-2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.1',
  plus:'M4 12h16M12 4v16',minus:'M4 12h16',external:'M14 4h6v6m0-6L10 14m9-1v7H4V5h7',
  target:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v6m0 10v6M1 12h6m10 0h6',
  fast:'M3 5l9 7-9 7ZM12 5l9 7-9 7Z',star:'m12 2 2.8 6.6L22 12l-7.2 3.4L12 22l-2.8-6.6L2 12l7.2-3.4Z'
}
export const icon=(name,extra='')=>'<svg aria-hidden="true" class="ico '+extra+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='pause'?4:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[name]||paths.star)+'"/></svg>'
export const portrait=(person='Nima')=>'<span class="face '+person.toLowerCase()+'" aria-hidden="true"></span>'
export const coin=n=>'<span class="money">'+relic('coin')+'<span>'+Number(n).toLocaleString('en-US')+'</span></span>'
export const ornament='<span class="ornament" aria-hidden="true"><i></i><b></b><i></i></span>'
export const btn=(action,label,style='',attrs='')=>'<button type="button" class="'+style+'" data-do="'+action+'" '+attrs+'>'+label+'</button>'
export const esc=v=>String(v).replace(/[&"<>'`]/g,c=>'&#'+c.charCodeAt(0)+';')
export const badge=(label,key)=>'<kbd data-code="'+esc(key||label)+'">'+label+'</kbd>'
export const padded=i=>String(i).padStart(2,'0')

// Rows are optically aligned using the painted centers of each master.
const centers=[
  [52,146,239,332,429],[52,146,241,337,433],[53,148,244,339,436],
  [55,147,243,338,432],[54,151,245,339,435]
]
export function graftIcon(id){
  const page=Math.floor(id/20)
  const x=((id%4)*100+50-46)/308*100
  const y=(centers[page][Math.floor(id%20/4)]-46)/408*100
  return `<i class="relic glyph-${page+1}" aria-hidden="true" style="--ix:${x.toFixed(3)}%;--iy:${y.toFixed(3)}%"></i>`
}
