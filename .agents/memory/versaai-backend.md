---
name: VersaAI backend stack
description: Auth, DB schema, and frontend integration decisions for VersaAI
---

## Auth
- JWT (15m access + 30d refresh), bcryptjs (rounds=12), `SESSION_SECRET` env var
- Access token stored in localStorage (`versa-ai-token`), user profile cached in localStorage (`versa-ai-user`)
- `setAuthTokenGetter` from `@workspace/api-client-react/custom-fetch` wires JWT to all API calls automatically

## DB Schema tables (all in lib/db/src/schema/)
users, refresh_tokens, user_stats, user_achievements, achievements (seed table), activity, daily_activity, saved_themes, notifications, user_settings

## Seeding
Achievements are seeded on server startup via `src/lib/seed-achievements.ts` using `onConflictDoNothing`.

## Frontend auth flow
- New users: onboarding step 3 collects name/email/password → calls `register()` → sets token → enters app
- Returning users (onboarded flag set but no token): `AppShell` shows `AuthPage` (login/signup)
- Auth state lives in `AuthContext` (`src/lib/auth-context.tsx`); API calls in `src/lib/api.ts`

## Rate limiting
`express-rate-limit` + `app.set("trust proxy", 1)` required for Replit's proxy (X-Forwarded-For)

**Why:** Replit uses a reverse proxy so requests always come from a non-client IP without trust proxy set.
