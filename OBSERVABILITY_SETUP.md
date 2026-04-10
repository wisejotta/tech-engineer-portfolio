# Observability Setup Notes

## Logging

- API routes now emit structured JSON logs via `lib/observability.ts`.
- Send stdout/stderr to your platform log sink (Vercel/Datadog/CloudWatch).
- Recommended alerts:
  - sustained `rate_limit_exceeded_*`
  - repeated `admin_section_write` failures
  - 5xx response spikes on `/api/*`

## Sentry Integration (Next step)

1. Install packages:
   - `@sentry/nextjs`
2. Run setup:
   - `npx @sentry/wizard@latest -i nextjs`
3. Add env vars:
   - `SENTRY_DSN`
   - `SENTRY_AUTH_TOKEN` (CI only)
4. Verify:
   - Trigger a test error in non-production and confirm event ingestion.

> This repository now includes production logging hooks, while Sentry wiring is intentionally documented as a rollout step.
