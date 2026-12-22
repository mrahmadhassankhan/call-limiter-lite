# call-limiter-lite

Token-bucket rate limiter and concurrency limiter for async calls, built for API quotas. Zero dependencies.

Zero dependencies. ESM, with TypeScript types. Node 18+.

```sh
npm install call-limiter-lite
```

## Usage

```js
import rateLimit, { concurrency } from "call-limiter-lite";

const rl = rateLimit({ limit: 60, interval: 60_000 });   // 60 calls per minute
await rl.acquire();                                        // waits if needed
const ask = rl.wrap(callModel);                            // or wrap a function

const pool = concurrency(3);                               // at most 3 at once
await Promise.all(urls.map((u) => pool.run(() => fetch(u))));
```

## License

MIT, by Ahmad Hassan Khan (Hassan AI Labs).
