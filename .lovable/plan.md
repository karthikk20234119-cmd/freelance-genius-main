
# FreelanceClaw V3 — Implementation Plan

## Architecture

```text
┌──────────────────────┐      ┌─────────────────────────┐      ┌──────────────────────┐
│  React Dashboard     │◄────►│  Lovable Cloud Backend  │◄────►│  External Python     │
│  (TanStack Start)    │      │  - Postgres + RLS       │      │  Worker (you host)   │
│  10 modules          │      │  - Auth                 │      │  - Crawl4AI scrape   │
│                      │      │  - Server functions     │      │  - Browser Use       │
│                      │      │  - Telegram webhook     │      │  - Ollama/LanceDB    │
│                      │      │  - Groq proposals       │      │  POSTs jobs in       │
└──────────────────────┘      └─────────────────────────┘      └──────────────────────┘
```

The Python worker talks to our backend via authenticated `/api/public/*` routes (HMAC-signed). Everything user-facing runs on Lovable.

## Phase 1 — Design (this turn after plan approval)

Run `design--create_directions` with the 3 visual preference questions locked in first (palette, type pair, layout). Brief: *light-mode glassmorphism SaaS dashboard for AI freelance automation, sidebar nav, analytics cards, futuristic but professional*. Show 3 rendered directions. User picks one.

## Phase 2 — Frontend shell (all 10 modules)

Route structure under `src/routes/`:

```text
__root.tsx                  → sidebar layout + topbar
_authenticated.tsx          → auth guard
_authenticated/index.tsx    → Dashboard (KPIs, recent jobs, pipeline)
_authenticated/jobs.tsx     → Job Hunter (table, filters, scoring)
_authenticated/proposals.tsx→ AI Proposal Writer (editor + RAG context)
_authenticated/ace.tsx      → ACE Reflection Engine
_authenticated/approvals.tsx→ Telegram Approval queue
_authenticated/browser.tsx  → Browser Submission Engine status
_authenticated/memory.tsx   → RAG Memory Engine (vector explorer)
_authenticated/clients.tsx  → Client CRM
_authenticated/outreach.tsx → WhatsApp Outreach
_authenticated/analytics.tsx→ Weekly Analytics
_authenticated/settings.tsx → API keys, Telegram link, worker token
login.tsx
api/public/worker/jobs.ts   → Python worker POSTs scraped jobs
api/public/worker/responses.ts → submission/response callbacks
api/public/telegram/webhook.ts → Telegram approve/reject buttons
```

MVP modules (Dashboard, Jobs, Proposals, Approvals, Settings) are fully wired end-to-end. The other 5 are polished, navigable pages with real schema + empty states + scaffolded components (not lorem-ipsum placeholders).

Component layout: `src/components/{layout, dashboard, jobs, proposals, approvals, clients, analytics, ui}`. Shadcn primitives only via design tokens (no hard-coded colors).

## Phase 3 — Backend (Lovable Cloud)

Tables (Postgres + RLS, per-user scoped):

- `jobs` — id, source, source_job_id, title, description, budget, client_meta, score, scored_at, status (new|scored|proposed|approved|submitted|won|lost)
- `proposals` — id, job_id, version, content, model, rag_context, ace_notes, status
- `approvals` — id, proposal_id, telegram_message_id, decision, decided_at
- `clients` — id, name, contact, source, notes, lifetime_value
- `applications` — id, job_id, proposal_id, submitted_at, response_at, outcome
- `followups` — id, client_id, due_at, channel, status
- `leads` — id, name, channel, status, score
- `outreach_logs` — id, lead_id, channel, message, sent_at, reply
- `analytics_events` — id, type, payload, occurred_at
- `memory_events` — id, kind, embedding (pgvector), content, metadata
- `user_settings` — telegram_chat_id, worker_token_hash, groq_key_ref, daily_submit_limit

Server functions (`src/lib/*.functions.ts`, auth-middleware protected):
- `jobs`: list/filter/score/update-status
- `proposals`: generate (calls Lovable AI Gateway → Groq-class model), regenerate, save
- `approvals`: list pending, manual approve/reject
- `clients`/`outreach`/`analytics`: CRUD + aggregates
- `memory`: pgvector similarity search for RAG context injection into proposals

Public routes (HMAC-verified, no user auth):
- `POST /api/public/worker/jobs` — Python worker pushes scraped jobs
- `POST /api/public/worker/responses` — submission outcomes
- `POST /api/public/telegram/webhook` — Telegram callback for approve/reject inline buttons; on approve, marks proposal and enqueues a `submission_requested` event the worker polls

## Phase 4 — Telegram approval loop

1. Proposal generated → server fn sends Telegram message with Approve/Reject inline keyboard via Telegram connector.
2. User taps button → Telegram hits `/api/public/telegram/webhook` (signature verified) → updates `approvals` + `proposals.status`.
3. Worker polls `/api/public/worker/queue` for `approved` items, submits via Browser Use, posts result back.

## Phase 5 — RAG memory

Use `pgvector` (Lovable Cloud Postgres extension) instead of LanceDB. Embeddings via Lovable AI Gateway. Memory engine page shows stored snippets and lets user pin/unpin context for future proposals.

## Phase 6 — Polish

Sidebar collapse, mobile responsive, animated loaders, empty states, toast feedback, role-based settings page, secrets wiring (`GROQ_API_KEY` optional override, `WORKER_HMAC_SECRET`, `TELEGRAM_*` via connector).

## What I will NOT build here

- Python FastAPI app, APScheduler, Crawl4AI, Browser Use, Ollama, Evolution API client — these live in your external worker. I'll provide the OpenAPI-style contract for the 3 public endpoints + sample Python client snippet in the Settings page docs.

## Technical notes

- TanStack Start on Cloudflare Workers; no Node-only deps.
- Lovable AI Gateway replaces direct Groq/Ollama calls from the browser; server-side only.
- All colors via `oklch` tokens in `src/styles.css` — no hard-coded hex in components.
- Auth via Lovable Cloud email/password; `_authenticated` layout guards app routes.
- Telegram via the Telegram connector (no raw bot token in code).
- HMAC-SHA256 on worker endpoints; secret stored in Lovable Cloud secrets.

## Deliverables after approval

1. 3 design directions → you pick
2. Cloud enabled + schema migrations
3. Auth + sidebar shell + all 10 routes
4. MVP modules functional (Dashboard, Jobs, Proposals, Approvals, Settings)
5. Telegram webhook + worker public API + HMAC
6. Other 5 modules as styled scaffolds with real tables behind them
7. Settings page with worker integration docs

This is a multi-iteration build. Phase 1–3 land in the first pass after approval; later phases follow.
