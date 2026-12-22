create table if not exists learners (
  id uuid primary key,
  owner_key text not null,
  name text not null,
  avatar text not null,
  grade integer not null,
  created_at timestamptz not null default now()
);

create index if not exists learners_owner_idx on learners (owner_key);

create table if not exists topic_progress (
  learner_id uuid not null references learners (id),
  topic text not null,
  level text not null,
  placement_score integer,
  stars integer not null default 0,
  mastery integer not null default 0,
  sessions_completed integer not null default 0,
  last_session_at timestamptz,
  primary key (learner_id, topic)
);

create table if not exists skill_scores (
  learner_id uuid not null references learners (id),
  topic text not null,
  skill text not null,
  correct integer not null default 0,
  attempts integer not null default 0,
  primary key (learner_id, topic, skill)
);

create table if not exists learning_sessions (
  id uuid primary key,
  learner_id uuid not null references learners (id),
  topic text not null,
  level text not null,
  quiz_score integer,
  quiz_total integer,
  outcome text,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

create index if not exists learning_sessions_learner_idx on learning_sessions (learner_id, started_at desc);

create table if not exists answer_log (
  id uuid primary key,
  learner_id uuid not null references learners (id),
  session_id uuid,
  kind text not null,
  skill text,
  correct boolean,
  created_at timestamptz not null default now()
);
