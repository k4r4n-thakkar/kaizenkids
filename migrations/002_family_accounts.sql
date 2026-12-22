create table if not exists family_accounts (
  owner_key text primary key,
  email text not null default '',
  display_name text not null default '',
  updated_at timestamptz not null default now()
);
