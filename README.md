# Vaine Booking & Clinic Management App

Production-ready Next.js app for **Vaine Aesthetics & Beauty Lounge** / **Vaine Aesthetics & Spa** in Pagadian City, Philippines.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI components
- Supabase for database, auth, and storage-ready architecture
- PostgreSQL
- React Hook Form
- Zod
- Server Actions
- Vercel deployment-ready

## Built Features

### Public website

- Luxury homepage with hero, featured services, why choose Vaine, promos, gallery placeholders, testimonials placeholders, booking CTA, and contact details
- Full services catalog page
- Service category pages for all required categories
- Guided multi-step booking flow
- Booking confirmation page
- Contact and lead capture page

### Admin dashboard

- Protected admin shell with login flow
- Overview metrics
- Appointments page with list and calendar-style views
- Clients list and profile pages
- Leads management
- Services management
- Staff management
- Treatment records management
- POS checkout module
- Inventory tracking and stock adjustment module
- Reports dashboard with charts
- Settings page with integration status and roadmap

### Data and backend

- Supabase SQL migrations with RLS
- Seed file with the Vaine 2026 menu
- Supabase auth-ready role model for `admin` and `staff`
- Public booking that does not require login
- Local-first booking and lead save flow
- POS sales, stock movements, and inventory records
- GoHighLevel integration-ready service module

## Project Structure

- [app](/Users/khominie/Documents/New project/app:1)
- [components](/Users/khominie/Documents/New project/components:1)
- [lib](/Users/khominie/Documents/New project/lib:1)
- [supabase/migrations/202604240001_initial_vaine_app.sql](/Users/khominie/Documents/New project/supabase/migrations/202604240001_initial_vaine_app.sql:1)
- [supabase/migrations/202604240002_pos_inventory.sql](/Users/khominie/Documents/New project/supabase/migrations/202604240002_pos_inventory.sql:1)
- [supabase/seed.sql](/Users/khominie/Documents/New project/supabase/seed.sql:1)
- [docs/vercel-deployment.md](/Users/khominie/Documents/New project/docs/vercel-deployment.md:1)
- [docs/supabase-setup.md](/Users/khominie/Documents/New project/docs/supabase-setup.md:1)
- [docs/gohighlevel-integration.md](/Users/khominie/Documents/New project/docs/gohighlevel-integration.md:1)

## Local Setup

1. Install dependencies.

```bash
npm install
```

2. Create `.env.local` from [.env.example](/Users/khominie/Documents/New project/.env.example:1).

3. Apply the Supabase migration and seed files.

4. Start development.

```bash
npm run dev
```

## Demo Mode

If Supabase is not configured, the app still renders a useful demo:

- Public marketing pages work
- Booking flow works in demo mode
- Admin dashboard loads with demo data

For real persistence, authentication, and CRUD backed by PostgreSQL, Supabase environment variables are required.

## Deliverables Included

- Full codebase
- Supabase SQL migrations
- Supabase seed file
- `.env.example`
- README
- Vercel deployment guide
- Supabase setup guide
- GoHighLevel integration notes

## Future Improvements

- TODO: Online payments
- TODO: Membership packages
- TODO: Loyalty points
- TODO: SMS reminders
- TODO: Email reminders
- TODO: AI booking assistant
- TODO: Package session tracking
- TODO: Consent forms
- TODO: Digital waivers
- TODO: Client portal
- TODO: Before/after image gallery
- TODO: Staff commission reports
