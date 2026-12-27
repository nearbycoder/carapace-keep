// Cast a ray from each attacker toward the tactical camera and verify that
// every blocking piece of scenery lies inside an active cutaway. No pixels
// of Lookout mode are cut, even when entering it mid-wave.
import assert from 'node:assert/strict'
import { play } from '../tools/captain.mjs'
import { Desert } from '../src/desert.js'
import { Actors, spot, high } from '../src/actors.js'
import { T, DEG, V, enamel } from '../src/model.js'

const surface=enamel(null),plain=new T.MeshBasicMaterial(),scene=new T.Scene()
const desert=new Desert(scene,surface,plain,null)
const actors=new Actors(new T.Scene(),surface,plain)
const lines=desert.sightlines,c=Math.cos(DEG*44),s=Math.sin(DEG*44)
const ray=new T.Raycaster(V(),V(0,s,c))
const camera=new T.OrthographicCamera(-1200,1200,700,-700,5,9000)
camera.position.set(0,3600*s,3600*c)
camera.lookAt(0,0,0)
camera.updateMatrixWorld()
let sampled=0,blocked=0,missed=0,highWater=0
for(const stretch of [1,1.67]){
  play({seed:428,max:24,atStep({w}){
    if(w.tick%17!==0)return
    const t=w.total/30
    desert.update(w,t,t*79,null,camera)
    actors.update(w,t,{},stretch,lines)
    highWater=Math.max(lines.count.value,highWater)
    scene.updateMatrixWorld()
    const props=[]
    scene.traverseVisible(m=>{if(m.isMesh&&m.material.isMeshStandardMaterial&&m.parent!==scene)props.push(m)})
    for(const e of w.units){
      if(!e.kind||e.kind===5&&e.r>545)continue
      const p=spot(e.a,e.r-e.lunge*3,high(e.kind,t,e.serial),stretch)
      ray.ray.origin.set(...p)
      sampled++
      const hit=ray.intersectObjects(props,false)[0]
      if(!hit)continue
      blocked++
      const pt=hit.point.applyMatrix4(camera.matrixWorldInverse).negate()
      const cut=lines.points.some((m,i)=>i<lines.count.value &&
        (pt.z-m.z)<45 && ((pt.x-m.x)**2+(pt.y-m.y)**2)*m.w<.30)
      if(!cut){
        if(missed<4)console.log('Missed',w.leg,w.tick,e.kind,e.r,stretch)
        missed++
      }
    }
  }})
}
console.log({sampled,blocked,missed,highWater})
assert.ok(blocked>100)
assert.equal(missed,0)
assert.ok(highWater<lines.points.length)
lines.reset(null,true)
lines.add([0,0,0],1)
assert.equal(lines.count.value,0)
