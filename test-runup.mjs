// Run against the patched pet package, without Electron or a chat service.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(process.argv[2])
const { createPet } = await import(pathToFileURL(resolve(root, 'web/kit/body.js')))
function depart(side, scale, start, run = true, width = 1920, stop = false) {
  const events = []
  const ctl = createPet({}, {
    sfx: {}, roam: 'off', startX: start,
    bounds: () => ({ W: width, H: 1080, S: scale, floorY: 980 }),
    onEvent: (kind, d) => { if (d?.walkId) events.push({ kind, ...d }) },
  })
  const id = 'jump-test'
  const params = { side, dy: side, rise: 120, bend: 65, time: .42, approach: true, run }
  assert(ctl.screenFlight({ to: '__screen_depart', params }, id))
  const modes = new Set()
  for (let frame = 0; frame < 1200; frame++) {
    modes.add(ctl.pet.mode)
    if (stop && frame === 15) ctl.stopWalk(id)
    ctl.step(1 / 60)
    if (events.length && !stop) break
  }
  assert.equal(events.length, 1)
  assert.equal(events[0].walkId, id)
  assert.equal(events[0].kind, stop ? 'interrupted' : 'arrived')
  return { modes: [...modes], speed: events[0].takeoffSpeed }
}

for (const side of [-1, 1]) {
  const edge = side < 0 ? 0 : 1920
  for (const scale of [.42, .756]) {
    const near = depart(side, scale, edge)
    assert.deepEqual(near.modes, ['walk', 'run', 'crouch', 'air'])
    assert(near.speed > 0)
    assert.deepEqual(depart(side, scale, 960).modes, ['run', 'crouch', 'air'])
    assert.equal(depart(side, scale, edge, false).speed, undefined)
    assert.equal(depart(side, scale, edge, true, 130).speed, undefined)
    assert.deepEqual(depart(side, scale, edge, true, 1920, true).modes, ['walk', 'idle'])
  }
}

const source = readFileSync(resolve(root, 'web/pet-app.js'), 'utf8')
function load(name) {
  const start = source.indexOf('function ' + name + '(')
  assert(start >= 0)
  return Function('return ' + source.slice(start, source.indexOf('\n}', start) + 2))()
}
const terrain = load('terrain')
const entry = load('runningEntry')
const a = { left: 0, right: 1920, top: 0, floor: 980, scale: 1 }
const b = { ...a, left: 1920, right: 3840 }
const pose = { width: 110, height: 120, targetRatio: 1.2 }
assert.equal(terrain(a, b, pose).kind, 'walk')
for (const floor of [980, 820, 1160]) {
  const p = terrain(a, { ...b, floor }, { ...pose, runHop: true })
  assert.equal(p.side, 1)
  assert.equal(entry(p, undefined, 960), p.entry)
  assert(entry(p, 240, 960) > entry(p, 120, 960))
  assert.equal(entry(p, 240, p.entry + 5), p.entry + 5)
}
console.log('PASS run-up, cancellation, narrow fallback and landing')
