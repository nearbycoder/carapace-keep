// Browser test and film utilities. Keep the clock, controller, and replay
// helpers entirely on the test side of the HTTP boundary.
import { chromium, firefox, webkit } from 'playwright'
import { existsSync, mkdirSync } from 'node:fs'
import { once } from 'node:events'
import { serve } from './serve.mjs'
import { encode } from '../src/save.js'

const engines={chromium,webkit,firefox}
export const tmp='.work/qa'
export async function host(){
  mkdirSync(tmp,{recursive:true})
  const server=serve(process.cwd(),0)
  await once(server,'listening')
  return {url:'http://127.0.0.1:'+server.address().port+'/carapace-keep/',close:()=>server.close()}
}

export async function launch(name='chromium',options={}){
  const installed=existsSync(chromium.executablePath())
  const chrome=process.platform==='darwin'&&existsSync('/Applications/Google Chrome.app')
  const env={...process.env}
  if(name==='firefox'&&process.platform==='darwin'){
    const home=process.cwd()+'/.work/cache/fxhome'
    for(const folder of ['Application Support','Caches'])mkdirSync(home+'/Library/'+folder+'/Firefox/Profiles',{recursive:true})
    Object.assign(env,{HOME:home,CFFIXED_USER_HOME:home})
  }
  return engines[name].launch({headless:true,env,
    ...(name==='chromium'?{
      ...(!installed&&chrome?{channel:'chrome'}:{}),
      args:['--autoplay-policy=user-gesture-required','--enable-webgl','--ignore-gpu-blocklist','--disable-background-timer-throttling']
    }:{}),...options})
}

export async function prepare(page,{game,prefs,virtual=false,pad=false,at,fruit=false}={}){
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()].join(' '))})
  page.on('console',m=>{
    if(m.type()==='error')errors.push(m.text())
  })
  await page.addInitScript(({raw,prefs,virtual,pad,fruit})=>{
    if(!sessionStorage.getItem('initialized')){
      if(raw)localStorage.setItem('carapace-keep:v1',raw)
      if(prefs)localStorage.setItem('carapace-keep:v1:settings',JSON.stringify(prefs))
      if(fruit)localStorage.setItem('carapace-keep:fruit','1')
      sessionStorage.setItem('initialized','yes')
    }
    if(pad){
      const controller=window.controller={index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
      Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>controller.connected?[controller]:[]})
    }
    if(virtual){
      let n=0,at=0
      const next=new Map()
      window.requestAnimationFrame=fn=>{next.set(++n,fn);return n}
      window.cancelAnimationFrame=id=>next.delete(id)
      window.frame=(ms=0)=>{
        at+=ms
        const queue=[...next.values()]
        next.clear()
        for(const fn of queue)fn(at)
      }
      window.advance=(count=1,ms=1000/30)=>{for(let i=0;i<count;i++)window.frame(ms)}
    }
  },{raw:game?encode(game,at):null,prefs,virtual,pad,fruit})
  return errors
}
export async function ready(page,url){
  await page.goto(url,{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>document.getElementById('loading')?.hidden,{},{timeout:20000,polling:50})
  await page.evaluate(()=>document.fonts.ready.then(()=>true))
}
export const click=async(page,command)=>page.locator('[data-do="'+command+'"]:visible').last().click()
export const command=async(page,...names)=>page.evaluate(commands=>{
  for(const cmd of commands){
    const b=[...document.querySelectorAll('button')].find(el=>el.dataset.do===cmd&&!el.disabled&&el.getClientRects().length&&!el.closest('[inert]'))
    if(!b)throw Error('Missing button '+cmd)
    b.click()
  }
},names)
