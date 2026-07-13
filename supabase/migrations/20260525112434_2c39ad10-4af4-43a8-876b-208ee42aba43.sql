
-- ENUMS
create type job_status as enum ('new','scored','proposed','approved','submitted','won','lost','archived');
create type proposal_status as enum ('draft','pending_approval','approved','rejected','submitted');
create type approval_decision as enum ('pending','approved','rejected');
create type lead_status as enum ('new','contacted','replied','qualified','converted','lost');

-- PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "self read" on public.profiles for select using (auth.uid() = id);
create policy "self update" on public.profiles for update using (auth.uid() = id);
create policy "self insert" on public.profiles for insert with check (auth.uid() = id);

-- Auto-create profile
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)));
  insert into public.user_settings (user_id) values (new.id) on conflict do nothing;
  return new;
end; $$;

-- USER SETTINGS
create table public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  telegram_chat_id text,
  worker_token_hash text,
  daily_submit_limit int not null default 15,
  preferred_model text not null default 'google/gemini-2.5-flash',
  default_hourly_rate numeric,
  bio text,
  skills text[] default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.user_settings enable row level security;
create policy "own settings r" on public.user_settings for select using (auth.uid() = user_id);
create policy "own settings u" on public.user_settings for update using (auth.uid() = user_id);
create policy "own settings i" on public.user_settings for insert with check (auth.uid() = user_id);

-- Now trigger (after user_settings exists)
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at helper
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

-- JOBS
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source text not null default 'upwork',
  source_job_id text,
  url text,
  title text not null,
  description text,
  budget_min numeric,
  budget_max numeric,
  budget_type text,
  client_country text,
  client_name text,
  client_meta jsonb default '{}'::jsonb,
  score numeric,
  score_reasoning text,
  status job_status not null default 'new',
  scanned_at timestamptz not null default now(),
  scored_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.jobs (user_id, status);
create index on public.jobs (user_id, scanned_at desc);
alter table public.jobs enable row level security;
create policy "own jobs r" on public.jobs for select using (auth.uid() = user_id);
create policy "own jobs w" on public.jobs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger jobs_touch before update on public.jobs for each row execute function public.touch_updated_at();

-- PROPOSALS
create table public.proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  version int not null default 1,
  content text not null,
  model text,
  rag_context jsonb default '[]'::jsonb,
  ace_notes text,
  status proposal_status not null default 'draft',
  bid_amount numeric,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.proposals (user_id, status);
create index on public.proposals (job_id);
alter table public.proposals enable row level security;
create policy "own proposals r" on public.proposals for select using (auth.uid() = user_id);
create policy "own proposals w" on public.proposals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger proposals_touch before update on public.proposals for each row execute function public.touch_updated_at();

-- APPROVALS
create table public.approvals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  proposal_id uuid not null references public.proposals(id) on delete cascade,
  telegram_message_id text,
  decision approval_decision not null default 'pending',
  decided_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.approvals (user_id, decision);
alter table public.approvals enable row level security;
create policy "own approvals r" on public.approvals for select using (auth.uid() = user_id);
create policy "own approvals w" on public.approvals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- APPLICATIONS
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  proposal_id uuid references public.proposals(id) on delete set null,
  submitted_at timestamptz,
  response_at timestamptz,
  outcome text,
  notes text,
  created_at timestamptz not null default now()
);
create index on public.applications (user_id);
alter table public.applications enable row level security;
create policy "own apps r" on public.applications for select using (auth.uid() = user_id);
create policy "own apps w" on public.applications for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- CLIENTS
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  company text,
  source text,
  notes text,
  lifetime_value numeric default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.clients (user_id);
alter table public.clients enable row level security;
create policy "own clients r" on public.clients for select using (auth.uid() = user_id);
create policy "own clients w" on public.clients for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger clients_touch before update on public.clients for each row execute function public.touch_updated_at();

-- FOLLOWUPS
create table public.followups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  client_id uuid references public.clients(id) on delete cascade,
  due_at timestamptz not null,
  channel text not null default 'email',
  status text not null default 'pending',
  notes text,
  created_at timestamptz not null default now()
);
create index on public.followups (user_id, due_at);
alter table public.followups enable row level security;
create policy "own followups r" on public.followups for select using (auth.uid() = user_id);
create policy "own followups w" on public.followups for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- LEADS
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  contact text,
  channel text not null default 'whatsapp',
  status lead_status not null default 'new',
  score numeric,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.leads (user_id, status);
alter table public.leads enable row level security;
create policy "own leads r" on public.leads for select using (auth.uid() = user_id);
create policy "own leads w" on public.leads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger leads_touch before update on public.leads for each row execute function public.touch_updated_at();

-- OUTREACH LOGS
create table public.outreach_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lead_id uuid references public.leads(id) on delete cascade,
  channel text not null default 'whatsapp',
  direction text not null default 'outbound',
  message text not null,
  reply text,
  sent_at timestamptz not null default now()
);
create index on public.outreach_logs (user_id, sent_at desc);
alter table public.outreach_logs enable row level security;
create policy "own outreach r" on public.outreach_logs for select using (auth.uid() = user_id);
create policy "own outreach w" on public.outreach_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ANALYTICS EVENTS
create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null,
  payload jsonb default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);
create index on public.analytics_events (user_id, occurred_at desc);
alter table public.analytics_events enable row level security;
create policy "own analytics r" on public.analytics_events for select using (auth.uid() = user_id);
create policy "own analytics w" on public.analytics_events for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- MEMORY EVENTS (RAG)
create table public.memory_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  content text not null,
  metadata jsonb default '{}'::jsonb,
  pinned boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.memory_events (user_id, created_at desc);
alter table public.memory_events enable row level security;
create policy "own memory r" on public.memory_events for select using (auth.uid() = user_id);
create policy "own memory w" on public.memory_events for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
