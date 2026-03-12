-- ClaimIQ schema

create table if not exists business_profiles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade unique,
  industry text,
  state text,
  employees integer,
  annual_revenue integer,
  has_r_and_d boolean default false,
  hired_veterans boolean default false,
  hired_ex_felons boolean default false,
  hired_long_term_unemployed boolean default false,
  paid_health_insurance boolean default false,
  made_capital_purchases boolean default false,
  capital_purchase_amount integer default 0,
  invested_in_energy boolean default false,
  has_disabled_access boolean default false,
  paid_training boolean default false,
  is_startup boolean default false,
  years_in_business integer default 1,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists saved_credits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  credit_id text not null,
  estimated_amount integer,
  confidence text,
  status text default 'identified', -- identified | in_progress | filed | complete
  notes text,
  created_at timestamptz default now()
);

-- RLS
alter table business_profiles enable row level security;
alter table saved_credits enable row level security;

create policy "Users manage own profile" on business_profiles for all using (auth.uid() = user_id);
create policy "Users manage own credits" on saved_credits for all using (auth.uid() = user_id);
