// Run with Node 22+ and the built desktop-pet package directory.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';

const { createPet } = await import(pathToFileURL(resolve(process.argv[2], 'web/kit/body.js')));

test('only a self-chosen walk yields to a screen change', t => {
  const body = createPet({}, {
    bounds: () => ({ W: 1280, H: 720, floorY: 718, S: .42 }),
    sfx: {}, roam: 'free',
  });
  // Choose the first entry in the real roaming decision (walk).
  t.mock.method(Math, 'random', () => 0);
  for (let i = 0; i < 90; i++) body.step(1 / 60);
  assert.equal(body.layout().mode, 'walk');
  assert.equal(body.layout().roaming, true);
  body.setScreenTrip(true);
  assert.equal(body.layout().mode, 'idle');
  assert.equal(body.layout().roaming, false);

  // Stay idle during a long hand-off, then allow roaming again.
  for (let i = 0; i < 300; i++) body.step(1 / 60);
  assert.equal(body.layout().mode, 'idle');
  body.setScreenTrip(false);
  body.step(1 / 60);
  assert.equal(body.layout().roaming, true);

  body.walkTo(100, false, 'ordered');
  body.setScreenTrip(true);
  assert.equal(body.layout().mode, 'walk');
  assert.equal(body.layout().roaming, false);
});
