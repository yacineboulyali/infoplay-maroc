import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/storage/store.js';
import { schoolSession } from '../src/storage/session.js';

for (const reopen of [false, true]) {
  test('Expiration scolaire après 2 h ' + (reopen ? 'à la réouverture' : 'en continu'), () => {
    const data = new Map();
    const adapter = { get: k => data.get(k) ?? null, set: (k,v) => data.set(k,v),
      del: k => data.delete(k), keys: () => [...data.keys()] };
    let now = 100, tick, reloads = 0;
    const host = { addEventListener() {}, clearTimeout() {}, setTimeout(fn) { tick = fn; },
      location: { reload() { reloads++; } } };
    const store = createStore(adapter);
    const id = store.createProfile('Test').id;
    const enter = schoolSession(adapter, store, host, () => now);
    enter();
    for (const m of [1, 11, 21, 31, 205]) store.recordAttempt(id, 'm' + m + '-s1-a1', 5);
    const keys = ['ip-egtsi106-invite', 'ip-egtsi106-' + id, 'infoplay.times.v1', 'infoplay.pro.v1'];
    for (const key of [...keys, 'rouad.done.v1']) data.set(key, '[1]');
    now += 7199999;
    enter();
    assert.equal(Object.keys(store.state().progressByProfile[id]).length, 5);
    now++;
    if (reopen) schoolSession(adapter, createStore(adapter), host, () => now);
    else tick();
    assert.equal(reloads, 1);
    const restored = createStore(adapter);
    assert.equal(restored.active().id, id);
    assert.deepEqual(restored.state().progressByProfile[id], {});
    for (const key of keys) assert.equal(data.has(key), false);
    assert.equal(data.get('rouad.done.v1'), '[1]');
  });
}

test('Examen en cours préservé à expiration', () => {
  const data = new Map();
  const adapter = { get: k => data.get(k) ?? null, set: (k,v) => data.set(k,v),
    del: k => data.delete(k), keys: () => [...data.keys()] };
  let now = 1, tick;
  const host = { addEventListener() {}, clearTimeout() {}, setTimeout(fn) { tick = fn; },
    location: { hash: '#/dash', reload() { assert.fail('Examen interrompu'); } } };
  const store = createStore(adapter);
  const id = store.createProfile('Test').id;
  schoolSession(adapter, store, host, () => now)();
  store.recordAttempt(id, 'm1-s1-a1', 5);
  host.location.hash = '#/examen';
  data.set('infoplay.examen.v1.' + id, '{"score":15}');
  now += 7200000;
  tick();
  assert.equal(store.record(id, 'm1-s1-a1'), undefined);
  assert.equal(data.get('infoplay.examen.v1.' + id), '{"score":15}');
});
