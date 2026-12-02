# 20 · Vercel release runbook (replaces Amplify, owner decision 2026-11-24)

The owner could not deploy to AWS Amplify and switched hosting to **Vercel**. `amplify.yml` and `docs/19` are kept only in case AWS is used again later.

## Facts this runbook relies on (checked 2026-11-24)
- Vercel builds Next.js 15 natively; no adapter or build spec is needed.
- Server environment variables set in the Vercel dashboard are available to route handlers at runtime (no `.env.production` step as on Amplify).
- Function duration on the Hobby plan: default and maximum 300 s ([Vercel docs](https://vercel.com/docs/functions/configuring-functions/duration)). Measured AI turns locally: about 10–14 s.
- Functions default to `iad1` (USA). Supabase project `llrxhefrqnjdwlmxozul` is in **Mumbai (ap-south-1)**, so `vercel.json` pins functions to **`bom1`** (Mumbai). Hobby allows one region.
- Node.js: `engines.node` is `>=22.12.0`, which Vercel maps to its latest major (26.x). Tests ran locally on Node 26.
- Hobby plan terms are for personal, non-commercial use; check this fits the contest entry.

## Owner steps
1. Sign in at https://vercel.com with the GitHub account that owns `ngtuananh1909/FinPilot`.
2. **Add New → Project → Import** `FinPilot` (grant the Vercel GitHub app access to that repo only).
3. Framework preset: **Next.js** (auto). Root directory `./`. Leave build/install commands default.
4. **Environment Variables** (paste lines from `.env.local`; never commit them):
   `NEXT_PUBLIC_SUPABASE_URL` (origin only), `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `AI_PROVIDER`, `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`, `AI_VISION_MODEL`, `AI_TIMEOUT_MS`, `AI_MAX_TOOL_STEPS`, `GUEST_CHAT_DAILY_LIMIT`, `GUEST_SCAN_DAILY_LIMIT`.
   Do **not** add `SEED_*` or `RLS_TEST_*`. Leave `NEXT_PUBLIC_APP_URL` for step 6.
5. **Deploy**. Vercel shows the production domain, e.g. `https://finpilot-xxxx.vercel.app`.
6. Settings → Environment Variables: add `NEXT_PUBLIC_APP_URL` = that domain (no trailing `/`), then Deployments → latest → **Redeploy**. Without it every write (guest start, transactions, chat) returns 403 by design (same-origin check).
7. Supabase → Authentication → URL Configuration: Site URL = the Vercel domain; Redirect URLs add `https://<domain>/**`, keep `http://localhost:3000/**`. Confirm Anonymous sign-ins is on.
8. Send the domain to the agent for the post-deploy smoke test.

## Notes
- Every push to `main` deploys to production automatically once the repo is connected. The agent still asks before each push.
- **Preview deployments** (other branches) get different URLs; writes there are blocked by the same-origin check. Use production for demos.
- Changing `AI_API_KEY` (free-tier key swap) = edit the variable, then Redeploy.
- Rollback: Deployments → previous deployment → **Promote to Production** (instant).
