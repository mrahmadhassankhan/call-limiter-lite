export function rateLimit(o: { limit: number; interval?: number; burst?: number }): { acquire(): Promise<void>; tryAcquire(): boolean; wrap<A extends any[], T>(fn: (...a: A) => T): (...a: A) => Promise<Awaited<T>>; readonly pending: number };
export function concurrency(max?: number): { run<T>(fn: () => T | Promise<T>): Promise<T>; wrap<A extends any[], T>(fn: (...a: A) => T | Promise<T>): (...a: A) => Promise<T>; readonly active: number; readonly pending: number };
export function sleep(ms: number): Promise<void>;
export default rateLimit;
