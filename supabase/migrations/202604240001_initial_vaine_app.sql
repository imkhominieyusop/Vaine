create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'staff');
  end if;

  if not exists (select 1 from pg_type where typname = 'booking_status') then
    create type public.booking_status as enum ('New', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled', 'No-show');
  end if;

  if not exists (select 1 from pg_type where typname = 'lead_status') then
    create type public.lead_status as enum ('New Lead', 'Contacted', 'Booked', 'No Response', 'Follow-up', 'Won', 'Lost');
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_method') then
    create type public.payment_method as enum ('Cash', 'Credit Card', 'Debit Card', 'GCash', 'Maya', 'Bank Transfer');
  end if;

  if not exists (select 1 from pg_type where typname = 'treatment_image_type') then
    create type public.treatment_image_type as enum ('before', 'after', 'progress');
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_status') then
    create type public.payment_status as enum ('pending', 'paid', 'failed', 'refunded');
  end if;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  role public.app_role not null default 'staff',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create or replace function public.is_staff_or_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('admin', 'staff')
  );
$$;

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  birthday date,
  notes text,
  tags text[] not null default '{}',
  preferred_payment_method public.payment_method,
  last_visit date,
  next_appointment date,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists clients_phone_unique on public.clients(phone);
create unique index if not exists clients_email_unique on public.clients(lower(email)) where email is not null;

create table if not exists public.service_categories (
  slug text primary key,
  name text not null unique,
  description text not null,
  short_description text not null,
  hero_title text not null,
  hero_description text not null,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null references public.service_categories(slug) on delete restrict,
  slug text not null unique,
  name text not null,
  description text not null,
  price numeric(12, 2),
  min_price numeric(12, 2),
  max_price numeric(12, 2),
  regular_price numeric(12, 2),
  promo_price numeric(12, 2),
  price_label text,
  gender_pricing jsonb not null default '{}'::jsonb,
  duration_minutes integer not null default 60,
  is_package boolean not null default false,
  is_promo boolean not null default false,
  is_starting_price boolean not null default false,
  is_active boolean not null default true,
  requires_consultation boolean not null default false,
  image_url text,
  featured boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists services_category_slug_idx on public.services(category_slug);
create index if not exists services_active_idx on public.services(is_active);

create table if not exists public.service_packages (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services(id) on delete cascade,
  name text not null,
  package_type text not null,
  package_price numeric(12, 2),
  regular_price numeric(12, 2),
  promo_price numeric(12, 2),
  description text,
  sessions_paid integer,
  sessions_bonus integer,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique(service_id, package_type)
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  title text not null,
  email text not null,
  phone text,
  bio text,
  avatar_url text,
  color text,
  specialties text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists staff_email_unique on public.staff(lower(email));

create table if not exists public.staff_services (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references public.staff(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique(staff_id, service_id)
);

create table if not exists public.staff_availability (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references public.staff(id) on delete cascade,
  day_of_week integer check (day_of_week between 0 and 6),
  available_date date,
  start_time time,
  end_time time,
  is_available boolean not null default true,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  public_reference text not null unique,
  client_id uuid references public.clients(id) on delete set null,
  service_id uuid references public.services(id) on delete set null,
  service_package_id uuid references public.service_packages(id) on delete set null,
  selected_package_type text,
  staff_id uuid references public.staff(id) on delete set null,
  appointment_date date not null,
  appointment_time time not null,
  end_time time,
  status public.booking_status not null default 'New',
  notes text,
  concern text,
  preferred_payment_method public.payment_method,
  consent_accepted boolean not null default false,
  source text,
  is_public_booking boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists appointments_date_idx on public.appointments(appointment_date);
create index if not exists appointments_status_idx on public.appointments(status);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  service_id uuid references public.services(id) on delete set null,
  assigned_staff_id uuid references public.staff(id) on delete set null,
  full_name text,
  phone text,
  email text,
  service_interest text,
  source text not null,
  status public.lead_status not null default 'New Lead',
  notes text,
  follow_up_date date,
  tags text[] not null default '{}',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists leads_status_idx on public.leads(status);

create table if not exists public.treatment_records (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id) on delete set null,
  client_id uuid not null references public.clients(id) on delete cascade,
  service_id uuid references public.services(id) on delete set null,
  staff_id uuid references public.staff(id) on delete set null,
  treatment_date date not null,
  before_notes text,
  after_notes text,
  products_used text[] not null default '{}',
  recommendations text,
  follow_up_date date,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.treatment_images (
  id uuid primary key default gen_random_uuid(),
  treatment_record_id uuid not null references public.treatment_records(id) on delete cascade,
  image_url text not null,
  image_type public.treatment_image_type not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  amount numeric(12, 2) not null,
  method public.payment_method not null,
  status public.payment_status not null default 'pending',
  reference text,
  paid_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_profile_id uuid references public.profiles(id) on delete set null,
  entity_type text not null,
  entity_id text not null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();

drop trigger if exists clients_set_updated_at on public.clients;
create trigger clients_set_updated_at before update on public.clients for each row execute function public.set_updated_at();

drop trigger if exists service_categories_set_updated_at on public.service_categories;
create trigger service_categories_set_updated_at before update on public.service_categories for each row execute function public.set_updated_at();

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at before update on public.services for each row execute function public.set_updated_at();

drop trigger if exists service_packages_set_updated_at on public.service_packages;
create trigger service_packages_set_updated_at before update on public.service_packages for each row execute function public.set_updated_at();

drop trigger if exists staff_set_updated_at on public.staff;
create trigger staff_set_updated_at before update on public.staff for each row execute function public.set_updated_at();

drop trigger if exists staff_availability_set_updated_at on public.staff_availability;
create trigger staff_availability_set_updated_at before update on public.staff_availability for each row execute function public.set_updated_at();

drop trigger if exists appointments_set_updated_at on public.appointments;
create trigger appointments_set_updated_at before update on public.appointments for each row execute function public.set_updated_at();

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at before update on public.leads for each row execute function public.set_updated_at();

drop trigger if exists treatment_records_set_updated_at on public.treatment_records;
create trigger treatment_records_set_updated_at before update on public.treatment_records for each row execute function public.set_updated_at();

drop trigger if exists payments_set_updated_at on public.payments;
create trigger payments_set_updated_at before update on public.payments for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.clients enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.service_packages enable row level security;
alter table public.staff enable row level security;
alter table public.staff_services enable row level security;
alter table public.staff_availability enable row level security;
alter table public.appointments enable row level security;
alter table public.leads enable row level security;
alter table public.treatment_records enable row level security;
alter table public.treatment_images enable row level security;
alter table public.payments enable row level security;
alter table public.activity_logs enable row level security;

drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select" on public.profiles for select to authenticated using (id = auth.uid() or public.is_staff_or_admin());

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "clients_public_insert" on public.clients;
create policy "clients_public_insert" on public.clients for insert to anon, authenticated with check (true);

drop policy if exists "clients_staff_select" on public.clients;
create policy "clients_staff_select" on public.clients for select to authenticated using (public.is_staff_or_admin());

drop policy if exists "clients_staff_update" on public.clients;
create policy "clients_staff_update" on public.clients for update to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "service_categories_public_select" on public.service_categories;
create policy "service_categories_public_select" on public.service_categories for select to anon, authenticated using (is_active = true or public.is_staff_or_admin());

drop policy if exists "service_categories_staff_manage" on public.service_categories;
create policy "service_categories_staff_manage" on public.service_categories for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "services_public_select" on public.services;
create policy "services_public_select" on public.services for select to anon, authenticated using (is_active = true or public.is_staff_or_admin());

drop policy if exists "services_staff_manage" on public.services;
create policy "services_staff_manage" on public.services for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "service_packages_public_select" on public.service_packages;
create policy "service_packages_public_select" on public.service_packages for select to anon, authenticated using (is_active = true or public.is_staff_or_admin());

drop policy if exists "service_packages_staff_manage" on public.service_packages;
create policy "service_packages_staff_manage" on public.service_packages for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "staff_public_select" on public.staff;
create policy "staff_public_select" on public.staff for select to anon, authenticated using (is_active = true or public.is_staff_or_admin());

drop policy if exists "staff_staff_manage" on public.staff;
create policy "staff_staff_manage" on public.staff for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "staff_services_public_select" on public.staff_services;
create policy "staff_services_public_select" on public.staff_services for select to anon, authenticated using (true);

drop policy if exists "staff_services_staff_manage" on public.staff_services;
create policy "staff_services_staff_manage" on public.staff_services for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "staff_availability_public_select" on public.staff_availability;
create policy "staff_availability_public_select" on public.staff_availability for select to anon, authenticated using (true);

drop policy if exists "staff_availability_staff_manage" on public.staff_availability;
create policy "staff_availability_staff_manage" on public.staff_availability for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "appointments_public_insert" on public.appointments;
create policy "appointments_public_insert" on public.appointments for insert to anon, authenticated with check (true);

drop policy if exists "appointments_staff_select" on public.appointments;
create policy "appointments_staff_select" on public.appointments for select to authenticated using (public.is_staff_or_admin());

drop policy if exists "appointments_staff_update" on public.appointments;
create policy "appointments_staff_update" on public.appointments for update to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "appointments_staff_delete" on public.appointments;
create policy "appointments_staff_delete" on public.appointments for delete to authenticated using (public.is_staff_or_admin());

drop policy if exists "leads_public_insert" on public.leads;
create policy "leads_public_insert" on public.leads for insert to anon, authenticated with check (true);

drop policy if exists "leads_staff_select" on public.leads;
create policy "leads_staff_select" on public.leads for select to authenticated using (public.is_staff_or_admin());

drop policy if exists "leads_staff_update" on public.leads;
create policy "leads_staff_update" on public.leads for update to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "treatment_records_staff_manage" on public.treatment_records;
create policy "treatment_records_staff_manage" on public.treatment_records for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "treatment_images_staff_manage" on public.treatment_images;
create policy "treatment_images_staff_manage" on public.treatment_images for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "payments_staff_manage" on public.payments;
create policy "payments_staff_manage" on public.payments for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "activity_logs_staff_manage" on public.activity_logs;
create policy "activity_logs_staff_manage" on public.activity_logs for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());
