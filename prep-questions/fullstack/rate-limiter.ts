// 5.4 Rate limiter. Implement an in-memory sliding-window or token-bucket limiter as middleware. Then explain
//  how you'd make it work across multiple instances (Redis, atomic ops).
//  - RateLimiter({ limit, windowMs, now = Date.now }).allow(key) returns true if the request is allowed.
//    Sliding window: at most `limit` allowed requests per key in any `windowMs` window. Rejected requests
//    do not count against the limit. Use the injected `now()` for time.
//  - rateLimitMiddleware(limiter, keyFn = req => req.ip) returns Express-style (req, res, next):
//    allowed -> next(); blocked -> res.status(429).send('Too Many Requests').
// example input:  const rl = new RateLimiter({ limit: 2, windowMs: 1000 }); rl.allow('a'); rl.allow('a'); rl.allow('a');
// example output: true, true, false

interface RateLimiterOptions {
  limit: number;
  windowMs: number;
  now?: () => number;
}

interface Req {
  ip: string;
  [key: string]: string;
}

interface Res {
  status(code: number): Res;
  send(body: string): Res;
}

type Middleware = (req: Req, res: Res, next: () => void) => void;

class RateLimiter {
  constructor({ limit, windowMs, now = Date.now }: RateLimiterOptions) {
    // your solution here
  }

  allow(key: string): boolean {
    // your solution here
    throw new Error('Not implemented');
  }
}

const rateLimitMiddleware = (
  limiter: RateLimiter,
  keyFn: (req: Req) => string = (req) => req.ip,
): Middleware => {
  // your solution here
  throw new Error('Not implemented');
};

export { RateLimiter, rateLimitMiddleware };
