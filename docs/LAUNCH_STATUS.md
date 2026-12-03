# WinBack launch status (2026-12-03)

Written while running `.claude/skills/winback-development-lead`. Names only, never values.

## What is live
- Production (`winback-eight.vercel.app`) serves `main` @ 3584d91 (2026-10-09), deployment `dpl_arz3XXPHyPPj95dbf7eFsH9dmhnt`.
- Everything newer (platform, Gmail, autopilot, security hardening, Next 16.4.6, the confirmation-link fix 70c7f84, demo video, this branch) is only in the draft PR stack #3 → #13. PR #11 (`pilot/readiness`) is open, not merged.

## Branch checks (launch/readiness)
- `tsc --noEmit` clean, `eslint` clean, `vitest` 311/311, `next build` OK.

## Environment variables
| Name | Production | Preview |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL / _ANON_KEY | set | set (WinBack-Test) |
| NEXT_PUBLIC_SITE_URL | set | not set (not needed) |
| SUPABASE_SERVICE_ROLE_KEY | set | set |
| ANTHROPIC_API_KEY | set, **value pasted in the variable's comment: rotate** | set |
| CRON_SECRET | set | set |
| RATE_LIMIT_SECRET | **missing** (rate limits fail open) | set |
| GMAIL_TOKEN_ENCRYPTION_KEY | **missing** (Gmail connect cannot store tokens) | missing |
| GOOGLE_GMAIL_CLIENT_ID / _SECRET / _REDIRECT_URI | set | missing (Gmail not testable on Preview) |
| WINBACK_GMAIL_ENABLED | missing (Gmail hidden) | missing |
| WINBACK_GMAIL_ALLOW_SEND / WINBACK_AUTONOMOUS_SEND_ENABLED | unset = nothing is sent by WinBack (intended for the pilot) | unset |
| VERCEL_TOKEN, VERCEL_PROJECT_ID, OPS_OWNER_EMAIL | set, unused by this app: delete VERCEL_TOKEN | — |

## Scheduled jobs (vercel.json)
`/api/cron/followups` 09:00 UTC, `/api/cron/gmail-maintenance` 09:15 UTC. Run on Production only. On today's production code `/api/cron/followups` is blocked by the login redirect; fixed in the stack.

## Roll back
Vercel → winback → Deployments → `dpl_arz3XXPHyPPj95dbf7eFsH9dmhnt` → Instant Rollback. Database changes from `supabase/production/pilot_upgrade.sql` are additive; take a Supabase backup before running it.

## Diagnose a failed send / signup
- Signup refusal: Vercel runtime logs, search `signup` (the Supabase error code is logged, e.g. `over_email_send_rate_limit`).
- AI draft failure: search `ai_reserve_call` or `[ai]`; "temporarily unavailable" with a missing function means migration 0014 is not applied.
- Gmail: search `[email/`; the lead's activity timeline records each attempt.
- Customers report problems to winback.service@gmail.com (footer Contact, FAQ, account menu Help & feedback).
