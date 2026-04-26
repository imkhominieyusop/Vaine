do $$
begin
  if not exists (select 1 from pg_type where typname = 'pos_sale_status') then
    create type public.pos_sale_status as enum ('completed', 'voided', 'refunded');
  end if;

  if not exists (select 1 from pg_type where typname = 'pos_line_item_type') then
    create type public.pos_line_item_type as enum ('service', 'product');
  end if;

  if not exists (select 1 from pg_type where typname = 'inventory_movement_type') then
    create type public.inventory_movement_type as enum ('restock', 'sale', 'adjustment', 'waste');
  end if;
end $$;

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  category text not null,
  description text,
  unit text not null,
  supplier_name text,
  quantity_in_stock integer not null default 0 check (quantity_in_stock >= 0),
  reorder_level integer not null default 0 check (reorder_level >= 0),
  cost_price numeric(12, 2) not null default 0 check (cost_price >= 0),
  selling_price numeric(12, 2) not null default 0 check (selling_price >= 0),
  is_active boolean not null default true,
  last_restocked_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists inventory_items_category_idx on public.inventory_items(category);
create index if not exists inventory_items_active_idx on public.inventory_items(is_active);

create table if not exists public.pos_sales (
  id uuid primary key default gen_random_uuid(),
  sale_number text not null unique,
  client_id uuid references public.clients(id) on delete set null,
  walk_in_name text,
  cashier_profile_id uuid references public.profiles(id) on delete set null,
  subtotal numeric(12, 2) not null default 0 check (subtotal >= 0),
  discount_amount numeric(12, 2) not null default 0 check (discount_amount >= 0),
  total_amount numeric(12, 2) not null default 0 check (total_amount >= 0),
  payment_method public.payment_method not null,
  status public.pos_sale_status not null default 'completed',
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists pos_sales_created_at_idx on public.pos_sales(created_at desc);
create index if not exists pos_sales_client_idx on public.pos_sales(client_id);

create table if not exists public.pos_sale_items (
  id uuid primary key default gen_random_uuid(),
  pos_sale_id uuid not null references public.pos_sales(id) on delete cascade,
  line_type public.pos_line_item_type not null,
  service_id uuid references public.services(id) on delete set null,
  inventory_item_id uuid references public.inventory_items(id) on delete set null,
  item_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12, 2) not null default 0 check (unit_price >= 0),
  total_price numeric(12, 2) not null default 0 check (total_price >= 0),
  created_at timestamptz not null default timezone('utc', now()),
  constraint pos_sale_items_reference_check check (
    (line_type = 'service' and service_id is not null and inventory_item_id is null)
    or
    (line_type = 'product' and inventory_item_id is not null and service_id is null)
  )
);

create index if not exists pos_sale_items_sale_idx on public.pos_sale_items(pos_sale_id);
create index if not exists pos_sale_items_inventory_idx on public.pos_sale_items(inventory_item_id);

create table if not exists public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  inventory_item_id uuid not null references public.inventory_items(id) on delete cascade,
  pos_sale_id uuid references public.pos_sales(id) on delete set null,
  movement_type public.inventory_movement_type not null,
  quantity_change integer not null check (quantity_change <> 0),
  resulting_quantity integer not null check (resulting_quantity >= 0),
  notes text,
  created_by_profile_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists inventory_movements_item_idx on public.inventory_movements(inventory_item_id, created_at desc);
create index if not exists inventory_movements_sale_idx on public.inventory_movements(pos_sale_id);

drop trigger if exists inventory_items_set_updated_at on public.inventory_items;
create trigger inventory_items_set_updated_at before update on public.inventory_items for each row execute function public.set_updated_at();

drop trigger if exists pos_sales_set_updated_at on public.pos_sales;
create trigger pos_sales_set_updated_at before update on public.pos_sales for each row execute function public.set_updated_at();

alter table public.inventory_items enable row level security;
alter table public.pos_sales enable row level security;
alter table public.pos_sale_items enable row level security;
alter table public.inventory_movements enable row level security;

drop policy if exists "inventory_items_staff_manage" on public.inventory_items;
create policy "inventory_items_staff_manage" on public.inventory_items for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "pos_sales_staff_manage" on public.pos_sales;
create policy "pos_sales_staff_manage" on public.pos_sales for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "pos_sale_items_staff_manage" on public.pos_sale_items;
create policy "pos_sale_items_staff_manage" on public.pos_sale_items for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());

drop policy if exists "inventory_movements_staff_manage" on public.inventory_movements;
create policy "inventory_movements_staff_manage" on public.inventory_movements for all to authenticated using (public.is_staff_or_admin()) with check (public.is_staff_or_admin());
