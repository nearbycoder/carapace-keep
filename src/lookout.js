import { T, DEG, clamp } from './model.js'
import { btn, icon } from './icons.js'

// A panorama at the horizon of the actual 3D board. The sun, dunes, crystal
// silhouettes, wind and fire are evaluated from the world-space view ray.
function horizon(texture){
  const uniforms={grain:{value:texture},hour:{value:0},land:{value:0}}
  const sky=new T.Mesh(new T.SphereGeometry(6500,36,20),
    new T.ShaderMaterial({
      side:T.BackSide,depthWrite:false,uniforms,toneMapped:false,
      vertexShader:`
        varying vec3 ray;
        void main(){
          ray=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        uniform sampler2D grain;
        uniform float hour;
        uniform float land;
        varying vec3 ray;
        float field(vec2 v){return texture2D(grain,v/256.).r;}
        float cloud(vec2 p){
          return .52*field(p)+.275*field(p*2.04)+.136*field(p*4.3)+.069*field(p*9.);
        }
        void main(){
          vec3 d=normalize(ray);
          float y=d.y;
          vec2 edge=normalize(d.xz+vec2(.000001));
          float x=atan(d.x,-d.z);
          float t=hour;
          float night=float(land==2.);
          float heat=float(land==3.);
          float sea=float(land==4.||land==1.);
          vec3 horizon=mix(mix(mix(vec3(1.,.85,.65),vec3(1.,.906,.76),sea),vec3(.827,.65,.85),night),vec3(1.,.55,.24),heat);
          vec3 peak=mix(mix(vec3(.17,.42,.79),vec3(.12,.13,.39),night),vec3(.4,.12,.23),heat);
          float phase=smoothstep(-.1,.5,y);
          vec3 col=mix(horizon,peak,pow(phase,.58));
          float f=length(d-normalize(vec3(-.38,.143,-1.)));
          float glow=exp(-f*4.6);
          col+=vec3(.66,.47,.18)*glow;
          float disc=1.-smoothstep(.046,.047,f);
          col=mix(col,mix(vec3(1.,1.,.86),vec3(.95,.95,1.),night),disc);
          vec2 uv=(12.+38.*y)*edge+vec2(t*.26,11.);
          float v=cloud(uv+vec2(1.,2.)*field(uv*.53));
          vec3 milk=mix(vec3(1.,.93,.8),vec3(.63,.44,.72),night);
          col=mix(col,milk,.54*smoothstep(.53,.71,v)*smoothstep(-.05,.17,y));
          col+=.1*vec3(1.,.78,.59)*smoothstep(.63,.68,v);
          if(heat>0.){
            vec2 wind=vec2(x*40.7436654,24.*y-1.38*t);
            wind.x+=1.84*field(vec2(wind.x,wind.y*.42))+sin(y*16.-t)*.6;
            float plume=.56*field(wind)+.33*field(2.*wind)+.11*field(4.*wind);
            float fire=plume*(1.-smoothstep(.02,.36,y))+.3*(1.-smoothstep(.01,.125,y));
            col=mix(col,vec3(.46,.14,.18),smoothstep(.25,.51,fire));
            col+=vec3(.75,.26,.06)*smoothstep(.43,.78,fire);
            col+=vec3(.59,.49,.18)*smoothstep(.69,1.04,fire);
          }
          if(night>0.){
            vec2 stars=floor(vec2(x*651.899,y*640.));
            float glint=field(stars+.5);
            col+=vec3(.8,.8,1.)*smoothstep(.99,1.,glint)*smoothstep(.05,.4,y)*(.67+.33*sin(t*2.+stars.x));
          }
          // Several distant ridges, with abrupt spires interrupting the sand.
          for(int i=0;i<3;i++){
            float j=float(i);
            float p=x*9.+61.*j;
            vec2 path=edge*9.+vec2(31.,61.*j);
            float n=cloud(path);
            float m=field(path*2.3);
            float rim=.126*(n-.29)+.024*cos(p*2.)-.049*j;
            float pinnacle=smoothstep(.58,.71,m);
            rim+=.083*pinnacle*(.6+.4*field(path*5.));
            rim+=night*.14*pow(abs(fract(x*10.185916+j*.15)*2.-1.),7.)*m;
            rim-=sea*.043;
            vec3 ink=mix(mix(vec3(.69,.32,.31),vec3(.22,.16,.38),night),vec3(.45,.1,.12),heat);
            vec3 rock=mix(horizon,ink,(.33+j*.16)*(.65+.37*field(path*4.)));
            rock+=.065*vec3(1.,.66,.48)*(1.-smoothstep(.003,.014,rim-y));
            col=mix(col,rock,1.-smoothstep(rim-.001,rim+.001,y));
          }
          col=mix(col,horizon,1.-smoothstep(-.108,.024,y));
          float graininess=field(gl_FragCoord.xy)-.5;
          gl_FragColor=vec4(col+.014*graininess,1.);
        }`
    }))
  sky.frustumCulled=false
  sky.renderOrder=-10
  return {sky,uniforms}
}

// Dust comes from each actual tripod landing, then falls behind Pip in
// the moving ground frame. One draw call for the entire wake.
function powder(){
  const count=96
  const xyz=new Float32Array(count*3),fade=new Float32Array(count)
  const position=new T.BufferAttribute(xyz,3),alpha=new T.BufferAttribute(fade,1)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',position);geometry.setAttribute('fade',alpha)
  const uniforms={tint:{value:new T.Color()},resolution:{value:1}}
  const material=new T.ShaderMaterial({uniforms,depthWrite:false,transparent:true,
    vertexShader:`
      attribute float fade;
      varying float density;
      uniform float resolution;
      void main(){
        density=abs(fade);
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        float scale=fade>0.?10.:44.+65.*(1.-density);
        gl_PointSize=clamp(resolution*scale/max(1.,-p.z),1.,180.);
      }`,
    fragmentShader:`
      varying float density;
      uniform vec3 tint;
      void main(){
        float r=length(gl_PointCoord-.5);
        float densityAtPoint=1.-smoothstep(.0,.5,r);
        gl_FragColor=vec4(tint,densityAtPoint*density);
      }`
  })
  const cloud=new T.Points(geometry,material),particles=[]
  cloud.frustumCulled=false
  let next=0
  return {cloud,particles,
    lift(x,z,t){
      for(let i=0;i<9;i++){
        const k=next++%count,b=k*1.57
        particles[k]={x:x+Math.sin(k*45)*19,z:z+Math.cos(k*23)*14,t,v:21+23*Math.sin(k)**2,b,speck:i%3===1}
      }
    },
    update(s,t,climate){
      uniforms.tint.value.setHex(climates[climate],T.LinearSRGBColorSpace)
      uniforms.resolution.value=s.height*s.pixel*1.62
      for(let k=0;k<count;k++){
        const p=particles[k]
        if(!p){fade[k]=0;continue}
        const dt=t-p.t,f=dt/(p.speck?.74:1.4)
        if(f>=1||f<0){fade[k]=0;continue}
        xyz[k*3]=p.x+(57+Math.sin(p.b)*64)*dt
        xyz[k*3+1]=p.speck?11+230*dt-314*dt*dt:p.v*(.28+dt)+6
        xyz[k*3+2]=p.z-(77+Math.cos(p.b)*57)*dt
        fade[k]=(p.speck?.94:-.4)*(1-f)**1.3
      }
      position.needsUpdate=alpha.needsUpdate=true
    }
  }
}

const climates=[0xffd9a6,0xffe7c3,0xd3a6d9,0xff8c3d,0xffe7c3]
const $=id=>document.getElementById(id)
const symbol=(n,k,label)=>btn('lens:'+n,icon(k),'small-round metal','title="'+label+'" aria-label="'+label+'"')
export function toolbar(){
  return `<section class="lookout" role="dialog" aria-modal="true" aria-label="Lookout. The crossing is paused." tabindex="-1">
    <div class="pane">
      <div class="lens-menu">
        ${btn('back',icon('return')+' Back','dark-btn','data-first')}
        <span class="lens-title">Lookout <small>Time paused</small></span>
        ${btn('lens:snap',icon('export')+' Photo','bronze','aria-label="Save a photo"')}
      </div>
      <div class="lens-tools">
        <div class="lens-tip">Drag to orbit · Tap the scene to bring controls back</div>
        <div class="lens-strip">
          ${symbol('left','ccw','Orbit left')+symbol('right','cw','Orbit right')+symbol('rise','down','Raise camera')+
          symbol('lower','down','Lower camera')+symbol('far','minus','Zoom out')+symbol('near','plus','Zoom in')}
        </div>
        <div class="lens-actions">
          ${btn('lens:crew','Crew','dark-btn')+btn('lens:freeze','Still','dark-btn')+btn('lens:drift','Orbit','dark-btn')+btn('lens:hide',icon('eye')+' Hide','dark-btn')}
        </div>
      </div>
    </div>
  </section>`
}

// The Lookout never advances the WASM world. Its extra visual time is
// rolled back before the paused tactical view is restored.
export class Lookout{
  constructor(app){
    this.app=app
    const s=this.scene=app.scene
    this.camera=new T.PerspectiveCamera(34,1,2,8000)
    this.target=new T.Vector3()
    this.fog=new T.Fog(0xffd9a6,1300,3200)
    this.active=false
    const veil=$('veil')
    veil.addEventListener('pointerdown',e=>{
      if(!this.active||e.button!==0||e.target.closest('button'))return
      this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:this.yaw,pitch:this.pitch}
      veil.setPointerCapture(e.pointerId)
    })
    veil.addEventListener('pointermove',e=>{
      if(!this.drag||e.pointerId!==this.drag.id)return
      const {x,y,yaw,pitch}=this.drag
      const dx=(x-e.clientX)*212/s.width,dy=(e.clientY-y)*116/s.height
      if(Math.abs(dx)+Math.abs(dy)>1){
        this.drag.moved=true
        this.yaw=yaw+dx;this.pitch=clamp(pitch+dy,this.person?-9:1.2,this.person?38:80)
        this.limit()
        this.drift=false;this.labels()
        if(this.freeze)app.draw()
      }
    })
    const release=e=>{
      if(!this.drag||e.pointerId!==this.drag.id)return
      if(!this.drag.moved&&e.type==='pointerup'){
        if(this.clean)this.hide(false)
        else{s.greet();app.sound.fx('pip',.46,.8)}
      }
      this.drag=null
    }
    veil.addEventListener('pointerup',release)
    veil.addEventListener('pointercancel',release)
    veil.addEventListener('wheel',e=>{
      if(!this.active)return
      e.preventDefault();this.zoom(e.deltaY*.001);app.draw()
    },{passive:false})
  }
  enter(){
    const s=this.scene
    if(!this.sky){
      Object.assign(this,horizon(s.texture))
      this.dust=powder()
      s.scene.add(this.sky,this.dust.cloud)
    }
    Object.assign(this,{active:true,yaw:8,pitch:6.2,dist:1360,drift:false,freeze:s.options.reduced,drag:null,
      origin:[s.time,s.travel,s.pip.helloAt],clean:false,person:0})
    this.dust.particles.length=0
    this.dust.cloud.visible=!s.options.reduced&&!s.options.lite
    this.sky.visible=true;s.scene.fog=this.fog
    $('app').classList.add('tour')
    this.labels()
    this.app.draw()
  }
  leave(){
    if(!this.active)return
    this.active=false;this.drag=null
    const s=this.scene
    s.time=this.origin[0];s.travel=this.origin[1];s.pip.helloAt=this.origin[2]
    for(const face of s.pip.crew)face.focus=false
    if(this.fill)this.fill.visible=false
    s.scene.fog=null;this.sky.visible=false;this.dust.cloud.visible=false
    $('app').classList.remove('tour','no-tools')
    this.app.draw()
  }
  zoom(step){this.dist=clamp(this.dist*Math.exp(step),this.person?39:500,this.person?147:1860)}
  limit(){
    if(!this.person)return
    const a=this.scene.pip.crew[this.person-1].yaw
    this.yaw=clamp(this.yaw,a-58,a+58)
  }
  crew(){
    if(!this.person)this.previous={yaw:this.yaw,pitch:this.pitch,dist:this.dist}
    this.person=(this.person+1)%3
    const crew=this.scene.pip.crew
    crew.forEach((p,i)=>p.focus=i+1===this.person)
    if(this.person){
      if(!this.fill){
        this.fill=new T.DirectionalLight(0xffe1bc,1.88)
        this.scene.scene.add(this.fill,this.fill.target)
      }
      this.fill.visible=true
      this.yaw=crew[this.person-1].yaw+6
      this.pitch=2.4;this.dist=67
      this.scene.greet()
    }else {this.fill.visible=false;Object.assign(this,this.previous)}
    this.drift=false;this.labels();this.app.draw()
  }
  labels(){
    const action=k=>document.querySelector('[data-do="lens:'+k+'"]')
    action('crew').textContent=['Crew','Oren','Pip'][this.person]
    action('crew').ariaLabel=['Crew · Visit Nima and Oren','Oren · Visit the workshop','Pip · Return to the keep'][this.person]
    document.querySelector('.lens-title').firstChild.data=['Lookout ','Nima ','Oren '][this.person]
    document.querySelector('.lens-tip').textContent=this.person?'Tap to wave · Choose '+(this.person===1?'Oren':'Pip')+' to switch views':'Drag to orbit · Tap the scene to bring controls back'
    for(const k of ['freeze','drift']){
      const el=action(k)
      if(!el)continue
      el.ariaPressed=''+this[k]
      el.classList.toggle('selected',this[k])
    }
  }
  hide(value){
    this.clean=value
    $('app').classList.toggle('no-tools',value)
    if(value)document.querySelector('.lookout').focus({preventScroll:true})
    else document.querySelector('[data-do="lens:hide"]').focus({preventScroll:true})
  }
  command(n){
    if(n==='crew')return this.crew()
    if(n==='hide')return this.hide(!this.clean)
    if(n==='drift'||n==='freeze'){this[n]=!this[n];this.labels();return}
    if(n==='snap'){
      this.app.draw()
      this.scene.canvas.toBlob(blob=>{
        if(!blob)return this.app.toast('Couldn’t take that photo.')
        const a=document.createElement('a')
        a.href=URL.createObjectURL(blob)
        a.download='Pip-crossing-'+this.app.w.leg+'.png'
        a.click()
        setTimeout(()=>URL.revokeObjectURL(a.href),30000)
      })
      this.app.sound.fx('lock')
      return
    }
    if(n==='near'||n==='far')this.zoom(n==='near'?-.16:.16)
    else {
      this.drift=false;this.labels()
      this.yaw+=n==='left'?-18:n==='right'?18:0
      this.pitch=clamp(this.pitch+(n==='rise'?9:n==='lower'?-9:0),this.person?-9:1.2,this.person?38:80)
      this.limit()
    }
    this.app.draw()
  }
  view(dt){
    const s=this.scene,w=s.game.w,c=this.camera
    if(this.drift&&!this.person)this.yaw+=dt*6.8
    const a=(this.person&&this.drift?this.scene.pip.crew[this.person-1].yaw+Math.sin(s.time*.37)*30:this.yaw)*DEG,y=this.pitch*DEG
    const ratio=s.width/s.height
    const dist=Math.min(4200,this.dist/Math.min(1,ratio*(this.person?1.55:1.04)))
    // A high, close view rises to the ramparts. Low angles stay on Pip’s face.
    const height=149+40*Math.sin(y)+107*clamp((this.pitch-12)/14)*clamp((1280-this.dist)/355)
    const away=dist*Math.cos(y)
    const target=this.target.set(0,height,0)
    if(this.person){
      this.scene.pip.crew[this.person-1].mark.getWorldPosition(target)
      target.y+=5*clamp((64-this.dist)/23)
    }
    c.position.set(away*Math.sin(a),dist*Math.sin(y),away*Math.cos(a)).add(target)
    if(this.person){
      this.fill.position.copy(c.position);this.fill.position.y+=20
      this.fill.target.position.copy(target)
    }
    c.aspect=ratio;c.fov=34
    c.lookAt(target);c.updateProjectionMatrix();c.updateMatrixWorld()
    this.sky.position.copy(c.position)
    const climate=w.watch?2:w.escort?4:w.biome
    if(this.dust.cloud.visible)this.dust.update(s,s.time,climate)
    this.uniforms.land.value=climate
    this.uniforms.hour.value=s.time
    this.fog.color.set(climates[climate])
    this.fog.near=dist+(this.person?10:315);this.fog.far=dist+(this.person?530:1860)
    return c
  }
}
