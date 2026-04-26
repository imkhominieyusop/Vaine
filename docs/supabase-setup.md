# Supabase Setup Guide

## 1. Create a Supabase project

Create a new Supabase project for `Vaine Booking & Clinic Management App`.

## 2. Apply database files

Run:

1. [supabase/migrations/202604240001_initial_vaine_app.sql](/Users/khominie/Documents/New project/supabase/migrations/202604240001_initial_vaine_app.sql:1)
2. [supabase/migrations/202604240002_pos_inventory.sql](/Users/khominie/Documents/New project/supabase/migrations/202604240002_pos_inventory.sql:1)
3. [supabase/seed.sql](/Users/khominie/Documents/New project/supabase/seed.sql:1)

If you already ran the original clinic migration before POS and inventory were added, run only migration `202604240002_pos_inventory.sql`, then optionally re-run the seed file if you want the starter inventory SKUs.

This creates:

- `profiles`
- `clients`
- `services`
- `service_categories`
- `service_packages`
- `staff`
- `staff_services`
- `staff_availability`
- `appointments`
- `leads`
- `treatment_records`
- `treatment_images`
- `payments`
- `activity_logs`
- `inventory_items`
- `inventory_movements`
- `pos_sales`
- `pos_sale_items`

## 3. Configure authentication

Use Supabase Auth email/password sign-in.

Create an admin user, then create a matching `profiles` row:

```sql
insert into public.profiles (id, full_name, email, role)
values ('AUTH_USER_ID_HERE', 'Clinic Admin', 'admin@example.com', 'admin');
```

## 4. Add environment variables

Copy values into [.env.example](/Users/khominie/Documents/New project/.env.example:1) and create a local `.env.local`.

Required for local development:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## 5. Row Level Security behavior

- Public users can read active categories, services, packages, staff, and availability.
- Public users can insert `clients`, `appointments`, and `leads`.
- Authenticated staff/admin users can manage clinic records.
- Authenticated staff/admin users exclusively manage `inventory_items`, `inventory_movements`, `pos_sales`, and `pos_sale_items`.

## 6. Storage note

`treatment_images` is ready for Supabase Storage-backed URLs, but storage buckets and upload policies still need to be configured when the clinic is ready to accept uploads.
