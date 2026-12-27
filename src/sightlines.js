import { T, V } from './model.js'

// Scenery keeps its depth and continues to cast shadows. When a tower,
// palm or bridge rail crosses a live target, open a feathered cutaway
// only in the intervening fragments. Use the same projected center as
// the actual animated unit, including the extra reach in portrait mode.
const capacity=32
export class Sightlines{
  constructor(surface){
    const mat=this.material=surface.clone()
    this.count={value:0}
    this.points=Array.from({length:capacity},()=>new T.Vector4())
    this.p=V()
    mat.onBeforeCompile=s=>{
      surface.onBeforeCompile(s)
      s.uniforms.visibleTargets=this.count
      s.uniforms.sightlines={value:this.points}
      s.fragmentShader=`
        uniform vec4 sightlines[${capacity}];
        uniform int visibleTargets;
      `+s.fragmentShader.replace('#include <clipping_planes_fragment>',`
        #include <clipping_planes_fragment>
        for (int i=0; i<${capacity}; ++i) {
          if (i >= visibleTargets) break;
          vec4 mark = sightlines[i];
          vec3 delta = vViewPosition - mark.xyz;
          float r2 = dot(delta.xy, delta.xy) * mark.w;
          if (r2 < 1.0 && delta.z < 45.0) {
            // A fixed screen-space pattern avoids cumulative transparency
            // where a prop has many layers of overlapping triangles.
            float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
            if (r2 < .30 + .70 * grain) discard;
          }
        }
      `)
    }
  }
  reset(camera,station){
    this.view=camera?.matrixWorldInverse
    this.station=station
    this.count.value=0
  }
  add([x,y,z],scale){
    if(!this.view||this.count.value>=capacity)return
    // Skip the empty central lane, except by a departing outpost.
    if(!this.station && Math.abs(.829038*x+.559193*z)<300)return
    const p=this.p.set(x,y,z).applyMatrix4(this.view)
    const radius=Math.min(174,84*scale)
    this.points[this.count.value++].set(-p.x,-p.y,-p.z,1/(radius*radius))
  }
}
