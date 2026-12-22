import test from 'node:test'; import assert from 'node:assert/strict'; import rateLimit, { concurrency } from '../index.js';
test('burst then throttle', async () => { const rl = rateLimit({ limit: 5, interval: 100 }); const t = Date.now(); for (let i = 0; i < 5; i++) await rl.acquire(); assert.ok(Date.now() - t < 40); await rl.acquire(); assert.ok(Date.now() - t >= 15); });
test('tryAcquire', () => { const rl = rateLimit({ limit: 2, interval: 10000 }); assert.ok(rl.tryAcquire()); assert.ok(rl.tryAcquire()); assert.ok(!rl.tryAcquire()); });
test('rate holds', async () => { const rl = rateLimit({ limit: 10, interval: 100, burst: 1 }); const t = Date.now(); await Promise.all(Array.from({ length: 6 }, () => rl.acquire())); assert.ok(Date.now() - t >= 40, 'elapsed ' + (Date.now() - t)); });
test('concurrency', async () => { const c = concurrency(2); let cur = 0, max = 0; const job = () => c.run(async () => { cur++; max = Math.max(max, cur); await new Promise((r) => setTimeout(r, 15)); cur--; return 1; }); const r = await Promise.all(Array.from({ length: 6 }, job)); assert.equal(max, 2); assert.equal(r.length, 6); });
test('concurrency error', async () => { const c = concurrency(1); await assert.rejects(c.run(() => { throw new Error('x'); })); assert.equal(await c.run(() => 5), 5); });
test('bad limit', () => assert.throws(() => rateLimit({ limit: 0 })));
