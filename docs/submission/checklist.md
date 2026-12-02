# Submission checklist (updated 2026-12-02)

| Item (docs/11) | Status | Owner action |
|---|---|---|
| Public website on Vercel (`bom1`) | **Done** (`https://finpilot-five-theta.vercel.app`) | Keep live through judging |
| 1-page A4 usage guide PDF | Built `submission-out/FinPilot-AI-Huong-Dan-Su-Dung-A4.pdf` | Review & submit |
| 3 demo account credentials | **Done** (seeded 2026-11-24 in `.tmp/demo-accounts.env`) | Embedded 1 fixed account in A4 PDF; rotate password after judging |
| Source ZIP (no secrets) | Script `scripts/make-source-zip.sh` (clean-tree guard added) | Commit final docs, run `--write` |
| README with run instructions, stack, licenses, AI tools | **Done** (`README.md` with live URL & 5 rubric sections) | Review |
| ≤ 10 slides PDF | Built `submission-out/FinPilot-AI-Slides-10p.pdf` | Review & submit (cannot edit after submission) |
| ≤ 3 min MP4 of the real app | Script `docs/submission/demo-script.md` (2m45s timeline) | Record on `https://finpilot-five-theta.vercel.app`, verify `ffprobe` ≤ 2:55 |
| Security and quota smoke tests | **Done** (local + live DB + hosted Vercel smoke test passed) | — |
| API bill estimate | Pending: set spend cap / fallback | Avoid free-tier 429 during judging; verify `npm run ai:probe` |
| Keep site active through judging | Pending | Do not change after cutoff |
| Owner approval of release and submission | Pending | Explicit G4 & final submission approval required |
