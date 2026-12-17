/**
 * Prototype ("mockup") mode switch.
 *
 * When prototype mode is on, `src/api/skillbridge.js` serves every screen from
 * `src/mock/fixtures.js` instead of the live SkillBridge backend, and
 * `src/mock/MockAuthProvider.jsx` reports an authenticated student so protected
 * screens render for screenshots and demos.
 *
 * Default is ON so this branch is ready to screenshot with no configuration.
 * Set `EXPO_PUBLIC_MOCK_MODE=false` to talk to the live API again.
 *
 * Expo inlines `process.env.EXPO_PUBLIC_*` at bundle time, so changing either
 * variable requires a dev-server restart (`npx expo start --clear`).
 */

const TRUTHY_FLAGS = new Set(['1', 'true', 'yes', 'on']);

const rawFlag = process.env.EXPO_PUBLIC_MOCK_MODE?.trim().toLowerCase();

export const isMockMode = rawFlag === undefined || rawFlag === '' ? true : TRUTHY_FLAGS.has(rawFlag);

const rawLatency = Number(process.env.EXPO_PUBLIC_MOCK_LATENCY_MS ?? 150);

/** Simulated network latency in milliseconds so loading states stay visible. */
export const mockLatencyMs = Number.isFinite(rawLatency) && rawLatency > 0 ? rawLatency : 0;
