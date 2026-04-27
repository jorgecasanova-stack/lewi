create table if not exists folders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  folder_id uuid references folders(id) on delete set null,
  title text not null,
  note_type text default 'voice_note',
  audio_url text,
  raw_transcript text,
  status text default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists generated_outputs (
  id uuid primary key default gen_random_uuid(),
  note_id uuid references notes(id) on delete cascade,
  output_type text not null,
  content text not null,
  prompt text,
  created_at timestamptz default now()
);

create table if not exists tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table if not exists note_tags (
  note_id uuid references notes(id) on delete cascade,
  tag_id uuid references tags(id) on delete cascade,
  primary key (note_id, tag_id)
);
