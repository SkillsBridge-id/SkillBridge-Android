import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createPendingSignupCache, readConfirmation } from '../src/auth/pendingSignup.js';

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

test('confirmation errors are detected without treating tokens as errors', () => {
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=1#error=access_denied' }).hasError, true);
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=1&error_code=otp_expired' }).hasError, true);
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=1#access_token=ignored' }).hasError, false);
  assert.equal(readConfirmation({ url: 'not a url' }).hasError, true);
  assert.equal(readConfirmation({ url: null }).hasError, false);
});

test('confirmation callbacks are recognised from the URL and from router params', () => {
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=1' }).isConfirmation, true);
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=0' }).isConfirmation, false);
  assert.equal(readConfirmation({ url: null }).isConfirmation, false);
  // Expo Go exposes the launch URL's query only as router params.
  assert.equal(
    readConfirmation({ url: null, params: { confirmed: '1', code: 'fake-code' } }).isConfirmation,
    true,
  );
  assert.equal(
    readConfirmation({ url: null, params: { confirmed: ['1'] } }).isConfirmation,
    true,
  );
  assert.equal(readConfirmation({ url: null, params: { confirmed: '0' } }).isConfirmation, false);
});

test('PKCE confirmation codes are read from the query string or router params', () => {
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=1&code=abc-123' }).code, 'abc-123');
  assert.equal(readConfirmation({ url: null, params: { code: 'abc-123' } }).code, 'abc-123');
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in?confirmed=1' }).code, null);
});

test('implicit flow session tokens are read from the fragment', () => {
  const confirmation = readConfirmation({
    url: 'skillbridge://sign-in?confirmed=1#access_token=header.payload.signature&refresh_token=refresh-token',
  });
  assert.equal(confirmation.accessToken, 'header.payload.signature');
  assert.equal(confirmation.refreshToken, 'refresh-token');
  assert.equal(readConfirmation({ url: 'skillbridge://sign-in#access_token=only' }).refreshToken, null);
  assert.equal(readConfirmation({ url: null }).accessToken, null);
});
