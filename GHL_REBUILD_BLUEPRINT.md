# VAINE Aesthetics & Spa

## GHL Rebuild Blueprint

This document translates the current Next.js site into a GoHighLevel-friendly structure for rebuilding inside a subaccount using `Sites` and `Funnels`.

References used:
- [HighLevel Websites Overview](https://help.gohighlevel.com/support/solutions/articles/155000001633-websites-overview)
- [Import feature limitations](https://help.gohighlevel.com/en/support/solutions/articles/48001209319)

## Recommended GHL structure

Use both:

1. `Website`
- For the main brand presence and navigation
- Pages:
  - Home
  - Services
  - Promos
  - About
  - Gallery
  - Contact
  - Booking

2. `Funnels`
- For paid traffic or promo-specific campaigns
- Recommended funnels:
  - Promo Inquiry Funnel
  - Booking Funnel
  - Doctor Procedure Funnel

## Global Brand Setup in GHL

### Colors
- Background: `#f8f8f8`
- Light neutral: `#c3b6b2`
- Muted taupe: `#90837f`
- Primary accent: `#976d59`
- Soft nude: `#d7b192`
- Deep brown: `#6e544a`
- Dark accent: `#593926`

### Typography
- Heading style: elegant serif, closest available inside GHL
- Body style: clean geometric sans
- If available in your GHL plan, upload custom fonts; otherwise use a close serif + sans pairing

### Global UI rules
- Use wide section padding
- Keep backgrounds mostly soft beige, white, and warm neutral
- Rounded containers and cards
- Gentle shadows only
- Avoid crowded rows with too many small elements

## Site Navigation

Primary nav:
- Home
- Services
- Promos
- About
- Gallery
- Contact
- Booking

Header CTA:
- `Book Now`
- `Message Us`

Mobile sticky CTA:
- `Message Us`
- `Book Now`

## Home Page Builder Map

Create these sections in order:

1. Announcement bar
- Text: `✨ Limited Promos Available — Book Your Glow Today`
- Full-width thin strip

2. Hero section
- Two-column desktop layout
- Left:
  - Eyebrow: `Premium Aesthetic Clinic + Spa`
  - H1: `Elevate Your Glow at Vaine Aesthetics & Spa`
  - Supporting text
  - Buttons:
    - `Book Appointment`
    - `Message Us`
- Right:
  - Use real team image
  - Overlay promo card for `Full Face Botox`

3. Trust section
- 3 cards
- Items:
  - Hygiene First
  - Certified Treatments
  - Personalized Care

4. Featured services section
- Use 6 cards max for homepage
- Recommended:
  - Korean Facial
  - Pico Bright Laser
  - RF Microneedling PRP
  - RF & Cavitation
  - Ultrformer HIFU
  - Lash Lift or Brow Lamination

5. Promo section
- 4 promo cards
- Include crossed-out regular price and highlighted promo price
- Strong CTA beneath cards

6. Results preview
- Keep compliant wording:
  - `Results may vary`
- Use elegant visual blocks, not aggressive claims

7. Testimonials
- 3 testimonial cards

8. Booking process
- 3-step horizontal card section:
  - Choose Service
  - Select Schedule
  - Confirm Booking

9. FAQ
- Accordion block

10. General inquiry section
- Embedded GHL form or native GHL form element

11. Final CTA
- Headline: `Ready to Glow?`
- Buttons:
  - `Book Your Visit`
  - `Chat With Us`

## Services Page Builder Map

This page should have two layers:

1. Featured service categories near the top
- Use cards for high-conversion browsing

2. Full 2026 menu below
- Use accordion sections or stacked content blocks
- GHL tables are usually clunky, so prefer:
  - One section per category
  - Repeater rows or columns for service + price + package

Recommended top category blocks:
- Facials
- SPMU
- Laser
- Skin Rejuvenation
- Body & Slimming
- Wellness
- Spa & Beauty
- Hair
- Doctor’s Procedure

Recommended menu sections to build:
- Facial Services
- SPMU
- SPMU Packages
- Soprano Diode
- Skin Rejuvenation
- Ultraformer HIFU
- Exilift
- RF & Cavitation
- Pico Bright Laser
- Other Services
- Carbon Laser Facial Peel
- Hand & Foot Care
- Japan Nail Extension
- Japan Nail Extension Add-ons
- Lash
- Extensions
- Brows
- Waxing
- Waxing Add-ons
- Massage & Wellness
- Massage & Wellness Add-ons
- Hair Services
- Regular Rebond
- Loreal Xtenso
- Freelance Services
- Color and Foils
- Hair Treatments
- Protein Straight Bond
- Perming
- Drip Services
- Drip Services Package (10+2)
- Drip Descriptions

## Promos Page Builder Map

Recommended layout:

1. Page hero
- Headline
- Short urgency-driven copy

2. Promo card grid
- Show:
  - PRP
  - Lip Fillers
  - Full Face Botox
  - HIKO Threads
  - Rejuran

3. Urgency CTA strip
- `Limited slots only`
- Buttons:
  - `Book Promo Slot`
  - `Message for Promo Inquiry`

4. Doctor’s procedure pricing sections
- Build as stacked pricing sections
- Recommended subsections:
  - Doctor’s Procedure Promo List
  - Vaine Slim / Skinpen / Bi-Dens / Exo-Skin
  - Additional Treatments

5. Promo inquiry form
- Native GHL form at page bottom

## About Page Builder Map

Recommended sections:

1. Intro split section
- Left: brand story copy
- Right: founder portrait

2. Three value cards
- Soft Luxury
- Professional Trust
- Personalized Care

3. Team section
- Large team image
- Supporting copy about the clinic team

4. Brand positioning section
- Why VAINE feels premium, trustworthy, and bookable

## Gallery Page Builder Map

Recommended sections:

1. Intro heading

2. 4-image brand gallery grid
- Use soft-luxury, skincare, spa, or editorial visuals
- Keep the best real VAINE photos for founder/team trust sections
- Use more polished visual assets here so the page feels curated

3. Results preview section
- Two side-by-side visual blocks
- Caption each with compliant language

## Contact Page Builder Map

Recommended sections:

1. Contact heading and intro

2. Contact details cards
- Address: `Alina Hotel, Ground Floor, San Jose District, Pagadian City`
- Phone: `0910 688 1601`
- Email: `vaineaesthetics63@gmail.com`
- Instagram: `@vaineph`
- Payments: `GCash, Visa, Bank Transfer`

3. CTA buttons
- `Book Appointment`
- `Message Us`

4. Contact form
- GHL native form

5. Map / location block
- Static map image or embedded map if available

## Booking Page Builder Map

Recommended structure:

1. Intro + booking steps

2. GHL calendar section
- Embed calendar directly if possible
- If not, use a button to open booking flow

3. Booking request form fallback
- Use GHL form

4. Support CTA
- `Prefer to message us?`

## Suggested GHL Form Setup

Create these forms in GHL:

1. General Inquiry Form
- Full Name
- Mobile Number
- Email
- Service Interest
- Promo Interest
- Message
- Hidden fields:
  - Source
  - Page Origin
  - Campaign
  - Pipeline Stage

2. Booking Request Form
- Full Name
- Mobile Number
- Email
- Selected Service
- Preferred Date
- Preferred Time
- Notes
- Hidden fields:
  - Source
  - Page Origin
  - Pipeline Stage = `Consultation Booked`

3. Promo Inquiry Form
- Full Name
- Mobile Number
- Email
- Promo Interest
- Service Interest
- Message
- Hidden fields:
  - Source
  - Page Origin
  - Pipeline Stage = `New Lead`

4. Contact Form
- Full Name
- Mobile Number
- Email
- Message
- Hidden fields:
  - Source
  - Page Origin
  - Pipeline Stage = `New Inquiry`

## Suggested GHL Pipelines

Create this opportunity pipeline:
- New Lead
- New Inquiry
- Consultation Booked
- Appointment Confirmed
- Arrived / Checked In
- Procedure Done
- Follow-Up Needed
- Repeat Client
- No Show / Cancelled

## Suggested Tags

Service tags:
- Interest: Facial
- Interest: Laser
- Interest: Slimming
- Interest: Botox
- Interest: Fillers
- Interest: IV Drip
- Interest: Brows
- Interest: Lashes
- Interest: Hair
- Interest: Spa

Promo tags:
- Promo: PRP
- Promo: Rejuran
- Promo: Lip Fillers
- Promo: Full Face Botox

Source tags:
- Source: Website
- Source: Booking Page
- Source: Promo Page
- Source: Homepage CTA
- Source: Messenger CTA

## Image Strategy for GHL

Use real images for:
- Hero trust block
- Founder section
- Team section

Use curated stock-style visuals for:
- Gallery cards
- Service atmosphere blocks
- Skincare/product mood sections

Why:
- Real images build trust
- Curated stock keeps the site cleaner and more editorial
- This avoids making every section feel like a raw social album

## Recommended GHL Page Order to Build First

Build in this order:

1. Booking
- highest operational value

2. Home
- highest first-impression value

3. Promos
- highest conversion value

4. Services
- biggest content job

5. Contact

6. About

7. Gallery

## Practical GHL Builder Notes

- Use one saved section for the sticky CTA strip if your theme supports it
- Use saved rows for promo cards and service cards
- Use global header and footer where possible
- Keep large tables split into multiple sections because long dense tables feel heavy inside GHL
- For mobile, stack every complex 3-column row into single-column sections

## What not to expect from GHL

- It will not be a 1:1 code conversion from Next.js
- Complex animations should be simplified
- Large service tables may need manual section building
- Expect a design approximation, not pixel-perfect parity

## Best rebuild strategy

If building fully in GHL:
- Recreate the layout style and hierarchy
- Prioritize CTA placement, forms, and booking flow
- Simplify visual effects
- Keep the strongest trust-building imagery and the full menu accuracy

If needed, use funnels for:
- doctor procedure promos
- seasonal campaigns
- ad landing pages
- short booking-focused pages
