import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { RateLimiter, rateLimitMiddleware } = await load<
  typeof import('../../prep-questions/fullstack/rate-limiter.ts')
>('fullstack', 'rate-limiter');

const clock = (start = 0) => {
  let t = start;
  return {
    now: () => t,
    advance: (ms: number) => {
      t += ms;
    },
  };
};

test('allows up to the limit, then blocks', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 2, windowMs: 1000, now: c.now });
  assert.deepEqual([rl.allow('a'), rl.allow('a'), rl.allow('a')], [true, true, false]);
});

test('keys are independent', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 1, windowMs: 1000, now: c.now });
  assert.equal(rl.allow('a'), true);
  assert.equal(rl.allow('b'), true);
  assert.equal(rl.allow('a'), false);
});

test('window slides: old requests expire', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 2, windowMs: 1000, now: c.now });
  rl.allow('a'); // t = 0
  c.advance(500);
  rl.allow('a'); // t = 500
  c.advance(499);
  assert.equal(rl.allow('a'), false, 't = 999: both still in window');
  c.advance(1);
  assert.equal(rl.allow('a'), true, 't = 1000: first request has expired');
  assert.equal(rl.allow('a'), false, 't = 1000: request at 500 is still in window');
});

test('rejected requests do not count', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 1, windowMs: 1000, now: c.now });
  rl.allow('a'); // t = 0, allowed
  c.advance(900);
  rl.allow('a'); // t = 900, rejected
  c.advance(100);
  assert.equal(rl.allow('a'), true, 't = 1000: only the t = 0 request counted');
});

test('middleware calls next() when allowed and sends 429 when blocked', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 1, windowMs: 1000, now: c.now });
  const mw = rateLimitMiddleware(rl);
  const makeRes = () => {
    const res = { statusCode: 200, body: undefined } as {
      statusCode: number;
      body: unknown;
      status: (code: number) => typeof res;
      send: (body: string) => typeof res;
    };
    res.status = (code: number) => {
      res.statusCode = code;
      return res;
    };
    res.send = (body: string) => {
      res.body = body;
      return res;
    };
    return res;
  };
  let nextCalls = 0;
  const next = () => nextCalls++;

  const res1 = makeRes();
  mw({ ip: '1.1.1.1' }, res1, next);
  assert.equal(nextCalls, 1);
  assert.equal(res1.statusCode, 200);

  const res2 = makeRes();
  mw({ ip: '1.1.1.1' }, res2, next);
  assert.equal(nextCalls, 1);
  assert.equal(res2.statusCode, 429);

  mw({ ip: '2.2.2.2' }, makeRes(), next);
  assert.equal(nextCalls, 2, 'a different IP is allowed');
});

test('middleware uses a custom key function', () => {
  const rl = new RateLimiter({ limit: 1, windowMs: 1000, now: () => 0 });
  const mw = rateLimitMiddleware(rl, (req) => req.user);
  let nextCalls = 0;
  const res = {
    status() {
      return this;
    },
    send() {
      return this;
    },
  };
  mw({ ip: 'same', user: 'u1' }, res, () => nextCalls++);
  mw({ ip: 'same', user: 'u2' }, res, () => nextCalls++);
  assert.equal(nextCalls, 2);
});

// ---- more edge cases ----
test('after a full window passes, the full limit is available again', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 3, windowMs: 1000, now: c.now });
  for (let i = 0; i < 3; i++) rl.allow('a');
  assert.equal(rl.allow('a'), false);
  c.advance(1000);
  assert.deepEqual(
    [rl.allow('a'), rl.allow('a'), rl.allow('a'), rl.allow('a')],
    [true, true, true, false],
  );
});

test('limit 1 with a 1ms window', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 1, windowMs: 1, now: c.now });
  assert.equal(rl.allow('a'), true);
  assert.equal(rl.allow('a'), false);
  c.advance(1);
  assert.equal(rl.allow('a'), true);
});

test('many keys at once', () => {
  const c = clock();
  const rl = new RateLimiter({ limit: 1, windowMs: 1000, now: c.now });
  for (let i = 0; i < 1000; i++) assert.equal(rl.allow(`user-${i}`), true);
  assert.equal(rl.allow('user-500'), false);
});

test('blocked requests do not reach the next middleware', () => {
  const rl = new RateLimiter({ limit: 0, windowMs: 1000, now: () => 0 });
  const mw = rateLimitMiddleware(rl);
  let nextCalled = false;
  let status: number | undefined;
  const res = {
    status(code: number) {
      status = code;
      return this;
    },
    send() {
      return this;
    },
  };
  mw({ ip: '1.1.1.1' }, res, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, false);
  assert.equal(status, 429);
});
