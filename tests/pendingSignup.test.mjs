import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createPendingSignupCache, hasConfirmationError } from '../src/auth/pendingSignup.js';

test('signup credentials can only be consumed once', () => {
  const cache = createPendingSignupCache();
  cache.save('learner@example.com', 'test-password');
  const saved = cache.take();
  assert.equal(saved.email, 'learner@example.com');
  assert.equal(saved.password, 'test-password');
  assert.equal(cache.take(), null);
});

test('clearing or replacing a signup discards the previous credentials', () => {
  const cache = createPendingSignupCache();
  cache.save('first@example.com', 'first-password');
  cache.save('second@example.com', 'second-password');
  assert.equal(cache.take().email, 'second@example.com');
  cache.save('third@example.com', 'third-password');
  cache.clear();
  assert.equal(cache.take(), null);
});

test('expired credentials cannot be used after the app returns from background', () => {
  const cache = createPendingSignupCache();
  const originalNow = Date.now;
  try {
    Date.now = () => 1000;
    cache.save('learner@example.com', 'test-password');
    Date.now = () => 1000 + 15 * 60 * 1000;
    assert.equal(cache.take(), null);
  } finally {
    Date.now = originalNow;
    cache.clear();
  }
});

test('confirmation errors are detected in query and fragment without using URL tokens', () => {
  assert.equal(hasConfirmationError('skillbridge://sign-in?confirmed=1#error=access_denied'), true);
  assert.equal(hasConfirmationError('skillbridge://sign-in?confirmed=1&error_code=otp_expired'), true);
  assert.equal(hasConfirmationError('skillbridge://sign-in?confirmed=1#access_token=ignored'), false);
  assert.equal(hasConfirmationError('not a url'), true);
});
