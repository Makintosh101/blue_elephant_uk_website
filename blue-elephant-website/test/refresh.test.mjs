/* The nightly refresh address on a running site (src/app/api/refresh/route.ts).
   Run against the local server on port 3000:  node --test test/refresh.test.mjs */
import assert from 'node:assert/strict';
import test from 'node:test';

const address = 'http://localhost:3000/api/refresh';

test('the nightly refresh refuses anyone who does not send the secret', async () => {
  assert.equal((await fetch(address)).status, 401);
  assert.equal((await fetch(address, { headers: { Authorization: 'Bearer not-the-secret' } })).status, 401);
});
