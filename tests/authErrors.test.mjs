import assert from 'node:assert/strict';
import { test } from 'node:test';
import { describeAuthError } from '../src/auth/errors.js';

test('gateway failures become a retry hint', () => {
  const error = Object.assign(new Error('Gateway Timeout'), { status: 504 });
  assert.match(describeAuthError(error), /unavailable right now/);
  assert.match(describeAuthError(new Error('upstream request timeout')), /unavailable right now/);
  assert.match(describeAuthError(new Error('Network request failed')), /unavailable right now/);
  assert.match(
    describeAuthError(Object.assign(new Error('Internal Server Error'), { status: 500 })),
    /unavailable right now/,
  );
});

test('actionable auth errors are kept verbatim', () => {
  assert.equal(describeAuthError(new Error('email rate limit exceeded')), 'email rate limit exceeded');
  assert.equal(
    describeAuthError(new Error('Invalid login credentials')),
    'Invalid login credentials',
  );
  assert.equal(
    describeAuthError(Object.assign(new Error('User already registered'), { status: 422 })),
    'User already registered',
  );
});

test('unknown errors fall back to a generic message', () => {
  assert.equal(describeAuthError(undefined), 'Something went wrong. Please try again.');
  assert.equal(describeAuthError({}), 'Something went wrong. Please try again.');
});
