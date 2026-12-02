# Submission checklist (updated 2026-12-02)

| Item (docs/11) | Status | Owner action |
|---|---|---|
| Public website on Vercel (`bom1`) | **Pending deploy** (config `vercel.json` + `docs/20` ready) | Approve G4 push, import repo on Vercel per `docs/20-vercel-release-runbook.md` |
| 1-page A4 usage guide PDF | Draft `docs/submission/usage-guide-A4.md` | Fill live Vercel URL + 1 fixed demo account, export 1-page A4 PDF |
| 3 demo account credentials | **Done** (seeded 2026-11-24 in `.tmp/demo-accounts.env`) | Include 1 fixed account on A4 PDF; rotate password after judging |
| Source ZIP (no secrets) | Script `scripts/make-source-zip.sh` (clean-tree guard added) | Commit final docs, run `--write` |
| README with run instructions, stack, licenses, AI tools | Updated `README.md` | Fill live Vercel URL after deploy |
| ≤ 10 slides PDF | Outline `docs/submission/slides-outline.md` | Build HTML/Playwright 10-slide PDF with live screenshots |
| ≤ 3 min MP4 of the real app | Script `docs/submission/demo-script.md` (2m45s timeline) | Record on live Vercel URL after smoke test, verify `ffprobe` ≤ 2:55 |
| Security and quota smoke tests | Local + live DB done (`docs/evidence/ac-matrix.md`); hosted smoke pending | Run `docs/20-vercel-release-runbook.md` smoke test after deploy |
| API bill estimate | Pending: set spend cap / fallback | Avoid free-tier 429 during judging; verify `npm run ai:probe` |
| Keep site active through judging | Pending | Do not change after cutoff |
| Owner approval of release and submission | Pending | Explicit G4 & final submission approval required |
