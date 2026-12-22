const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Token bucket: `limit` calls per `interval` ms, smooth refill, optional burst.
export function rateLimit({ limit, interval = 1000, burst = limit } = {}) {
  if (!(limit > 0)) throw new Error('ratelimit-lite: limit must be > 0');
  let tokens = burst, last = Date.now(); const rate = limit / interval; const queue = []; let timer = null;
  const refill = () => { const now = Date.now(); tokens = Math.min(burst, tokens + (now - last) * rate); last = now; };
  const pump = () => {
    refill();
    while (queue.length && tokens >= 1) { tokens -= 1; queue.shift()(); }
    if (queue.length && !timer) { timer = setTimeout(() => { timer = null; pump(); }, Math.max(1, Math.ceil((1 - tokens) / rate))); }
  };
  const acquire = () => new Promise((res) => { queue.push(res); pump(); });
  const tryAcquire = () => { refill(); if (tokens >= 1) { tokens -= 1; return true; } return false; };
  const wrap = (fn) => async (...a) => { await acquire(); return fn(...a); };
  return { acquire, tryAcquire, wrap, get pending() { return queue.length; } };
}
// Limit how many async calls run at once.
export function concurrency(max = 1) {
  let active = 0; const q = [];
  const next = () => { if (active < max && q.length) { active++; q.shift()(); } };
  const run = (fn) => new Promise((res, rej) => { q.push(() => Promise.resolve().then(fn).then(res, rej).finally(() => { active--; next(); })); next(); });
  return { run, wrap: (fn) => (...a) => run(() => fn(...a)), get active() { return active; }, get pending() { return q.length; } };
}
export { sleep };
export default rateLimit;
