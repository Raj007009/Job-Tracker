import { test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';

process.env.JWT_SECRET = 'test';

// These requests are rejected before reaching the database
test('rejects unauthenticated and invalid requests', async () => {
  const server = app.listen(0);
  const url = `http://localhost:${server.address().port}/api`;
  try {
    assert.equal((await fetch(`${url}/jobs`)).status, 401);
    const res = await fetch(`${url}/register`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'a@b.com', password: 'short' }),
    });
    assert.equal(res.status, 400);
  } finally {
    server.close();
  }
});
