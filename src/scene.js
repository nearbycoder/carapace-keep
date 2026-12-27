import { Effects, Sight } from './effects.js'
import {Actors} from "./actors.js"
import { T, P, V, PI, DEG, random, enamel, patina, contactMaterial, clamp, mix } from './model.js'
import { Pip } from './pip.js'
import { Desert, biomes } from './desert.js'

export class Scene {
  constructor(canvas,overlay,game,options={}){
    this.game=game;this.options=options
    const renderer=this.renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
    renderer.setClearColor(0xffd58d)
    renderer.shadowMap.enabled=true
    renderer.shadowMap.type=T.PCFShadowMap
    renderer.outputColorSpace=T.SRGBColorSpace
    renderer.toneMapping=T.ACESFilmicToneMapping
    renderer.toneMappingExposure=.96
    const scene=this.scene=new T.Scene()
    const cam=this.camera=new T.OrthographicCamera(-1200,1200,700,-700,5,9000)
    const sun=this.sun=new T.DirectionalLight(0xffe0ae,3.3)
    sun.position.set(-830,1460,380)
    sun.castShadow=true
    const depth=sun.shadow
    depth.mapSize.set(2048,2048)
    Object.assign(depth.camera,{left:-1150,right:1150,top:1180,bottom:-1180,near:10,far:3600})
    depth.bias=-.00033;depth.normalBias=1.75;depth.radius=3.3
    depth.camera.updateProjectionMatrix()
    const sky=this.sky=new T.HemisphereLight(0xfff6e9,0xf493a3,1.34)
    const rim=this.rim=new T.DirectionalLight(0xaddefe,.8)
    rim.position.set(380,336,-1120)
    scene.add(cam,sun,sky,rim)
    this.texture=patina()
    this.material=enamel(this.texture)
    const contact=this.contact=contactMaterial()
    this.desert=new Desert(scene,this.material,contact,this.texture)
    this.pip=new Pip(scene,this.material,contact)
    this.actors=new Actors(scene,this.material,contact)
    this.effects=new Effects(this)
    this.sight=new Sight(scene,game,options.lite)
    this.travel=game.w.total*79/30;this.time=game.w.total/30;this.tilt=44;this.zoom=1.095;this.cx=0;this.cy=0
    this.canvas=canvas;this.overlay=overlay
    this.resize()
  }
  resize(){
    const {canvas,overlay,renderer}=this
    const shadow=this.sun.shadow
    const size=this.options.lite?768:(canvas.clientWidth<730?1024:2048)
    if(shadow.mapSize.width!==size){
      shadow.mapSize.set(size,size)
      shadow.map?.dispose()
      shadow.map=null
    }
    const w=this.width=Math.max(1,canvas.clientWidth),h=this.height=Math.max(1,canvas.clientHeight)
    const pixel=this.pixel=Math.min(window.devicePixelRatio||1,this.options.lite?1:1.75,Math.sqrt((this.options.lite?1.25e6:3.6e6)/(w*h)))
    renderer.setPixelRatio(pixel);renderer.setSize(w,h,false)
    if(overlay){
      overlay.width=Math.round(w*pixel)
      overlay.height=Math.round(h*pixel)
      this.ctx=overlay.getContext('2d')
      this.ctx.setTransform(pixel,0,0,pixel,0,0)
    }
    this.view()
  }
  view(){
    const {width:w,height:h,camera:cam}=this
    const s=Math.sin(this.tilt*DEG), c=Math.cos(this.tilt*DEG)
    this.sin=s;this.cos=c
    const span=Math.max(1480,1880*h/w)/this.zoom
    this.stretch=clamp(h/(w*.965),1,1.67)
    this.ratio=h/span
    cam.top=span*.5;cam.bottom=-cam.top;cam.right=span*w/h*.5;cam.left=-cam.right
    cam.position.set(0,s*3600,c*3600);cam.lookAt(0,0,0)
    cam.updateProjectionMatrix();cam.updateMatrixWorld()
    this.cx=w/2;this.cy=h/2
  }
  greet(){this.pip.greet(this.time)}
  land(x,z){this.effects.land(x,z)}
  event(e){this.effects.event(e)}
  angle(x,y){return Math.round(Math.atan2(x-this.cx,(this.cy-y)/(this.stretch*this.sin))/DEG+360)%360}
  update(dt,preview){
    const {game:{w},options:o}=this
    const look=this.lookout?.active?this.lookout:null
    const live=look?.freeze?0:dt
    const t=this.time+=live*(o.reduced?.24:1)
    const dist=this.travel+=live*(w.phase===0?79:0)*(o.reduced?.35:1)
    if(this.biome!==w.biome||this.escort!==w.escort||this.watch!==w.watch){
      this.watch=w.watch
      this.escort=w.escort
      this.biome=w.biome
      const b=biomes[w.biome]
      this.sky.color.set(w.biome===2?0x99bcff:0xfff6e9)
      this.sky.groundColor.set(w.biome===2?0xef83b9:0xf493a3)
      this.sun.color.set(w.escort?0xffefd8:b[3]);this.sun.intensity=w.biome===2?1.3:3.15
      this.rim.color.set(w.biome===3?0xff7442:w.biome===2?0x737dff:0x9dcaff)
      if(w.watch){
        this.sun.color.set(0xffd4bc);this.sun.intensity=1.73
        this.sky.color.set(0xb0aaff);this.sky.groundColor.set(0x6761d9);this.rim.color.set(0x36efff)
      }
    }
    this.pip.update(w,t,dist,o,(x,z)=>look?look.dust.lift(x,z,t):this.land(x,z),preview)
    const camera=look?look.view(dt):this.camera
    this.desert.update(w,t,dist,look?camera:null,this.camera)
    this.actors.update(w,t,o,this.stretch,this.desert.sightlines)
    this.sight.update(w,this.stretch,o)
    if(look)this.sight.ground.visible=false
    this.renderer.render(this.scene,camera)
    if(!look)this.effects.draw(dt)
  }
}
