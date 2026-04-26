# Vercel Deployment Guide

## 1. Create the Vercel project

1. Push the app to a Git provider.
2. Import the repository into Vercel.
3. Keep the framework preset as `Next.js`.

## 2. Add environment variables

Set these in Vercel Project Settings:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GHL_API_KEY`
- `GHL_LOCATION_ID`
- `GHL_CALENDAR_ID`
- `GHL_PIPELINE_ID`

Only the Supabase variables are required for production persistence and auth.
GoHighLevel variables are optional and only enable external sync.

## 3. Prepare Supabase

1. Run the migration in [supabase/migrations/202604240001_initial_vaine_app.sql](/Users/khominie/Documents/New project/supabase/migrations/202604240001_initial_vaine_app.sql:1).
2. Run the seed in [supabase/seed.sql](/Users/khominie/Documents/New project/supabase/seed.sql:1).
3. Create at least one authenticated user in Supabase Auth.
4. Insert a matching `profiles` row with role `admin`.

## 4. Deploy

1. Trigger the first Vercel deployment.
2. Open `/auth/login` and sign in with the admin account you created in Supabase.
3. Verify `/admin`, `/booking`, and `/services`.

## 5. Post-deploy checks

- Confirm public booking creates `clients`, `appointments`, and `leads`.
- Confirm admin pages load with authenticated access.
- If GHL credentials are configured, confirm local saves still succeed when external sync is unavailable.
