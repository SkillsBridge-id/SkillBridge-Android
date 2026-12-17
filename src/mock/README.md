# Prototype (mockup) mode

This folder lets the app render every screen without a backend, so screenshots,
demos, and design reviews never depend on the SkillBridge API or Supabase.

## Files

| File | Purpose |
| --- | --- |
| `config.js` | Reads `EXPO_PUBLIC_MOCK_MODE` and `EXPO_PUBLIC_MOCK_LATENCY_MS`. |
| `fixtures.js` | The data filler: profile, missions, submissions, assessments, activity, achievements, career goals, preferences, and progression policy. |
| `skillbridge.js` | In-memory implementation of the same API surface as `src/api/skillbridge.js`. |
| `MockAuthProvider.jsx` | Publishes an authenticated student session through `AuthContext`. |

## How it is served

1. `src/api/skillbridge.js` exports `skillBridgeApi`, which is `mockSkillBridgeApi`
   when `isMockMode` is true and the live client otherwise. Screens import only
   `skillBridgeApi`, so nothing in `src/app/` changes between modes.
2. `src/app/_layout.jsx` swaps `AuthProvider` for `MockAuthProvider`, so
   protected screens (`/settings`, `/history`, `/progress`, `/rewards`, mission
   submissions) render as a signed-in grade XII student.
3. Every mock method waits `EXPO_PUBLIC_MOCK_LATENCY_MS` milliseconds and honours
   the caller's `AbortSignal`, so loading states remain visible.

## Switching modes

```dotenv
# Prototype mode (default on this branch)
EXPO_PUBLIC_MOCK_MODE=true
EXPO_PUBLIC_MOCK_LATENCY_MS=150

# Live backend
EXPO_PUBLIC_MOCK_MODE=false
EXPO_PUBLIC_API_BASE_URL=http://localhost:8787
```

Expo inlines `EXPO_PUBLIC_*` values at bundle time, so restart the dev server
after changing either variable:

```bash
npx expo start --clear
```

## Restyling the prototype

Edit `fixtures.js` — no screen changes are needed:

- `profile` and `account` drive Home, Profile, and the mock session.
- `missions` drives Explore, Practice, Journey, mission details, and every
  recommendation title and summary.
- `activity`, `learningPreferences`, and `progressionBaseline` drive Home,
  Progress, and Rewards (level, XP, streak, daily goal).
- `achievementCatalog` drives the Rewards and Profile badge lists; unlocked flags
  are derived from the totals in `skillbridge.js`.
- `submissions` and `assessments` drive Learning History, submission details, and
  the dashboard summary counts.
- `progressionPolicy.status` switches every provisional copy path. Set it to
  `'provisional'` to screenshot that state.

## Resetting

Mutations (`updateProfile`, `replaceCareerGoals`, `createSubmission`,
`requestAssessment`) stay in memory for the session only. Reload the app or
restart the dev server to return to the authored fixtures; nothing is written to
device storage.

## Scope

`processorConfigured` is always `false` and assessments never return scores,
matching the live contract. Keep shapes aligned with
`src/api/schema/generated.d.ts` — `npm run typecheck` fails when a fixture drifts
from the pinned OpenAPI schema.
