import test from 'node:test';
import assert from 'node:assert/strict';
import { getAuthTokenConfig, getCookieOptions } from '../utils/authToken.js';

test('returns shorter token settings for a normal session', () => {
  const config = getAuthTokenConfig(false);

  assert.equal(config.expiresIn, '1h');
  assert.equal(config.cookieMaxAge, 24 * 60 * 60 * 1000);
});

test('returns longer token settings for remember me', () => {
  const config = getAuthTokenConfig(true);

  assert.equal(config.expiresIn, '30d');
  assert.equal(config.cookieMaxAge, 30 * 24 * 60 * 60 * 1000);
});

test('builds cookie options with httpOnly enabled', () => {
  const options = getCookieOptions(true);

  assert.equal(options.httpOnly, true);
  assert.equal(options.maxAge, 30 * 24 * 60 * 60 * 1000);
});
