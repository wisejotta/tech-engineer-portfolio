# Backup, Recovery, and Migration Rollback Checklist

## 1) Data Backup Strategy

- [ ] Enable scheduled snapshots for primary datastore (target: every 6 hours).
- [ ] Keep daily full backups for at least 14 days.
- [ ] Keep weekly backups for at least 8 weeks.
- [ ] Encrypt backups at rest and in transit.
- [ ] Store one backup copy in a second region.

## 2) Pre-Deployment Safety Checks

- [ ] Confirm backup completed successfully within last 6 hours.
- [ ] Verify restore job in staging from the latest backup.
- [ ] Export current production app config/env snapshot.
- [ ] Review migration SQL and expected row-level impact.
- [ ] Set deployment freeze window and on-call ownership.

## 3) Recovery Runbook

- [ ] Declare incident severity and create incident channel.
- [ ] Pause write traffic to affected admin/content APIs.
- [ ] Restore from most recent known-good backup in staging first.
- [ ] Run smoke checks (`/api/content`, `/api/projects`, admin read endpoint).
- [ ] Restore production database if staging validation passes.
- [ ] Re-enable writes and monitor error rate/latency for 30 minutes.

## 4) Migration Rollback Checklist (Prisma/Postgres)

- [ ] Keep backward-compatible app code for one release window.
- [ ] Run migration in staged environment with production-like data.
- [ ] If rollout fails, apply rollback SQL from migration plan.
- [ ] Re-run `prisma migrate status` and confirm expected schema.
- [ ] Re-seed only non-destructive reference data if required.
- [ ] Validate section ordering, publish flags, and timestamps.

## 5) Post-Incident/Post-Rollback

- [ ] Publish incident timeline and root cause.
- [ ] Add automated test coverage for failure mode.
- [ ] Add monitoring alert if gap identified.
- [ ] Update this checklist with new learnings.
