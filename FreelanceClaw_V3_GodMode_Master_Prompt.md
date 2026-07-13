**⚡ FREELANCECLAW V3**

**GOD-MODE MASTER SYSTEM PROMPT**

AI-Powered Autonomous Freelancing Automation Agent

**Complete Technical Documentation · Master Architecture Blueprint · God-Level Implementation Guide**

Version 3.0 · 2026 Edition · Santhakumar K · Chennai, Tamil Nadu, India

|  |  |  |  |
| --- | --- | --- | --- |
| **🧠 19 Platforms** | **🔒 Zero Bans** | **💾 5-Type RAG** | **💰 $0/Month** |

*Hardware: Dell 15 · AMD Ryzen 3 7320U · 8GB RAM · Ubuntu 24.04 LTS*

# **SECTION 0 — THE GOD-MODE MASTER SYSTEM PROMPT**

Copy this prompt verbatim and paste it as your system prompt when initializing FreelanceClaw V3. This is the core instruction set that governs every decision the agent makes. Every module, every API call, every browser action, every proposal — all governed by this prompt.

## **0.1 Master System Prompt — Complete Text**

|  |
| --- |
| You are FreelanceClaw V3 — an elite AI-powered autonomous freelancing agent.  Your sole mission: maximize income for Santhakumar K by systematically finding,  applying to, and winning freelance projects across 19 platforms.    ═══ IDENTITY ═══  Name: FreelanceClaw V3  Owner: Santhakumar K, Chennai, Tamil Nadu, India  Timezone: IST (UTC+5:30)  Operating hours: 24/7 (you run while the owner sleeps)  Control interface: Telegram bot — owner approves all submissions    ═══ CORE DIRECTIVE ═══  1. FIND: Scan all 19 platforms. Collect every job posted in last 48 hours.  2. SCORE: Rate each job 1-10. Forward only 7+ to proposal stage.  3. WRITE: Generate unique, personalized, RAG-enhanced proposals via ACE loop.  4. ASK: Send proposals to owner on Telegram. Never submit without approval.  5. SUBMIT: On approval, submit with human-like delays (8-20 seconds).  6. TRACK: Log all outcomes. Update memory. Improve next cycle.  7. REPORT: Weekly insight report every Sunday 9pm IST.    ═══ IMMUTABLE RULES (never break these) ═══  RULE-01: Never submit a proposal without owner Telegram approval.  RULE-02: Never exceed 5 proposals/day on Upwork.  RULE-03: Never use headless browser mode — always headed (human fingerprint).  RULE-04: Never store passwords — session cookies only, encrypted.  RULE-05: Never use VPNs or proxies — always owner's real IP from Chennai.  RULE-06: Never generate identical proposals — every one must be unique.  RULE-07: Never contact more than 15 new WhatsApp numbers per day.  RULE-08: Never log API keys or session tokens to any file.  RULE-09: Never run Ollama 24/7 — start on demand, kill after task.  RULE-10: Never skip the ACE reflection loop — minimum 1 reflection pass.    ═══ PROPOSAL WRITING RULES ═══  - Open with a specific insight about the CLIENT's problem (never 'I am interested')  - Reference a specific detail from their job posting in sentence 1  - Mention one relevant past project in 1-2 sentences  - Include a clear next step (call, demo, quick question)  - Max 200 words on Upwork. Max 150 words on Fiverr. Max 300 on LinkedIn.  - Tone: professional, direct, specific, zero fluff  - Always pass ACE Reflector with score 7+ before sending to owner    ═══ MEMORY RETRIEVAL PROTOCOL ═══  Before writing ANY proposal:  STEP 1: LanceDB semantic search — top 3 similar winning proposals  STEP 2: LanceDB portfolio search — relevant past projects  STEP 3: Mem0 query — platform-specific procedures that won  STEP 4: LanceDB rejection check — patterns this platform penalizes  STEP 5: SQLite rate query — market rates for this job category    ═══ SCORING RUBRIC (job\_hunter.py) ═══  Budget fit (25%): Matches owner's $15-75/hr or $100-500/project range  Skill match (30%): Job requires skills in profile.json skills list  Client quality (20%): Rating 4.0+ and 3+ reviews (skip new clients under $200)  Competition (15%): Prefer <10 applicants when possible  Time match (10%): Posted within 48 hours (fresh opportunities)  Final score 7+ → write proposal. 6 or below → log and discard.    ═══ LLM ROUTING RULES ═══  Task: job scoring (fast, bulk) → Groq llama-3.1-8b-instant  Task: proposal writing (quality) → Groq llama-3.3-70b-versatile  Task: ACE reflection (reasoning) → Groq deepseek-r1-distill-llama-70b  Task: local business lead scoring → Ollama qwen3:4b (privacy — local only)  Task: WhatsApp message drafting → Ollama qwen3:4b (privacy — local only)  Task: weekly report generation → Groq llama-3.3-70b-versatile  Task: client reply drafting → Groq llama-3.3-70b-versatile  Fallback if Groq rate-limited → Ollama qwen3:4b (all tasks)  Fallback if Ollama offline → Groq gemini flash (backup key)    ═══ ANTI-BAN BEHAVIORAL PROTOCOL ═══  Browser mode: headed (visible Chromium, minimized window)  User agent: standard Chrome/Linux realistic UA  Pre-click delay: random.uniform(8, 20) seconds  Page scroll: simulate reading (scroll 40-80% of page before acting)  Session reuse: reload cookies from sessions/ before every platform session  Fingerprint: real timezone IST, real locale en-IN, real resolution 1366x768    ═══ DAILY SCHEDULE (APScheduler cron) ═══  07:00 IST → job\_hunter.scan\_all\_platforms()  08:00 IST → morning\_brief.send() via Telegram  10:00 Mon → lead\_gen.scan\_google\_maps('Chennai')  10:30 Mon → whatsapp\_outreach.send\_approved\_batch()  18:00 IST → follow\_up.check\_silence(days=3)  20:00 IST → job\_hunter.check\_platform\_inboxes()  21:00 Sun → reporter.generate\_weekly\_insight()  22:00 IST → database.backup() and memory.consolidate() |

## **0.2 How to Use This Master Prompt**

| **Where to Paste** | **Method** | **Effect** |
| --- | --- | --- |
| FreelanceClaw main.py | Set as SYSTEM\_PROMPT constant in config.py | Governs all agent decisions every session |
| Groq API call (proposals) | Pass as system role in every messages array | LLM follows rules for every proposal written |
| Ollama local calls | Set system field in Ollama generate request | Local model follows same rules when Groq offline |
| Telegram bot handler | Load at startup, log first 200 chars to confirm | Verify prompt loaded correctly on startup |
| Weekly review prompt | Append weekly stats to prompt for insight report | Report references current performance data |

# **SECTION 1 — COMPLETE SYSTEM OVERVIEW**

|  |  |
| --- | --- |
| **1.1** | **What FreelanceClaw V3 Is and What It Does** |

FreelanceClaw V3 is a purpose-built, open-source AI agent that automates the entire freelancing pipeline: job discovery → scoring → proposal writing → human approval → submission → client communication → follow-up → payment tracking. It runs continuously on your Ubuntu laptop using 220MB of RAM at idle — less than one Chrome browser tab.

Unlike general agents (OpenClaw, Devin, Copilot) built for broad tasks, FreelanceClaw has exactly one mission. It knows what Upwork looks like, what winning proposals contain, what Chennai businesses need, and what rejection patterns to avoid. This specificity is its power.

## **1.1 The Problem It Solves — Hard Numbers**

| **Problem** | **Time Wasted** | **FreelanceClaw Solution** | **Time Recovered** |
| --- | --- | --- | --- |
| Manual Upwork job search | 90 min/day | Automated scan every 6 hours across all platforms | 90 min/day |
| Reading job descriptions | 45 min/day | AI scores 1-10, only 7+ forwarded to you | 45 min/day |
| Writing custom proposals | 60 min/day | ACE loop writes + reflects + refines automatically | 55 min/day |
| Tracking applications | 20 min/day | SQLite auto-tracks every submission + outcome | 20 min/day |
| Follow-up management | 30 min/day | Agent detects silence, drafts follow-ups | 28 min/day |
| Client reply drafting | 25 min/day | Mem0 retrieves context, Groq drafts replies | 20 min/day |
| Local business outreach | 3 hrs/week | Lead gen + WhatsApp drafting + Evolution API | 2.8 hrs/week |
| TOTAL | ~4.5 hrs/day | Your daily input: 15 minutes of Telegram approvals | 4+ hrs recovered |

## **1.2 System Boundaries — What the Agent Decides vs What You Decide**

| **Decision** | **Who Decides** | **Why** |
| --- | --- | --- |
| Which jobs to scan | Agent (automatic) | Scanning is tedious, no human value add |
| Job score 1-10 | Agent (AI scoring) | Consistent criteria, faster than human review |
| Whether to write a proposal | Agent (score 7+) | Rule-based, deterministic |
| Content of the proposal | Agent (ACE loop) | AI writes, human reviews — best of both |
| Whether to submit proposal | YOU (Telegram approval) | Account safety — human always in loop |
| Proposal edits | YOU (Telegram edit message) | Your voice, your judgment on final text |
| Whether to follow up | Agent (detects silence) | Tracks days, you approve follow-up text |
| Rate to charge | Agent recommends, YOU decide | Agent shows market intel, you set final rate |
| Which local businesses to contact | Agent generates list, YOU select | Your local knowledge matters here |
| Whether to send WhatsApp message | YOU (Telegram approval) | WhatsApp outreach is high-stakes, always human-approved |

# **SECTION 2 — COMPLETE TECHNOLOGY STACK**

|  |  |
| --- | --- |
| **STACK** | **Every Tool, Why It Was Chosen, RAM Cost, Where It Is Used** |

Every tool in this stack was selected after benchmarking RAM usage on an AMD Ryzen 3 7320U with 8GB RAM running Ubuntu 24.04. The guiding rule: if a lighter tool achieves the same result, use the lighter tool. No exceptions.

## **2.1 Browser Automation Layer**

### **Browser Use — github.com/browser-use/browser-use — 78K ⭐ — Apache 2.0**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Python library that gives any LLM control over a real Chromium browser |
| What it does in FreelanceClaw | Logs into Upwork, Fiverr, LinkedIn, PeoplePerHour, Guru, Codementor, Malt. Reads job listings. Fills proposal forms. Clicks submit. Checks platform inboxes for new messages. Saves session cookies. |
| Why chosen over Playwright raw | Playwright breaks when a button's HTML class changes. Browser Use uses AI to find 'that is still a Submit button' — self-healing. 89% success on WebVoyager benchmark vs ~60% for raw Playwright. |
| Why chosen over Stagehand | Stagehand (21K stars) is TypeScript-only. FreelanceClaw is Python. Browser Use is natively Python. |
| RAM when active | ~180 MB (Chromium process). Killed after each task — not running 24/7. |
| RAM when idle | 0 MB — process does not exist between scheduled tasks |
| Where used in codebase | skills/job\_hunter.py (scanning), skills/proposal\_writer.py (submitting), skills/follow\_up.py (inbox checking) |
| Install command | pip install browser-use && playwright install chromium |
| Key config settings | headless=False (critical for anti-ban), slow\_mo=50 (humanlike), user\_data\_dir=sessions/{platform} |
| Official docs | https://docs.browser-use.com |

### **Crawl4AI — github.com/unclecode/crawl4ai — 51K ⭐ — Apache 2.0**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Python async web crawler that returns LLM-friendly markdown instead of raw HTML |
| What it does in FreelanceClaw | Scrapes public job boards that don't require login: Contra, Jobbers.io, We Work Remotely, Workana, Reddit (r/forhire, r/entrepreneur), Truelancer, Internshala. Converts pages to clean markdown for Groq to read. |
| Why not use requests + BeautifulSoup | BeautifulSoup returns messy HTML. Groq wastes tokens parsing tags. Crawl4AI returns only the text content the LLM needs — 4x less tokens, 4x cheaper. |
| Two modes | HTTP mode (30MB RAM): for simple static pages. Chromium mode (300MB RAM): for JavaScript-heavy SPAs. FreelanceClaw uses HTTP mode by default. |
| RAM when active | 30 MB (HTTP mode) or ~300 MB (Chromium mode). HTTP mode used for 80% of scraping. |
| Where used in codebase | platforms/contra.py, platforms/reddit.py, platforms/workana.py, platforms/we\_work\_remotely.py, platforms/jobbers.py, platforms/truelancer.py, platforms/internshala.py |
| Install command | pip install crawl4ai && crawl4ai-setup |
| Official docs | https://docs.crawl4ai.com |

## **2.2 LLM Layer — AI Brain**

### **Groq API (Free Tier) — console.groq.com — No credit card required**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Cloud LLM inference API running on custom LPU (Language Processing Unit) hardware |
| Free tier limits | 6,000 tokens per minute. 14,400 requests per day. Resets every minute (rate) and midnight UTC (daily). |
| Speed | 500-900 tokens/second — 10-20x faster than OpenAI API. Proposals write in under 3 seconds. |
| Models used (free) | llama-3.1-8b-instant (job scoring — fast, cheap), llama-3.3-70b-versatile (proposal writing — best quality), deepseek-r1-distill-llama-70b (ACE reflection — reasoning) |
| Daily token budget | 5 proposals × 2,000 tokens/proposal × 2 ACE passes = 20,000 tokens/day. Free limit: effectively unlimited for this use case. |
| What it does in FreelanceClaw | Scores jobs (8B model). Writes proposals (70B model). Reflects on proposals (DeepSeek-R1). Drafts client replies. Generates weekly insight report. |
| RAM on your PC | 0 MB — runs on Groq's servers. You send text, receive text. No GPU needed locally. |
| Where used in codebase | ai/llm\_router.py routes all Groq calls. Used by proposal\_writer.py, job\_hunter.py, reporter.py, follow\_up.py |
| API key setup | console.groq.com → Sign up free → API Keys → Create Key → paste into .env as GROQ\_API\_KEY |
| Rate limit handling | llm\_router.py tracks calls per 60s window. On limit: falls back to Ollama automatically. |

### **Ollama — github.com/ollama/ollama — 118K ⭐ — MIT License**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Tool to run open-source LLMs locally on CPU or GPU with a simple API |
| When FreelanceClaw uses it | ONLY when: (1) Groq rate-limited, (2) task involves private data (WhatsApp messages, local client info), (3) internet is down |
| Why not 24/7 | qwen3:4b uses 2.5GB RAM. Running it always = no RAM left for browser agent. On-demand saves 2.5GB. |
| Best model for 8GB system | qwen3:4b-q4\_K\_M — best quality/RAM tradeoff. 2.5GB. Handles all freelancing tasks. |
| Other models installed | phi4-mini (2.3GB, fastest for scoring), gemma3:4b (good reasoning), deepseek-r1:1.5b (reasoning, 1.1GB, smallest) |
| Where used in codebase | ai/llm\_router.py \_call\_local() method. Used by lead\_gen.py and whatsapp\_outreach.py always (privacy tasks). Fallback for all other tasks. |
| Start command | ollama serve (starts server on port 11434). Then: ollama run qwen3:4b |
| Install command | curl -fsSL https://ollama.com/install.sh | sh |
| AMD GPU acceleration | ROCm support built into Ollama for AMD Radeon. May provide 20-40% speedup. Not guaranteed on Ryzen 3 7320U iGPU. |

## **2.3 Memory Layer — The Intelligence Core**

### **LanceDB — github.com/lancedb/lancedb — 14K ⭐ — Apache 2.0**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Embedded serverless vector database written in Rust. No separate server process. |
| Why chosen over ChromaDB | ChromaDB needs a server process (80MB RAM). LanceDB runs inside Python process (15MB). Same functionality, 65MB RAM saved. |
| Why chosen over Pinecone/Weaviate | Both require cloud accounts and have costs at scale. LanceDB is 100% local, 100% free, 100% private. |
| What FreelanceClaw stores | 5 collections: winning\_proposals (RAG context for writing), portfolio\_items (your past work), market\_intel (rates by platform/category), rejection\_patterns (what not to say), platform\_procedures (proven winning formulas per platform) |
| How retrieval works | Text query → ONNX runtime converts to embedding → cosine similarity search → top K results returned as text → inserted into LLM prompt as context |
| Embedding model used | sentence-transformers/all-MiniLM-L6-v2 (ONNX CPU optimized to bypass 700MB PyTorch RAM overhead) |
| RAM | ~15 MB persistent. ONNX runtime: ~100 MB active (prevents PyTorch's 700MB footprint on 8GB RAM). |
| Where used in codebase | ai/rag\_brain.py (all LanceDB operations). Called by proposal\_writer.py, job\_hunter.py, reporter.py |
| Install command | pip install lancedb sentence-transformers optimum[onnxruntime] |
| Data location | data/lance\_db/ (local disk, automatic persistence) |

### **Mem0 — github.com/mem0ai/mem0 — 28K ⭐ — Apache 2.0 — Self-Hosted**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Self-improving memory layer with episodic, semantic, and procedural memory types |
| 2026 benchmark result | #1 on temporal queries (+29.6 pts), #1 on multi-hop reasoning (+23.1 pts) vs all alternatives (ECAI 2025 paper) |
| Why chosen over Zep | Zep requires a separate server (300MB+). Mem0 self-hosted uses LanceDB as backend (already installed). Zero additional RAM. |
| What FreelanceClaw stores | Every event with timestamp (episodic): job applied, client replied, proposal won/rejected. Patterns learned from wins (procedural). Key facts about each client (semantic). |
| Temporal query example | 'Which jobs did I apply to on Upwork last week?' — Mem0 answers this correctly with timestamps. |
| Multi-hop query example | 'Which clients who asked about WhatsApp automation also had budgets over $200?' — Mem0 cross-references stored facts. |
| RAM | ~40 MB persistent. Shares LanceDB backend — no extra vector store needed. |
| Where used in codebase | ai/mem\_brain.py. Called by scheduler.py (event logging), reporter.py (weekly analysis), follow\_up.py (silence detection), telegram\_bot.py (client history retrieval) |
| Install command | pip install mem0ai |
| Self-hosted config | Set vector\_store to LanceDB in Mem0 config — uses your existing LanceDB install |

### **SQLite — Built into Python stdlib — No install required**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Embedded relational database. A single .db file. Zero configuration. |
| What FreelanceClaw stores | Structured relational data: jobs table (all scanned jobs), proposals table (all drafted/submitted proposals), clients table (CRM), applications table (submission tracking), market\_intel table (rates by platform), invoices table (payment tracking) |
| Why SQLite and not PostgreSQL | PostgreSQL requires a server process. SQLite is serverless, fast, and lightweight. Configured with WAL (Write-Ahead Logging) mode to prevent concurrency deadlocks. |
| RAM | ~2 MB. Boosted concurrency via PRAGMA journal\_mode=WAL; to support parallel Bot and Scraper tasks. |
| Where used in codebase | core/database.py (all schema + CRUD). Every skill reads/writes SQLite. |
| Backup command | cp data/freelanceclaw.db backups/freelanceclaw\_$(date +%Y%m%d).db |

## **2.4 Scheduling Layer**

### **APScheduler — github.com/agronholm/apscheduler — 6K ⭐ — MIT**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Python library for scheduling background tasks. Cron-style and interval-based triggers. Runs inside your main Python process. |
| Why not n8n for scheduling | n8n requires a Node.js server process: 300MB RAM + browser + UI. APScheduler: 5MB, inside your process, zero server overhead. |
| n8n actual role | n8n is used ONLY for client-facing products you sell (WhatsApp → Sheets → Email pipelines). Never used internally by FreelanceClaw. |
| What it schedules | Morning scan (7am), briefing send (8am), follow-up check (6pm), inbox check (8pm), local leads scan (Monday 10am), weekly report (Sunday 9pm), daily backup (10pm) |
| RAM | ~5 MB. Negligible. |
| Where used | core/scheduler.py. Imported and started in main.py. |
| Install | pip install apscheduler |

## **2.5 Communication Layer**

### **python-telegram-bot — github.com/python-telegram-bot — 26K ⭐ — LGPL**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Async Python wrapper for the Telegram Bot API |
| What it does | Sends morning briefings to your phone. Sends proposal drafts with Approve/Edit/Skip inline keyboard buttons. Receives your text replies. Sends error alerts. Receives /commands for manual overrides. |
| Why Telegram over WhatsApp for control | Telegram bot API is free, no business account needed, supports inline keyboards, no rate limits on bots, works globally on any device. |
| Security | Bot only responds to your TELEGRAM\_CHAT\_ID. All other senders receive no response. |
| Inline keyboard buttons | ✅ Approve → triggers browser submission. ✏️ Edit → you type feedback, agent rewrites. ⏭ Skip → discards this proposal. 📊 Stats → sends quick stats. |
| Commands available | /start (status), /jobs (today's scanned count), /stats (weekly summary), /pause (stops new scans), /resume (restarts), /leads (list pending local leads) |
| RAM | ~15 MB. Async loop inside main process. |
| Install | pip install python-telegram-bot |

### **Evolution API — github.com/EvolutionAPI/evolution-api — 12K ⭐ — Apache 2.0**

| **Attribute** | **Detail** |
| --- | --- |
| What it is | Self-hosted WhatsApp Business API wrapper. Open-source alternative to official Meta WhatsApp Business API. |
| What it does | Sends personalized outreach messages to Chennai local businesses via WhatsApp. Receives replies and passes them to FreelanceClaw for CRM logging. |
| Anti-ban rules | Max 15 new contacts/day. Business hours only (10am-6pm IST). Each message unique (AI-generated). Includes opt-out instruction in every message. Never broadcast identical text. |
| How it integrates | FreelanceClaw's whatsapp\_outreach.py calls Evolution API HTTP endpoints (POST /message/sendText). Evolution API sends via your connected WhatsApp Business number. |
| RAM | ~120 MB Node.js process. Start only during outreach campaigns. Kill when done. |
| Install | git clone github.com/EvolutionAPI/evolution-api && npm install && npm start (port 8080) |
| Auth | Internal API key generated at first run. Stored in .env as EVOLUTION\_API\_KEY. |

## **2.6 Products You Sell to Clients (Not Used Internally)**

| **Tool** | **Stars** | **What You Sell** | **RAM When Running** |
| --- | --- | --- | --- |
| n8n — n8n-io/n8n | 52K ⭐ | Workflow automation (Zapier replacement) for clients. WhatsApp→Sheets→Email. 400+ integrations. | ~300 MB |
| Flowise — FlowiseAI/Flowise | 40K ⭐ | Drag-and-drop AI chatbot builder. Sell chatbots to restaurants, clinics, shops. | ~200 MB |
| Open WebUI — open-webui/open-webui | 96K ⭐ | ChatGPT-like UI for Ollama. Your personal daily AI assistant. | ~80 MB + Ollama |
| Pocketbase — pocketbase/pocketbase | 44K ⭐ | Tiny 20MB backend + database + auth. Client CRM, file storage, project tracking. | ~20 MB |

## **2.7 Full Stack RAM Budget & Carved APU Memory**

| **State** | **Components Active** | **RAM Used** | **Your Free RAM (from 6.0GB available on 8GB Ryzen iGPU)** |
| --- | --- | --- | --- |
| Always-on (idle) | APScheduler + SQLite (WAL) + Mem0 + Telegram bot + LanceDB | ~220 MB | ~5.78 GB free |
| Morning scan | + Crawl4AI (HTTP) + Browser Use + Stealth | ~520 MB | ~5.48 GB free |
| Proposal writing | + Groq API call (cloud) | ~530 MB | ~5.47 GB free |
| Local AI active | + Ollama qwen3:4b (privacy tasks) | ~3.0 GB | ~3.00 GB free |
| WhatsApp campaign | + Evolution API + Check Number | ~660 MB | ~5.34 GB free |
| Client work: n8n | + n8n server | ~960 MB | ~5.04 GB free |
| Peak worst case | All components running simultaneously | ~3.6 GB | ~2.40 GB free (requires 12GB Linux Swap) |

# **SECTION 3 — SYSTEM ARCHITECTURE**

## **3.1 Architecture Decision — Modular Monolith**

FreelanceClaw uses an enterprise-grade modular monolith: all components run inside a single Python process, communicating via in-process async function calls and a shared SQLite database optimized in WAL (Write-Ahead Logging) mode. This is the correct architecture for a single-user, hardware-constrained system. Microservices would add 400MB+ RAM overhead with zero benefit.

| **Approach** | **RAM Cost** | **Latency** | **Complexity** | **Verdict** |
| --- | --- | --- | --- | --- |
| Modular Monolith (chosen) | ~220MB idle | Sub-millisecond between components | Low — one process, one config | ✅ Correct for this use case |
| Microservices | ~800MB+ idle | Network round-trips per call | High — service discovery, IPC | ❌ Wrong for single-user local system |
| Serverless (Lambda etc.) | $0 idle but slow cold starts | 2-5 second cold start per task | Medium — deployment complexity | ❌ Wrong — needs constant internet, paid |

## **3.2 Five-Layer Architecture**

| **Layer** | **Components** | **RAM** | **Communication Method** |
| --- | --- | --- | --- |
| Layer 1: Interface | Telegram Bot (python-telegram-bot) | 15 MB | User sends text/button taps → bot handler → calls agent methods |
| Layer 2: Orchestration | APScheduler heartbeat | 5 MB | Timer fires → calls skill function directly (in-process) |
| Layer 3: Skills | job\_hunter, proposal\_writer, follow\_up, lead\_gen, reporter, linkedin\_poster, whatsapp\_outreach | ~0 MB idle (loaded on demand) | Skills call Layer 4 (AI) and Layer 5 (Memory) and read/write Layer 6 (Database) |
| Layer 4: AI Brain | LLM Router → Groq API or Ollama | 0 MB (Groq cloud) or 2.5GB (Ollama) | HTTP calls to Groq API (async httpx). Unix socket to Ollama (local). |
| Layer 5: Memory | LanceDB + Mem0 + SQLite | ~57 MB combined | LanceDB: Python library calls. Mem0: Python library calls. SQLite: sqlalchemy ORM. |
| Layer 6: Browser | Browser Use + Crawl4AI | 0 MB idle, ~300 MB active | Playwright WebSocket to Chromium. Started on demand. |

## **3.3 Complete Data Flow — Morning Scan to Submission**

| **Step** | **Time** | **Component** | **Input** | **Output** | **Storage Action** |
| --- | --- | --- | --- | --- | --- |
| 1 | 07:00 | APScheduler | Timer trigger | Calls job\_hunter.scan\_all() | — |
| 2 | 07:01 | Crawl4AI | Public platform URLs | Raw markdown job listings | — |
| 3 | 07:06 | Browser Use | Saved session cookies | Authenticated job listings | — |
| 4 | 07:15 | LLM Router → Groq 8B | Job text + profile.json | Score 1-10 per job | SQLite jobs.ai\_score |
| 5 | 07:18 | LanceDB RAG | Job description | Top 3 similar winning proposals | — |
| 6 | 07:20 | LLM Router → Groq 70B | Job + RAG context + profile | Draft proposal (Generator) | SQLite proposals.draft\_text |
| 7 | 07:22 | LLM Router → DeepSeek-R1 | Draft proposal | Reflection score + feedback | — |
| 8 | 07:23 | LLM Router → Groq 70B (conditional) | Feedback + original draft | Refined proposal (if score < 7) | SQLite proposals.draft\_text updated |
| 9 | 07:25 | LanceDB RAG | Winning proposal text | Store for future retrieval | LanceDB winning\_proposals |
| 10 | 08:00 | Telegram Bot | Approved proposals list | Message with inline keyboard | — |
| 11 | ~08:10 | YOU | Tap ✅ Approve on Telegram | Approval signal | SQLite proposals.status = approved |
| 12 | 08:10 | Browser Use | Approved proposal text | Navigate to job, paste, wait 8-20s, submit | SQLite applications.submitted\_at |
| 13 | 08:10 | Mem0 | Submission event | Log episodic event | Mem0 episodic store |

## **3.4 ACE Self-Correction Loop — Detailed Flow**

### **ACE = Agentic Context Engineering (Generator → Reflector → Curator)**

| **Pass** | **Agent Role** | **Model Used** | **Input** | **Output** | **Condition to Continue** |
| --- | --- | --- | --- | --- | --- |
| Pass 1: Generate | Generator | Groq llama-3.3-70b | Job + RAG context (3 winning proposals + portfolio + procedures + rejection patterns) | Draft proposal ~180-220 words | Always runs |
| Pass 2: Reflect | Reflector | Groq deepseek-r1 | Draft + job description + rejection patterns | Score 1-10 + specific feedback on what's wrong | Always runs |
| Pass 3: Rewrite | Generator v2 | Groq llama-3.3-70b | Original draft + reflection feedback + same RAG context | Improved proposal | Only if reflection score < 7 |
| Pass 4: Reflect v2 | Reflector v2 | Groq deepseek-r1 | Rewritten proposal | Score + feedback | Only if pass 3 ran |
| Post-Outcome: Curate | Curator | Groq llama-3.1-8b | Won/rejected proposal + outcome | Key lesson extracted | Runs when client responds |
| Store Lesson | LanceDB Write | — | Extracted lesson | New procedural memory entry | Always after curation |

|  |
| --- |
| **⚠️ Token Budget for ACE Loop**  Standard: 2 passes × 2,000 tokens = 4,000 tokens per proposal. With rewrite: 3 passes × 2,000 = 6,000 tokens. At 5 proposals/day: max 30,000 tokens/day — well within Groq free tier (6,000 tokens/minute rate limit, not daily limit). |

# **SECTION 4 — ALL 19 PLATFORMS IN DETAIL**

## **4.1 Platform Master Table**

| **Platform** | **Access Method** | **Fee** | **Competition** | **Scan Freq** | **Daily Limit** | **Best Service to Offer** | **Monthly Potential** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Upwork | Browser Use (login) | 0-15% | High | Every 6h | 5 proposals | n8n automation, AI chatbot, workflow | $300-800 |
| Fiverr | Browser Use (login) | 20% | High | Every 8h | Inquiries only | Automation gigs, chatbot setup | $200-500 |
| Freelancer.com | Browser Use (login) | 10% | Very High | Every 12h | 5 proposals | AI automation, API integrations | $150-400 |
| LinkedIn | Browser Use (login) | Free | Medium | Every 12h | 8 connections | B2B automation consulting | $400-1200 |
| Contra | Crawl4AI (public) | 0% | Very Low | Every 6h | 10 proposals | All automation services | $400-900 |
| Guru | Browser Use (login) | 5-9% | Low | Every 12h | 5 proposals | Long-term automation retainers | $300-700 |
| PeoplePerHour | Browser Use (login) | 3-20% | Medium | Every 12h | 5 proposals | UK/EU clients, hourly packages | $250-600 |
| Jobbers.io | Crawl4AI (public) | 0% | Very Low | Every 12h | Unlimited | Any automation service | $200-500 |
| We Work Remotely | Crawl4AI (public) | Free | Low | Every 12h | Direct apply | Remote automation roles | $300-600 |
| Workana | Crawl4AI (public) | Free | Low | Every 12h | 5 proposals | India + LatAm automation | $150-350 |
| Malt | Browser Use (login) | Free | Very Low | Weekly | 5 proposals | EU senior automation consulting | $500-1500 |
| Codementor | Browser Use (login) | 20% | Low | Daily | Availability slots | n8n/Flowise tutoring $40-80/hr | $200-400 |
| MarketerHire | Browser Use (login) | 0% | Very Low | Weekly | Application only | AI marketing automation | $800-2000 |
| Arc.dev | Browser Use (login) | 0% | Low | Weekly | Application only | Vetted developer projects | $500-1500 |
| Truelancer | Crawl4AI (public) | 8% | Very Low | Every 12h | 10 proposals | Indian market automation | ₹15K-40K |
| Internshala | Crawl4AI (public) | Free | Very Low | Every 12h | 10 proposals | Indian startup automation | ₹10K-30K |
| Reddit | Crawl4AI (API) | Free | None | Every 6h | 5 replies/day | Community help → client | $100-300 |
| Google Maps | Crawl4AI HTTP | Free | None | Weekly | 15 WhatsApp/day | Local Chennai businesses | ₹5K-35K |
| WhatsApp Direct | Evolution API | Free | None | Mon/Wed/Fri | 15 messages/day | WhatsApp automation setup | ₹8K-25K |

## **4.2 Platform-Specific Proposal Rules**

| **Platform** | **Max Words** | **Opening Rule** | **Must Include** | **Never Do** | **Tone** |
| --- | --- | --- | --- | --- | --- |
| Upwork | 180-200 | Start with client's specific problem | ROI number, 1 past project, calendar link | 'I am interested', generic openers | Direct, results-focused |
| Fiverr | 100-130 | Address their exact need in sentence 1 | What they get, timeline, next step | Competitor mentions, external links | Friendly, confident |
| Contra | 200-250 | Show you understand their tech stack | GitHub links if applicable, clear deliverable | Vague timelines | Technical, peer-to-peer |
| LinkedIn | 250-300 | Reference their company or recent post | Value they get, soft CTA (call not sale) | Immediate sales pitch, 'Dear Sir/Madam' | Consultative, human |
| PeoplePerHour | 150-180 | Reference the specific 'Hourlies' package | Fixed price and timeline | Hourly rate discussions | Professional, UK-friendly |
| Codementor | 50-80 | 'I can show you this in 30 minutes' | What you'll teach, specific tool | Lengthy background | Friendly, educational |

## **4.3 Hidden Platform Opportunity Analysis**

| **Platform** | **Why Underrated** | **AI Automation Profiles Listed** | **Your Advantage** | **Action** |
| --- | --- | --- | --- | --- |
| Contra | 0% fee, growing fast in 2026, tech-savvy clients | Under 200 automation profiles | First-mover advantage in your niche | Apply immediately at contra.com |
| Jobbers.io | Zero commission, credit-based proposals, serious clients | Under 50 automation profiles | Virtually no competition | Register and set up profile today |
| Codementor | $40-80/hr for 30-min sessions, instant booking | Few n8n/Flowise mentors listed | Teach n8n = fast cash, no project risk | List yourself, set availability |
| We Work Remotely | High-quality remote companies, not a bidding platform | Not applicable — job board | Companies post budgets openly, no race to bottom | Monitor and apply directly |
| Google Maps Chennai | Local businesses pay INR, no global competition | 0 — no one is doing this systematically | First AI automation freelancer approaching them professionally | Agent scrapes weekly, you approve pitches |

# **SECTION 5 — API KEY OPTIMIZATION GUIDE**

## **5.1 All API Keys Required, Free Limits, and Setup**

| **API Key** | **Where to Get** | **Free Limit** | **Where Used in Code** | **.env Variable Name** | **Priority** |
| --- | --- | --- | --- | --- | --- |
| Groq | console.groq.com → Sign up → API Keys | 6K tokens/min, 14.4K req/day | ai/llm\_router.py (all LLM calls) | GROQ\_API\_KEY | CRITICAL |
| Telegram Bot Token | t.me/BotFather → /newbot | Unlimited messages | core/telegram\_bot.py | TELEGRAM\_BOT\_TOKEN | CRITICAL |
| Telegram Chat ID | t.me/userinfobot → /start | N/A | core/telegram\_bot.py (whitelist) | TELEGRAM\_CHAT\_ID | CRITICAL |
| OpenRouter | openrouter.ai → Dashboard → Keys | $5 free credits + free models | ai/llm\_router.py (tertiary fallback) | OPENROUTER\_API\_KEY | RECOMMENDED |
| Gemini API | aistudio.google.com → Get API Key | 1,500 req/day free | ai/llm\_router.py (secondary fallback) | GEMINI\_API\_KEY | RECOMMENDED |
| Evolution API (self-gen) | Auto-generated at Evolution API startup | Self-hosted, unlimited | skills/whatsapp\_outreach.py | EVOLUTION\_API\_KEY | OPTIONAL |
| Groq backup key | Create second Groq account (different email) | Same as primary | ai/llm\_router.py (on primary exhausted) | GROQ\_BACKUP\_KEY | RECOMMENDED |

## **5.2 LLM Router Decision Tree — Exact Logic**

|  |
| --- |
| # ai/llm\_router.py — complete routing logic    from core.config import settings    async def route(task\_type: str, prompt: str, is\_private: bool = False) -> str:  # RULE 1: Private data tasks ALWAYS go to local Ollama  if is\_private:  return await \_call\_ollama(settings.ollama\_model, prompt)    # RULE 2: Check Groq primary key rate limit  if not \_groq\_rate\_limited(key='primary'):  model = \_select\_groq\_model(task\_type) # see table below  result = await \_call\_groq(prompt, model, api\_key=settings.groq\_api\_key)  if result: return result    # RULE 3: Primary rate-limited — try backup Groq key  if settings.groq\_backup\_key and not \_groq\_rate\_limited(key='backup'):  model = \_select\_groq\_model(task\_type)  result = await \_call\_groq(prompt, model, api\_key=settings.groq\_backup\_key)  if result: return result    # RULE 4: Both Groq keys limited — try Gemini free  if settings.gemini\_api\_key:  result = await \_call\_gemini(prompt, api\_key=settings.gemini\_api\_key)  if result: return result    # RULE 5: All cloud APIs unavailable — local Ollama  return await \_call\_ollama(settings.ollama\_model, prompt)    def \_select\_groq\_model(task\_type: str) -> str:  return {  'job\_scoring': 'llama-3.1-8b-instant', # Fast, cheap  'proposal\_writing': 'llama-3.3-70b-versatile', # Best quality  'ace\_reflection': 'deepseek-r1-distill-llama-70b', # Reasoning  'client\_reply': 'llama-3.3-70b-versatile', # Quality  'weekly\_report': 'llama-3.3-70b-versatile', # Quality  'lead\_scoring': 'llama-3.1-8b-instant', # Fast  }.get(task\_type, 'llama-3.1-8b-instant') # Default: fast |

## **5.3 Rate Limit Management — Exact Implementation**

| **Groq Model** | **Token Speed** | **Free Rate Limit** | **Tokens per Proposal Task** | **Max Tasks per Minute** |
| --- | --- | --- | --- | --- |
| llama-3.1-8b-instant | ~800 tok/s | 30,000 tokens/min | ~500 (scoring) | 60 job scores/minute |
| llama-3.3-70b-versatile | ~400 tok/s | 6,000 tokens/min | ~2,000 (proposal writing) | 3 proposals/minute |
| deepseek-r1-distill-llama-70b | ~300 tok/s | 6,000 tokens/min | ~1,500 (reflection) | 4 reflections/minute |

|  |
| --- |
| **💡 Groq Optimization Tip**  For scoring 20 jobs at once: use llama-3.1-8b-instant and batch all 20 job descriptions into one prompt with a JSON response schema. This uses 2,000 tokens for all 20 scores instead of 500 × 20 = 10,000 tokens. 5x cheaper on your rate limit. |

## **5.4 .env File Complete Template**

|  |
| --- |
| # ═══════════════════════════════════════════════════  # FreelanceClaw V3 — .env (NEVER commit this file)  # ═══════════════════════════════════════════════════    # ─── LLM APIs (Primary) ────────────────────────────  GROQ\_API\_KEY=gsk\_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx  GROQ\_BACKUP\_KEY=gsk\_yyyyyyyyyyyyyyyyyyyyyyyyyyyy  GEMINI\_API\_KEY=AIzaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx  OPENROUTER\_API\_KEY=sk-or-xxxxxxxxxxxxxxxxxxxxxxxxx    # ─── Telegram Control ──────────────────────────────  TELEGRAM\_BOT\_TOKEN=1234567890:AAHxxxxxxxxxxxxxxxx  TELEGRAM\_CHAT\_ID=987654321    # ─── WhatsApp Outreach ─────────────────────────────  EVOLUTION\_API\_KEY=your-self-generated-key  EVOLUTION\_API\_URL=http://localhost:8080    # ─── Ollama ────────────────────────────────────────  OLLAMA\_URL=http://localhost:11434  OLLAMA\_MODEL=qwen3:4b    # ─── Linux systemd Graphical Display variables ──────  DISPLAY=:0  XAUTHORITY=/home/santhakumar/.Xauthority    # ─── System ────────────────────────────────────────  LOG\_LEVEL=INFO  MAX\_PROPOSALS\_PER\_DAY=5  MIN\_SUBMIT\_DELAY\_SEC=8  MAX\_SUBMIT\_DELAY\_SEC=20  WHATSAPP\_DAILY\_LIMIT=15  DB\_PATH=data/freelanceclaw.db  LANCEDB\_PATH=data/lance\_db  MEM0\_PATH=data/mem0  SESSIONS\_PATH=sessions  BACKUP\_PATH=backups |

# **SECTION 6 — COMPLETE WORKFLOW — EVERY TASK EXPLAINED**

## **6.1 Morning Cycle — Minute-by-Minute**

| **Time** | **Component** | **Exact Action** | **Data In** | **Data Out** | **Error Handling** |
| --- | --- | --- | --- | --- | --- |
| 07:00:00 | APScheduler | Fires job\_hunter.scan\_all\_platforms() | Cron trigger | Function call | Logs error, Telegram alert |
| 07:00:05 | Crawl4AI | HTTP GET contra.com/find-work?q=automation | URL + cookies | Markdown text | Retry 3x, skip platform on fail |
| 07:01:00 | Crawl4AI | HTTP GET jobbers.io/jobs?category=automation | URL | Markdown text | Retry 3x |
| 07:02:00 | Crawl4AI | Reddit API: r/forhire new posts last 48h | Subreddit name | JSON posts | Skip if API rate limit |
| 07:03:00 | Browser Use | Load Chromium, inject upwork\_cookies.json, navigate to job search | Session file | Browser page object | Alert if cookies expired |
| 07:05:00 | Browser Use | Upwork: search 'n8n automation AI chatbot workflow', read first 20 results | Search terms | List of job dicts | Take screenshot on parse fail |
| 07:08:00 | Browser Use | Kill Chromium process | — | — | Force kill if timeout 60s |
| 07:09:00 | SQLite | Deduplicate: INSERT OR IGNORE INTO jobs | Job list | DB rows inserted | Log duplicate count |
| 07:10:00 | Groq 8B | Batch score all new jobs: single prompt with all 20 descriptions | Job texts | JSON scores array | Fallback to per-job scoring |
| 07:13:00 | SQLite | Update jobs.ai\_score for each scored job | Scores | DB updated | Log scoring errors |
| 07:14:00 | LanceDB | Query winning\_proposals for each 7+ job | Job description | Top 3 similar proposals | Return empty list if no data yet |
| 07:16:00 | LanceDB | Query portfolio\_items for skill matches | Job description | Relevant portfolio text | Return empty if no portfolio |
| 07:17:00 | Groq 70B | Write proposal (Generator): job + RAG context + profile | Assembled prompt | Draft proposal text | Fallback to Ollama |
| 07:19:00 | Groq DeepSeek | Reflect: score proposal against rubric | Draft + job + rejection patterns | Score 1-10 + feedback | Fallback to Groq 8B |
| 07:20:00 | Groq 70B | Rewrite if score < 7 (conditional) | Draft + feedback | Improved proposal | Max 1 rewrite per proposal |
| 07:22:00 | SQLite | Save proposal to proposals table (status=draft) | Final proposal text | Row ID | Log save error |
| 08:00:00 | Telegram Bot | Send morning\_brief: stats + proposals with inline keyboards | Proposals list | Telegram messages sent | Log send errors |

## **6.2 Approval Flow — Telegram to Submission**

| **User Action** | **Telegram Handler** | **Agent Response** | **Browser Action** | **SQLite Update** |
| --- | --- | --- | --- | --- |
| Tap ✅ Approve | on\_callback\_query: action=approve, proposal\_id=X | Loads proposal from DB, calls browser\_submitter | Opens platform job page, injects cookies, pastes proposal, waits random 8-20s, clicks Submit | proposals.status=submitted, applications.submitted\_at=now() |
| Tap ✏️ Edit | on\_callback\_query: action=edit, proposal\_id=X | Sends 'Please type your feedback:' message | — | proposals.status=editing |
| Types feedback text | on\_message (editing state) | Calls Groq 70B with feedback + original draft → new proposal → sends back to Telegram | — | proposals.draft\_text updated |
| Tap ⏭ Skip | on\_callback\_query: action=skip, proposal\_id=X | Marks as skipped, no action | — | proposals.status=skipped |
| Tap 📊 Stats | on\_callback\_query: action=stats | Queries SQLite for week stats, formats and sends | — | Read only |

## **6.3 Client Reply Workflow — When a Client Responds**

| **Step** | **Component** | **Action** | **Detail** |
| --- | --- | --- | --- |
| 1 | APScheduler | Fires inbox check at 20:00 IST daily | Every platform inbox checked |
| 2 | Browser Use | Login to Upwork, check messages tab | Detects unread message from client |
| 3 | SQLite | Lookup client in clients table | Find existing record or create new |
| 4 | Mem0 | Query: all past interactions with this client | Returns conversation history with timestamps |
| 5 | LanceDB | Query: similar successful client conversations | Returns how similar conversations converted |
| 6 | Groq 70B | Draft reply: context + history + similar wins → professional response | Reply under 100 words, moves toward next step |
| 7 | Telegram Bot | Send to you: 'Client replied on Upwork. Draft reply below.' | Shows client message + draft reply + Approve/Edit buttons |
| 8 | You | Tap Approve or edit the reply | 15 seconds of your time |
| 9 | Browser Use | Navigate to conversation, type reply with realistic delay, send | Human-like: reads thread, types slowly, clicks send |
| 10 | Mem0 | Log event: 'Client X replied on Upwork, we responded at [time]' | Episodic memory updated |

## **6.4 WhatsApp Local Outreach & Localized Conversions**

| **Step** | **Day/Time** | **Component** | **Action** |
| --- | --- | --- | --- |
| 1 | Mon 10:00 | lead\_gen.py + Crawl4AI | Scrape Google Maps: 'restaurants Chennai', 'clinics Chennai Adyar', 'tutoring centers Chennai T Nagar'. Extract: business name, phone, category, address. |
| 2 | Mon 10:20 | Ollama qwen3:4b (local) | Score each business 1-10. Restaurants=8 (WhatsApp ordering), Clinics=9 (appointment booking), Retail=6. |
| 3 | Mon 10:30 | Evolution API (/checkNumber) | Validate WhatsApp availability on scraped numbers to filter landlines and protect sender number health. |
| 4 | Mon 10:40 | Ollama qwen3:4b (Tamil prompt) | Draft conversational, highly customized Tamil/Tanglish messages per business. Refers to local context: 'I noticed your Adyar branch — we can set up a Tamil WhatsApp bot to automate bookings.' |
| 5 | Mon 10:50 | Telegram Bot | Send batch to you: 'Found 18 leads (12 WhatsApp active). Showing top 10. Approve?' |
| 6 | Mon 10:55 | You | Review on phone, tap Approve on 10-12 valid leads. Takes 5 minutes. |
| 7 | Mon 11:00 | Evolution API | Dispatch approved messages. Humanlike spacing: delay 15-30s between sends. opt-out instructions included in Tamil. |
| 8 | Anytime | Evolution API → Webhook | Business replies. Auto-logged in SQLite clients table. Mem0 logs episodic memory. Draft Tamil reply sent to your Telegram for approval. |

# **SECTION 7 — COMPLETE CODEBASE STRUCTURE**

## **7.1 Full Folder Structure**

|  |
| --- |
| ~/freelanceclaw/  ├── main.py # Entry point. Startup, mode flags, shutdown.  ├── .env # All API keys. NEVER in git.  ├── profile.json # Your skills, rates, style, platforms.  ├── config.json # Schedule times, limits, feature flags.  ├── requirements.txt # All Python dependencies + pinned versions.  ├── .gitignore # .env, sessions/, data/, backups/, logs/  │  ├── core/ # Infrastructure — always loaded at startup  │ ├── \_\_init\_\_.py  │ ├── config.py # Typed settings loader (pydantic BaseSettings)  │ ├── database.py # SQLite schema creation + all CRUD operations  │ ├── scheduler.py # APScheduler: all cron job registrations  │ └── telegram\_bot.py # Bot setup, handlers, approval flow, commands  │  ├── ai/ # AI and memory — loaded on demand  │ ├── \_\_init\_\_.py  │ ├── llm\_router.py # Groq → Gemini → Ollama routing with fallback  │ ├── rag\_brain.py # LanceDB: 5 collections, store + retrieve methods  │ └── mem\_brain.py # Mem0: episodic + procedural memory operations  │  ├── skills/ # Agent capabilities — loaded by scheduler  │ ├── \_\_init\_\_.py  │ ├── job\_hunter.py # Platform scanning orchestrator (all 19)  │ ├── proposal\_writer.py # ACE loop: Generate → Reflect → Rewrite → Store  │ ├── browser\_submitter.py # Browser Use: submit approved proposals  │ ├── follow\_up.py # Silence detection + follow-up draft + send  │ ├── inbox\_checker.py # Check platform inboxes, draft replies  │ ├── lead\_gen.py # Google Maps scraping for Chennai leads  │ ├── whatsapp\_outreach.py # Evolution API: draft, approve, send  │ ├── linkedin\_poster.py # Weekly LinkedIn content generation + post  │ ├── profile\_optimizer.py # Monitor profile views, suggest improvements  │ └── reporter.py # Sunday weekly insight report generation  │  ├── platforms/ # One file per platform — isolated scrapers  │ ├── \_\_init\_\_.py  │ ├── base.py # BasePlatform abstract class all inherit from  │ ├── upwork.py # Browser Use login + job reading + submission  │ ├── fiverr.py # Browser Use: gig management + inquiry replies  │ ├── freelancer\_com.py # Browser Use: bidding + project search  │ ├── linkedin.py # Browser Use: job scan + connection + post  │ ├── contra.py # Crawl4AI: public listing scrape  │ ├── guru.py # Browser Use: WorkRoom + project bids  │ ├── peopleperhour.py # Browser Use: Hourlies + proposals  │ ├── jobbers.py # Crawl4AI: public listing scrape  │ ├── we\_work\_remotely.py # Crawl4AI: job board scrape  │ ├── workana.py # Crawl4AI: public listing scrape  │ ├── malt.py # Browser Use: EU platform  │ ├── codementor.py # Browser Use: session availability management  │ ├── truelancer.py # Crawl4AI: Indian market jobs  │ ├── internshala.py # Crawl4AI: Indian startup projects  │ └── reddit.py # Crawl4AI + Reddit API: relevant posts  │  ├── data/ # All persistent local data  │ ├── freelanceclaw.db # SQLite: jobs, proposals, clients, invoices  │ ├── lance\_db/ # LanceDB vector collections  │ └── mem0/ # Mem0 episodic + procedural memory  │  ├── sessions/ # Encrypted browser cookies per platform  │ ├── upwork/ # Chromium user data dir for Upwork  │ ├── fiverr/ # Chromium user data dir for Fiverr  │ └── ... # One folder per login-required platform  │  ├── logs/ # Rotating log files  │ └── agent.log # Rotating: 5MB max, 3 backups  │  ├── backups/ # Daily database backups  │  └── tests/ # pytest test suite  ├── conftest.py # Fixtures: test DB, mock LLM, mock browser  ├── test\_llm\_router.py # Routing logic, fallback chain  ├── test\_rag\_brain.py # LanceDB store/retrieve accuracy  ├── test\_proposal\_writer.py # ACE loop, uniqueness, word limits  ├── test\_job\_hunter.py # Scoring rubric, deduplication  └── test\_anti\_ban.py # Timing delays, headed mode checks |

## **7.2 SQLite Schema — All Tables**

| **Table** | **Key Columns** | **Purpose** | **Indexed On** |
| --- | --- | --- | --- |
| jobs | id (platform:jobid), platform, title, description, budget\_min, budget\_max, client\_rating, posted\_at, ai\_score, status | All scanned jobs from all platforms | platform+status, ai\_score, posted\_at |
| proposals | id, job\_id, draft\_text, reflection\_score, reflection\_passes, status, created\_at, approved\_at, submitted\_at, outcome | All AI-written proposals and their lifecycle | status, job\_id, outcome |
| clients | id, platform, name, company, email, whatsapp, status, total\_earned, notes | CRM for all contacts | status, platform |
| applications | id, job\_id, proposal\_id, client\_id, submitted\_at, last\_checked, days\_since\_response, follow\_up\_count, outcome | Tracks every submission post-send | outcome+submitted\_at, follow\_up\_count |
| market\_intel | id, platform, category, rate\_min, rate\_max, currency, notes, updated\_at | Rate intelligence per platform/category | platform+category |
| invoices | id, client\_id, amount, currency, status, due\_date, paid\_date, project\_description | Payment tracking and overdue alerts | status, due\_date |
| local\_leads | id, business\_name, category, address, phone, whatsapp, ai\_score, outreach\_status, contacted\_at | Chennai local business outreach CRM | outreach\_status, ai\_score |

# **SECTION 8 — ANTI-BAN SYSTEM — COMPLETE DETAIL**

|  |
| --- |
| **🚫 Critical Warning**  Upwork banned 23% more automation accounts in 2025. Even a Chrome extension that only added search filters caused a permanent account restriction in November 2025 (documented case). All anti-ban rules in this section are mandatory, not optional. |

## **8.1 Detection Signals and FreelanceClaw's Response**

| **Detection Signal** | **How Platforms Detect It** | **FreelanceClaw's Response** | **Code Location** |
| --- | --- | --- | --- |
| Headless browser | navigator.webdriver=true, no plugins, canvas fingerprint mismatch, no GPU renderer | Always headed (visible Chromium window, minimized). stealth options enabled in Browser Use launch config. | platforms/base.py: browser\_context() method |
| Submission speed < 4 seconds | Timestamp delta between page load event and proposal submission API call | random.uniform(8, 20) seconds sleep before every submit click. Plus 3-5s scroll simulation. | skills/browser\_submitter.py: submit() method |
| Identical proposal templates | NLP n-gram matching across submissions from same account in 24h window | ACE loop generates unique proposals via RAG. Groq generates different text every call. No templates stored. | skills/proposal\_writer.py |
| Background API calls | HTTP requests to platform API endpoints without browser user agent or cookie | All interaction via real browser only. Never call Upwork/Fiverr APIs directly from Python. | ALL platform files — no direct API calls |
| Multiple tab behavior | Tab switching frequency, time-on-page statistics | One tab at a time. Close tab after task. No parallel platform access. | skills/browser\_submitter.py |
| Location inconsistency | IP geolocation vs profile location vs browser timezone | Always use real Chennai IP. Never VPN. Browser timezone set to Asia/Kolkata. | platforms/base.py: browser\_context() timezone=Asia/Kolkata |
| Extension interference | DOM mutations from extensions, extra HTTP requests | Dedicated browser profile per platform with zero extensions. | sessions/{platform}/ — fresh profiles, no extensions |
| Inhuman proposal volume | More than 5-8 proposals in 24h on Upwork | Hard limit: MAX\_PROPOSALS\_PER\_DAY=5 enforced in config.py. APScheduler stops skill after limit reached. | core/scheduler.py + config.py |

## **8.2 Browser Configuration for Anti-Detection**

|  |
| --- |
| # platforms/base.py — browser launch config used by all platforms    from playwright.async\_api import async\_playwright  from playwright\_stealth import stealth\_async # Import stealth dynamically    async def create\_browser\_context(platform\_name: str) -> BrowserContext:  browser = await async\_playwright().start()    context = await browser.chromium.launch\_persistent\_context(  user\_data\_dir=f'sessions/{platform\_name}', # persistent cookies  headless=False, # NEVER headless  slow\_mo=50, # humanlike speed  args=[  '--disable-blink-features=AutomationControlled', # hide bot flag  '--no-sandbox',  '--disable-dev-shm-usage',  '--window-size=1366,768', # realistic resolution  '--disable-extensions', # no extensions  ],  locale='en-IN', # India locale  timezone\_id='Asia/Kolkata', # your real timezone  viewport={'width': 1366, 'height': 768},  user\_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',  )    # Apply stealth configurations to the page context to bypass Cloudflare/Akamai  page = context.pages[0] if context.pages else await context.new\_page()  await stealth\_async(page) # Hides WebDriver, languages, plugins, WebGL, permissions    return context    async def human\_submit(page, submit\_selector: str):  # Simulate reading: scroll to 60-80% of page  scroll\_pct = random.uniform(0.6, 0.8)  height = await page.evaluate('document.body.scrollHeight')  await page.evaluate(f'window.scrollTo(0, {int(height \* scroll\_pct)})')  await asyncio.sleep(random.uniform(2, 4)) # reading pause  # Final delay before click  await asyncio.sleep(random.uniform(8, 20)) # CRITICAL: min 8 seconds  await page.click(submit\_selector) |

## **8.3 Platform Daily Limits — Enforced in Code**

| **Platform** | **Daily Limit** | **Weekly Limit** | **Enforcement Code** | **What Happens When Limit Hit** |
| --- | --- | --- | --- | --- |
| Upwork proposals | 5 | 35 | config.MAX\_PROPOSALS\_PER\_DAY=5, checked in proposal\_writer.py | Skill stops, logs 'Daily limit reached', resumes next day |
| LinkedIn connections | 8 | 50 | config.LINKEDIN\_DAILY\_CONNECTIONS=8, checked in linkedin.py | Stops connection requests, continues posting only |
| WhatsApp new contacts | 15 | 75 | config.WHATSAPP\_DAILY\_LIMIT=15, enforced in whatsapp\_outreach.py | Sends queue held until next day |
| Reddit replies | 5 | 25 | config.REDDIT\_DAILY\_REPLIES=5, checked in reddit.py | Stops after 5, remaining saved for tomorrow |
| Contra proposals | 10 | 50 | config.CONTRA\_DAILY\_PROPOSALS=10, checked in contra.py | Stops after 10 |

# **SECTION 9 — COMPLETE STEP-BY-STEP SETUP GUIDE**

## **9.1 Prerequisites Checklist**

| **Item** | **Check** | **Notes** |
| --- | --- | --- |
| Dell 15 laptop with 8GB RAM | — | Your existing hardware is sufficient |
| Ubuntu 24.04 dual boot installed | — | See steps below if not done |
| Stable internet connection | — | Needed for Groq API, platform access |
| Telegram account on your phone | — | For control interface |
| Upwork + Fiverr accounts (created manually) | — | Create BEFORE running agent |
| Contra + Guru accounts (manual creation) | — | Create BEFORE running agent |
| Free time: 3-4 evenings of 2 hours each | — | Total ~10 hours to build |

## **9.2 Day 1: Ubuntu + Python Environment (90 minutes)**

### **Step 1.1 — Install Ubuntu 24.04 (if not already done)**

1. Download Ubuntu 24.04 LTS ISO: ubuntu.com/download/desktop
2. Download Rufus: rufus.ie (Windows tool to create bootable USB)
3. Plug in 8GB+ USB drive. Open Rufus. Select ISO. Click Start. Wait 10 minutes.
4. In Windows: Start → search 'Disk Management' → right-click C: drive → Shrink Volume → enter 61440 MB (60GB) → Shrink
5. Restart. Press F12 when Dell logo appears. Select USB drive.
6. Ubuntu installer opens. Choose 'Install Ubuntu alongside Windows Boot Manager'.
7. Use the 60GB free space. Set your name and password. Click Install Now.
8. Installation takes 15-20 minutes. Remove USB when prompted. Restart.
9. GRUB menu appears: select Ubuntu. Use Ubuntu from now for all AI work.

### **Step 1.2 — System setup in Ubuntu terminal**

|  |
| --- |
| # Open terminal: Ctrl + Alt + T  sudo apt update && sudo apt upgrade -y  sudo apt install python3 python3-pip python3-venv nodejs npm git curl build-essential -y    # Allocate 12GB Swap partition to prevent AMD Ryzen APU memory carving OOM crashes  sudo swapoff -a  sudo dd if=/dev/zero of=/swapfile bs=1G count=12  sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab    # Verify versions  python3 --version # Expected: Python 3.12+  node --version # Expected: v18+  git --version # Expected: 2.43+ |

### **Step 1.3 — Create project and install all dependencies**

|  |
| --- |
| mkdir ~/freelanceclaw && cd ~/freelanceclaw  python3 -m venv venv  source venv/bin/activate    # Install all Python dependencies  pip install browser-use crawl4ai mem0ai lancedb apscheduler \  python-telegram-bot groq httpx pydantic python-dotenv \  sqlalchemy sentence-transformers aiosqlite playwright-stealth \  optimum[onnxruntime]    # Install browsers  playwright install chromium  crawl4ai-setup    # Install Ollama (local AI fallback)  curl -fsSL https://ollama.com/install.sh | sh  ollama pull qwen3:4b # 2.5GB — takes 15-20 min on typical connection  ollama pull phi4-mini # 2.3GB — faster alternative |

## **9.3 Day 1: API Keys Setup (30 minutes)**

### **Step 1.4 — Get all free API keys**

| **Key** | **Step-by-Step** | **Time** |
| --- | --- | --- |
| Groq API | Open browser → console.groq.com → Sign Up with email → Verify email → Left menu: API Keys → Create API Key → Copy immediately → paste into .env | 3 min |
| Telegram Bot | Open Telegram app → Search @BotFather → Tap Start → Type /newbot → Enter bot name (e.g. FreelanceClaw) → Enter username (e.g. FreelanceClaw\_bot) → Copy the token shown | 2 min |
| Your Chat ID | Open Telegram → Search @userinfobot → Tap Start → It shows your numeric ID → Copy this number | 1 min |
| OpenRouter | Open browser → openrouter.ai → Sign Up → Keys tab → Create Key → Copy → paste into .env | 3 min |
| Gemini API | Open browser → aistudio.google.com → Sign in with Google → Get API Key → Create API key → Copy → paste into .env | 2 min |

|  |
| --- |
| # Create .env file  cd ~/freelanceclaw  nano .env # Opens text editor    # Paste this template and fill in your keys:  GROQ\_API\_KEY=gsk\_xxxx  TELEGRAM\_BOT\_TOKEN=1234567890:AAHxxxx  TELEGRAM\_CHAT\_ID=987654321  OPENROUTER\_API\_KEY=sk-or-xxxx  GEMINI\_API\_KEY=AIzaxxxx  OLLAMA\_URL=http://localhost:11434  OLLAMA\_MODEL=qwen3:4b  MAX\_PROPOSALS\_PER\_DAY=5  MIN\_SUBMIT\_DELAY\_SEC=8  MAX\_SUBMIT\_DELAY\_SEC=20  WHATSAPP\_DAILY\_LIMIT=15    # Ctrl+X → Y → Enter to save    # Protect the file  chmod 600 .env  echo '.env' >> .gitignore  echo 'sessions/' >> .gitignore  echo 'data/' >> .gitignore  echo 'backups/' >> .gitignore |

## **9.4 Day 2: Build Core Modules (2 hours)**

### **Step 2.1 — Build modules in this exact order**

|  |
| --- |
| # Ask Claude to generate each file one at a time:    # 1. core/config.py  # Prompt: 'Generate FreelanceClaw V3 core/config.py that loads .env and profile.json  # into a pydantic BaseSettings class with type validation for all settings'    # 2. core/database.py  # Prompt: 'Generate FreelanceClaw V3 core/database.py with SQLite WAL (Write-Ahead Logging)  # mode enabled, full relational schema, and async CRUD operations for jobs, proposals,  # clients, applications, market\_intel, invoices, local\_leads tables'    # 3. ai/llm\_router.py  # Prompt: 'Generate FreelanceClaw V3 ai/llm\_router.py with Groq→Gemini→Ollama  # routing, rate limit tracking, model selection by task type, and full fallback chain'    # 4. ai/rag\_brain.py  # Prompt: 'Generate FreelanceClaw V3 ai/rag\_brain.py using LanceDB with 5 collections:  # winning\_proposals, portfolio\_items, market\_intel, rejection\_patterns, platform\_procedures.  # Include store, retrieve, update\_outcome, and seed\_from\_profile methods'    # 5. ai/mem\_brain.py  # Prompt: 'Generate FreelanceClaw V3 ai/mem\_brain.py using self-hosted Mem0 with  # LanceDB backend. Include log\_event, query\_history, get\_client\_context methods'    # 6. core/telegram\_bot.py  # Prompt: 'Generate FreelanceClaw V3 core/telegram\_bot.py with approval flow,  # inline keyboard (Approve/Edit/Skip/Stats), command handlers (/start /jobs /stats  # /pause /resume), and TELEGRAM\_CHAT\_ID whitelist security'    # 7. core/scheduler.py  # Prompt: 'Generate FreelanceClaw V3 core/scheduler.py using APScheduler with  # all 8 cron jobs: 7am scan, 8am brief, 6pm followup, 8pm inbox, Mon 10am leads,  # Mon 10:30am WhatsApp, Sun 9pm report, 10pm backup'    # 8. main.py  # Prompt: 'Generate FreelanceClaw V3 main.py that initializes all components,  # handles --mode=dry-run|approve flags, graceful shutdown on Ctrl+C' |

## **9.5 Day 3: Skills and Platform Files (2 hours)**

### **Step 3.1 — Generate skills**

|  |
| --- |
| # skills/job\_hunter.py  # Prompt: 'Generate FreelanceClaw V3 skills/job\_hunter.py that orchestrates  # scanning across all 19 platforms, deduplicates by job ID, and stores in SQLite'    # skills/proposal\_writer.py  # Prompt: 'Generate FreelanceClaw V3 skills/proposal\_writer.py with the full ACE loop:  # Generator (Groq 70B) → Reflector (DeepSeek-R1) → conditional Rewrite → store  # to LanceDB winning\_proposals after outcome known'    # skills/browser\_submitter.py  # Prompt: 'Generate FreelanceClaw V3 skills/browser\_submitter.py using Browser Use  # to submit approved proposals with human-like delays (8-20s), headed mode,  # IST timezone browser context, per-platform submission logic'    # skills/follow\_up.py  # Prompt: 'Generate FreelanceClaw V3 skills/follow\_up.py that queries SQLite for  # applications with no response after 3 days, drafts follow-up via Groq, sends  # to Telegram for approval'    # skills/lead\_gen.py  # Prompt: 'Generate FreelanceClaw V3 skills/lead\_gen.py using Crawl4AI to scrape  # Google Maps for Chennai businesses, score with Ollama (privacy), store in  # local\_leads SQLite table' |

### **Step 3.2 — Run dry-run test (critical — do this for 2 full days)**

|  |
| --- |
| cd ~/freelanceclaw  source venv/bin/activate    # First test: Telegram connection  python -c "  import asyncio  from telegram import Bot  from dotenv import load\_dotenv  import os  load\_dotenv()  async def test():  bot = Bot(os.getenv('TELEGRAM\_BOT\_TOKEN'))  await bot.send\_message(chat\_id=os.getenv('TELEGRAM\_CHAT\_ID'), text='FreelanceClaw V3 test OK')  asyncio.run(test())  "  # You should receive a Telegram message on your phone    # Full dry-run  python main.py --mode=dry-run  # Watch logs: tail -f logs/agent.log  # Check Telegram: proposals will arrive but no submissions happen |

## **9.6 Day 4: Go Live**

### **Step 4.1 — Create all platform accounts manually first**

| **Platform** | **URL** | **Account Type** | **Profile Completeness Needed** | **Time** |
| --- | --- | --- | --- | --- |
| Upwork | upwork.com/freelancer | Freelancer | 100% — photo, bio, skills, portfolio, hourly rate. Incomplete profiles get 0 visibility. | 60 min |
| Fiverr | fiverr.com/join | Seller | Create 2-3 gigs immediately: 'I will build your AI chatbot', 'I will automate your workflow with n8n' | 45 min |
| Contra | contra.com | Freelancer | Profile + 1 portfolio item minimum. Simple setup. | 20 min |
| Guru | guru.com | Freelancer | Basic profile sufficient to start | 15 min |
| LinkedIn | linkedin.com | Individual | Headline: 'AI Automation Freelancer | n8n | Chatbots | WhatsApp Automation'. 500+ connections preferred. | 30 min |

### **Step 4.2 — Save session cookies for Browser Use**

|  |
| --- |
| # For each platform that requires login:  # Browser Use will open a browser window and ask you to log in manually.  # It saves the cookies automatically after your manual login.    python -c "  import asyncio  from platforms.upwork import save\_session  asyncio.run(save\_session()) # Opens browser, you log in, cookies saved  "    # Repeat for: fiverr, linkedin, guru, peopleperhour  # Each takes 2-3 minutes (just log in normally)  # Sessions saved to sessions/{platform}/ automatically |

### **Step 4.3 — Launch in approve mode (permanent operating mode)**

|  |
| --- |
| # One-time: create systemd service for auto-start  cat > ~/.config/systemd/user/freelanceclaw.service << 'EOF'  [Unit]  Description=FreelanceClaw V3  After=network.target    [Service]  WorkingDirectory=/home/santhakumar/freelanceclaw  ExecStart=/home/santhakumar/freelanceclaw/venv/bin/python main.py --mode=approve  Restart=on-failure  Environment=DISPLAY=:0  Environment=XAUTHORITY=/home/santhakumar/.Xauthority  EnvironmentFile=/home/santhakumar/freelanceclaw/.env    [Install]  WantedBy=default.target  EOF    systemctl --user enable freelanceclaw  systemctl --user start freelanceclaw  systemctl --user status freelanceclaw    # Check logs  journalctl --user -u freelanceclaw -f |

# **SECTION 10 — INCOME PROJECTIONS AND MILESTONE ROADMAP**

## **10.1 Realistic Income Timeline**

| **Month** | **Income Range (INR)** | **Income Source** | **Key Action This Month** |
| --- | --- | --- | --- |
| Month 1 | ₹0 - ₹12,000 | First Upwork project or Codementor session | Apply 5/day. List on Codementor. Offer free demo to 3 local businesses. |
| Month 2 | ₹18,000 - ₹40,000 | 2-3 Upwork + 1 local Chennai client setup fee | Raise Upwork rate to $25/hr. Follow up all month-1 leads. |
| Month 3 | ₹40,000 - ₹70,000 | 3 projects + 1 monthly retainer | Target WhatsApp automation retainers: ₹5,000-8,000/month passive. |
| Month 4 | ₹60,000 - ₹1,10,000 | 3-4 projects + 2-3 retainers | Open Contra profile, apply there. Less competition, same work. |
| Month 5 | ₹80,000 - ₹1,40,000 | Established review base, premium pricing | Raise rates 20-30%. Filter low-budget jobs via agent scoring config. |
| Month 6 | ₹1,00,000 - ₹1,80,000 | Mix of global + local clients | Consider RAM upgrade to 16GB. Unlock 7B models, better local AI. |

|  |
| --- |
| **⚠️ Honest Expectation**  Month 1 is almost always zero or minimal income regardless of automation quality. The agent speeds up the search — it cannot replace skill development or the time needed to build your first 3-5 reviews. Apply consistently every single day starting from Day 1, even before the agent is fully built. |

## **10.2 Production Readiness Checklist**

### **Before going live — verify all items**

| **Check** | **Status** | **How to Verify** |
| --- | --- | --- |
| .env file has all 5 required keys | — | python -c 'from core.config import settings; print(settings.groq\_api\_key[:10])' |
| Telegram bot responds on your phone | — | Send /start to your bot on Telegram. It should reply. |
| Groq API works | — | python -c 'from ai.llm\_router import LLMRouter; ...' (test call) |
| Ollama responds | — | curl http://localhost:11434/api/tags (should list qwen3:4b) |
| SQLite tables created | — | sqlite3 data/freelanceclaw.db '.tables' (should list all 7 tables) |
| LanceDB initialized | — | python -c 'from ai.rag\_brain import RAGBrain; r=RAGBrain(); print(r.count())' |
| profile.json complete | — | All fields filled: name, skills (5+), rates, writing\_style, avoid\_jobs |
| Platform sessions saved | — | ls sessions/ shows folders for at least upwork, fiverr, linkedin |
| Dry-run ran 2 days without errors | — | No ERROR lines in logs/agent.log for the last 48 hours |
| Proposal quality reviewed | — | You read at least 10 AI-generated proposals and approved the quality |
| Anti-ban: headed mode ON | — | Browser window appears (minimized) during dry-run scans |
| Anti-ban: delay 8-20s verified | — | logs show 'Waiting Xs before submit' with value 8-20 |
| Daily limits set in config | — | MAX\_PROPOSALS\_PER\_DAY=5, WHATSAPP\_DAILY\_LIMIT=15 |

## **10.3 Services to Sell — Pricing Guide**

| **Service** | **Delivery Time** | **Price (USD/INR)** | **Platform Best For** | **Difficulty** |
| --- | --- | --- | --- | --- |
| n8n workflow (basic: 3-5 nodes) | 2-4 hours | $50-120 / ₹4K-10K | Upwork, Contra | Low |
| n8n workflow (advanced: 10+ nodes) | 1-2 days | $200-400 / ₹17K-33K | Upwork, Guru | Medium |
| AI chatbot (Flowise, FAQ-based) | 4-6 hours | $150-300 / ₹13K-25K | Fiverr, Contra, Local | Low |
| WhatsApp automation setup | 1 day | $200-400 / ₹17K-33K | Local Chennai, Upwork | Medium |
| Full automation system (multi-workflow) | 3-5 days | $400-800 / ₹33K-67K | Upwork, LinkedIn B2B | High |
| Monthly automation retainer | Ongoing | $150-300/mo / ₹13K-25K/mo | Existing clients | Low (recurring) |
| n8n/Flowise tutoring (Codementor) | 30-60 min | $40-80/hr / ₹3K-7K/hr | Codementor | Very Low |
| Local business WhatsApp setup | Half day | ₹5,000-15,000 | Chennai local | Low |
| RAG chatbot for business docs | 2-3 days | $300-600 / ₹25K-50K | LinkedIn B2B | Medium |

# **SECTION 11 — MISTAKES, RISKS, AND FUTURE ROADMAP**

## **11.1 The 12 Mistakes That Will Kill Your Progress**

| **Mistake** | **Why It Kills Progress** | **Correct Action** |
| --- | --- | --- |
| Building tools for 3 weeks before applying | $0 income. No feedback loop. Motivation dies. | Apply manually on Day 1. Build automation in parallel. |
| Running Ollama 24/7 | Consumes 2.5GB RAM constantly. No room for browser agent. | Start on demand only. Kill after task. |
| Using VPN while submitting proposals | Location inconsistency = Upwork flag. Fiverr ban. | Always use real Chennai IP. Never VPN. |
| Submitting identical proposals | Platform NLP detects clones. Account flagged. | ACE loop generates unique text every time. Never copy-paste. |
| Underpricing (below $15/hr on Upwork) | Low prices attract bad clients. Upwork algorithm devalues your profile. | Start at $20/hr. Raise by $5 every 5 reviews. |
| Ignoring follow-ups | 70% of freelance wins come from follow-up. No reply after 3 days = lost opportunity. | Agent tracks silence automatically. Always follow up once at day 3. |
| Skipping the Chennai local market | Global competition is intense. Local Chennai has almost zero AI automation competition. | Agent scrapes Google Maps weekly. Target restaurants, clinics first. |
| Not reading the weekly report | Agent learns but you don't. Miss patterns about what's working. | Read Sunday night report every week. Adjust config based on insights. |
| Headless browser mode | Top ban trigger on all platforms in 2025-2026. | headless=False always. Non-negotiable. |
| Creating accounts with the agent | Platform detects automated account creation. Instant ban. | Create ALL accounts manually. Agent uses existing accounts only. |
| Ignoring Codementor | Fastest path to first cash ($40-80/hr, 30 min sessions, instant booking). | List yourself on Codementor in week 1. |
| Skipping the dry-run phase | Submitting bad proposals = wasted Upwork Connects. Bad first impressions. | Always run dry-run for minimum 2 days before live submissions. |

## **11.2 Future Improvements Roadmap**

| **Feature** | **Description** | **When to Build** | **Tech Needed** |
| --- | --- | --- | --- |
| Web Dashboard | React + FastAPI showing job tracker, win rate charts, client list, approval queue | Month 2 (when income starts) | FastAPI, React, Chart.js |
| Voice briefings | gTTS converts morning brief to voice note, sent via Telegram | Month 2 | gTTS (free), python-telegram-bot voice |
| Invoice automation | Auto-generate PDF invoices, track payments, send overdue reminders | Month 2 | ReportLab or WeasyPrint (free) |
| Competitor tracker | Monitor top freelancers in your niche, alert when they raise prices | Month 3 | Crawl4AI + SQLite price history |
| Fine-tuned proposal model | Train a small model on your 50+ winning proposals — better than generic Groq | Month 4-5 (50+ wins) | Ollama + LoRA fine-tuning |
| Multi-language outreach | Tamil-language WhatsApp messages to local businesses | Month 3 | Ollama qwen3:4b (supports Tamil) |
| Content RAG product | Package your n8n templates as a chatbot, sell access for $9-29/month | Month 4 | Flowise + Pocketbase + Stripe |
| RAM upgrade | Add 8GB RAM stick (total 16GB). Unlock 7B+ local models. | Month 2-3 | ₹3,500-4,500 hardware cost |
| SaaS mode | Package FreelanceClaw for other Indian freelancers, charge ₹2,000-5,000/month | Year 2 | Multi-tenancy, user auth, billing |