import { layout } from './data.js'

function record(data, type, base = 0) {
  const o = {}
  for (const [name, f] of Object.entries(layout[type].fields)) {
    const p = base + f.index
    if (f.count === 1) Object.defineProperty(o, name, { enumerable:true, get:() => data[p] })
    else if (f.type === 'i32') o[name] = data.subarray(p, p + f.count)
    else o[name] = Array.from({ length: f.count }, (_, i) => record(data, f.type, p + f.stride * i))
  }
  return o
}

// The host owns one allocation. Gameplay changes enter through Blood exports.
// Rendering, tests, the trailer recorder and the save envelope share this view.
export class Game {
  constructor(module, seed = 173902, mode = 0) {
    this.module = module
    const e = new WebAssembly.Instance(module, {}).exports
    e.__wasm_call_ctors?.()
    this.e = e
    const size = e.game_size()
    if (size !== layout.World.size * 4) throw Error('Mismatched simulator and interface')
    this.p = e.blood_alloc(size, 16) >>> 0
    if (!this.p) throw Error('Could not allocate world')
    this.data = new Int32Array(e.memory.buffer, this.p, size / 4)
    this.w = record(this.data, 'World')
    this.init(seed, mode)
  }
  init(seed, mode) {
    this.data.fill(0)
    this.e.game_init(this.p, seed, mode)
    this.read = 0
  }
  stat(i) { return this.e.game_stat(this.p, i) }
  preview(i,field) { return this.e.game_preview(this.p,i,field) }
  price(i) { return this.e.game_price(this.p, i) }
  status(i) { return this.e.game_status(this.p, i) }
  parent(i) { return this.e.game_parent(i) }
  gate(i) { return this.e.game_gate(i) }
  buy(i) { return !!this.e.game_buy(this.p, i) }
  training(i, limit=30, apply=false) {
    const quote=this.e.game_training(this.p,i,limit,Number(apply))
    return {count:quote%32,cost:Math.floor(quote/32)}
  }
  mount(i, type) { return !!this.e.game_mount(this.p, i, type) }
  refund() { return this.e.game_refund(this.p) }
  aspect(kind) { return !!this.e.game_aspect(this.p, kind) }
  choose(choice) { return !!this.e.game_choose(this.p, choice) }
  action(n, v = 0) { return !!this.e.game_action(this.p, n, v) }
  step(turn = 0) { return this.e.game_step(this.p, turn) }
  offline(seconds) { return this.e.game_offline(this.p, Math.min(14400, Math.max(0, seconds))) }
  valid() { return !!this.e.game_valid(this.p) }
  drain(cb) {
    const stop = this.w.event_id
    const n = Math.min(256, (stop - this.read + 1073741824) % 1073741824)
    for (let i = n; i > 0; i--) cb(this.w.events[(stop - i + 256) % 256])
    this.read = stop
  }
  snapshot() { return Array.from(this.data.subarray(0, layout.World.fields.events.index)) }
  restore(array) {
    if (!Array.isArray(array) || array.length !== layout.World.fields.events.index) return false
    // Only identifiers and PRNG state can span the full signed 32-bit range.
    // Protect all integer math, including dormant slots, before passing to WASM.
    const F = layout.World.fields
    for (let i = 0; i < array.length; i++) {
      const n = array[i]
      if (!Number.isInteger(n) || n < -1000000 || n > 2147483647) return false
      if (i === F.seed.index || i === F.rng.index || i === F.route_seed.index || i === F.total.index) continue
      if (i < F.guns.index && i !== F.spin.index && i !== F.last_buy.index && n < 0) return false
      if (n > 1100000000) return false
      if (i >= F.guns.index && (n < -2 || n > 100000000)) return false
    }
    const old = this.data.slice()
    this.data.fill(0)
    this.data.set(array)
    let good = false
    try { good = this.valid() } catch {}
    if (!good) { this.data.set(old); return false }
    this.read = this.w.event_id
    return true
  }
}
