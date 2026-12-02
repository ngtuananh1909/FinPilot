# FinPilot AI

Trợ lý quyết định tài chính cá nhân cho sinh viên và người mới đi làm tại Việt Nam (**Chủ đề dự thi: Trợ lý AI — Trợ lý tài chính**). Ứng dụng web mobile-first, tiếng Việt, 5 trang: **Tổng quan, Thu chi, Trợ lý AI, Mô phỏng, Cài đặt**.

- **Đường dẫn chạy trực tuyến (Vercel):** `https://<vercel-domain>.vercel.app` *(cập nhật sau bước deploy Vercel)*
- **Dùng thử nhanh cho Ban giám khảo:** Mở link trên → bấm **Trải nghiệm demo** (vào ngay 1 chạm, chọn 1 trong 3 hồ sơ mẫu cô lập) **hoặc** bấm **Đăng nhập** với tài khoản dùng thử được ghi trong tài liệu HDSD 1 trang A4.

> Dữ liệu demo là **dữ liệu mẫu tổng hợp**. Ứng dụng không kết nối ngân hàng, không chuyển tiền, không đưa ra lời khuyên đầu tư. Số dư là số dư người dùng tự khai báo; dự báo và mô phỏng là **ước tính**.

The original specification-pack README is kept at [docs/00-spec-pack-readme.md](docs/00-spec-pack-readme.md).

## What it does
- **Guest demo** with 3 synthetic personas (student, new worker, at-risk cash flow), each a fresh anonymous Supabase identity with its own copy of the data, plus optional email/password accounts.
- **Transactions**: manual entry, CSV import with column mapping, preview and duplicate review (nothing saved until confirmed), AI receipt scan producing an editable draft.
- **Deterministic 45-day forecast** (integer VND, Asia/Ho_Chi_Minh days, balance snapshot anchor, monthly recurrence with month-end clamp, no double counting) and rule-based alerts.
- **Simulator**: buy now vs buy later on the same baseline; "safe" only if every day stays ≥ 0 and ≥ the user's minimum reserve.
- **AI Assistant** with real tool calling over six read-only finance tools; it may only *propose* a budget or savings-goal change, applied after the user clicks Confirm. 20 chats and 5 receipt scans per user per Vietnam day, enforced in the database.

## Stack
| Layer | Choice |
|---|---|
| App | Next.js 15.5.29 (App Router, Node runtime, no streaming), React 19.1.10, TypeScript 5.9 strict, Tailwind CSS 3.4 |
| Data/Auth | One Supabase project (PostgreSQL 17, Auth anonymous + email/password, RLS on every table) |
| AI | One OpenAI-compatible HTTP adapter for Gemini or OpenRouter (no vendor SDK), configured by env |
| Validation | zod 4 at every boundary |
| Tests | Vitest 5 (unit, route, static SQL, live RLS), fast-check, Playwright 1.65 (E2E, 375 px and 1280 px) |
| Hosting | Vercel, functions in `bom1` (see [docs/20-vercel-release-runbook.md](docs/20-vercel-release-runbook.md)); Amplify runbook kept in docs/19 |

## Run locally
Requirements: Node ≥ 22.12, npm, and a Supabase project with the 3 SQL migrations applied in order (`supabase/migrations/0001_init.sql`, `0002_rls_and_rpc.sql`, `0003_csv_import_commit_rpc.sql`; Anonymous Sign-Ins enabled in Supabase Auth).

```bash
npm ci
cp .env.example .env.local   # fill values yourself; never commit
npm run env:check            # prints which variables are SET/UNSET (never values)
npm run dev                  # http://localhost:3000
```

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` (project origin), `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | everything |
| `SUPABASE_SERVICE_ROLE_KEY` (server only) | guest start/reset, quota, AI messages and proposals |
| `AI_PROVIDER`, `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`, `AI_VISION_MODEL` (server only) | Assistant and receipt scan. Without them the app shows a clear "not configured" state; nothing is faked |
| `NEXT_PUBLIC_APP_URL` | same-origin checks and auth redirects |

## Scripts
| Command | What it does |
|---|---|
| `npm run typecheck` / `npm run lint` / `npm test` / `npm run build` | quality gate |
| `npm run test:coverage` | finance engine coverage |
| `npm run test:e2e` | Playwright on a local production build; creates throwaway guests on the shared DB and deletes exactly those ids |
| `npm run test:rls` | live RLS/RPC/quota suites against the approved project only |
| `npm run ai:probe` | manual check that the configured model supports tools and vision (prints booleans only) |
| `npm run seed:demo` / `seed:demo:apply` | dry-run / apply the 3 sample email accounts ([docs/17](docs/17-demo-account-seeding.md)) |
| `npm run security:bundle` | after a build, checks that server secrets are not in the client bundle |
| `npm run gen:demo-fixtures` | regenerate bundled persona data from `mock-data/` |

## Project layout
```
src/app            pages (5 main routes + welcome/login/signup/onboarding) and API route handlers
src/features/*     page UIs (dashboard, transactions, assistant, simulator, settings, welcome, auth)
src/lib/finance    pure deterministic engine (no clock, network or env access; enforced by a test)
src/lib/ai         provider adapter, tool loop, tools, policy
src/lib/assistant  chat orchestration and proposal lifecycle
src/lib/db         Supabase clients, owner-scoped repositories, server-only privileged wrappers
supabase/          migrations (applied) and proposed/rollback scripts
tests/             unit, route, static SQL, live RLS (opt-in) and e2e
docs/              specs, reviews, approval packs, runbooks, evidence
```

## Security model (short)
Owner ids come only from the verified Supabase session (`requireOwner()`); request bodies with `user_id`/`owner` keys are rejected. RLS isolates every row by `auth.uid()`; anonymous guests are the `authenticated` role. Privileged RPCs (quota, reset, CSV commit) are executable by `service_role` only, and the service-role client is created only after the owner is verified. All mutating routes check the `Origin` header. Details: [docs/08-security.md](docs/08-security.md), evidence: [docs/evidence/ac-matrix.md](docs/evidence/ac-matrix.md).

## Third-party software, assets and AI tools

### Tài nguyên có sẵn (Existing / Pre-existing Assets)
- Spec pack khởi tạo theo repo (`finpilot_ai_mvp_v1_0_agent_pack.zip`, `docs/00-spec-pack-readme.md`, `docs/01..10`).
- Bộ dữ liệu mẫu tổng hợp (`mock-data/personas.json`, `recurring-items.json`, `savings-goals.json`, `transactions.csv` → sinh thành `src/lib/demo/generated-fixtures.ts`).
- Bản tham chiếu giao diện tĩnh từ Google Stitch (`design/stitch/exports/v1/`, chỉ dùng làm visual reference; toàn bộ mã nguồn ứng dụng trong `src/`, `supabase/`, `tests/` được xây dựng cho dự án).
- Phông chữ `Alata`, `Instrument Sans`, `Red Hat Mono` qua `next/font/google` (SIL Open Font License) và bộ icon inline SVG tự vẽ cho dự án.

### Thư viện mã nguồn mở (Open-Source Libraries — khớp `package.json`)
- **Runtime dependencies:** `next` `15.5.29` (MIT), `react` `19.1.10` (MIT), `react-dom` `19.1.10` (MIT), `@supabase/supabase-js` `2.119.2` (MIT), `@supabase/ssr` `0.12.7` (MIT), `zod` `4.6.7` (MIT).
- **Dev & Test dependencies:** `typescript` `5.9.3` (Apache-2.0), `tailwindcss` `3.4.19` (MIT), `postcss` `8.5.33` (MIT), `autoprefixer` `10.7.0` (MIT), `eslint` `9.39.5` (MIT), `eslint-config-next` `15.5.29` (MIT), `@eslint/eslintrc` `3.3.7` (MIT), `vitest` `5.1.1` (MIT), `@vitest/coverage-v8` `5.1.1` (MIT), `fast-check` `4.11.0` (MIT), `@playwright/test` `1.65.1` (Apache-2.0), `@types/node` `22.20.5` (MIT), `@types/react` `19.1.17` (MIT), `@types/react-dom` `19.1.11` (MIT).

### Công cụ AI đã sử dụng (AI Tools Used)
- **Trong sản phẩm (Runtime AI Core):** OpenAI-compatible HTTP adapter gọi **Google Gemini (`gemini-3.5-flash-lite`)** (hỗ trợ fallback OpenRouter `nvidia/nemotron-3.5-super-vl:free`) cho: (1) Trợ lý tài chính AI với 6 công cụ tất định read-only (`get_financial_snapshot`, `get_spending_summary`, `forecast_cashflow`, `simulate_purchase`, `get_recurring_items`, `get_savings_goal`) và đề xuất chỉnh ngân sách/mục tiêu có bước người dùng **Xác nhận**, (2) Quét biên lai đa phương thức (Receipt Vision OCR) tạo bản nháp có thể chỉnh sửa.
- **Trong quá trình phát triển (Build-time AI Tools):** Kiro IDE (agentic coding), Google Stitch (UI visual exploration), và Google Antigravity (Gemini / Claude cho kiểm tra E2E, rà soát bảo mật và chuẩn hóa tài liệu nộp bài).
