# UFH – Unlimited Fun Is Here

Website, slot booking and admin console for the UFH trampoline park, Kovvada, Annavaram, Bhimavaram.

## Stack
- Static front end (HTML, CSS, vanilla JS, Three.js for the 3D park) hosted on Vercel
- Supabase (Postgres, Row Level Security, Auth) for bookings, settings and staff login

## Structure
- `index.html`, `styles.css` – page shell and styling
- `config.js` – public Supabase URL and anon key
- `core.js` – helpers, pricing and capacity engine
- `scene3d.js` – interactive 3D trampoline park
- `site.js` – customer site, booking flow, chat bot
- `admin.js` – admin console (`/#admin`)
- `boot.js` – data loading, routing, polling
- `supabase/migrations/` – database schema, policies and server-side booking functions

## Notes
- Prices, capacity, hours, Happy Hours and offers are edited in the admin Settings.
- Admin access uses the staff accounts in the Supabase `staff` table (role `admin` can change settings).
- Payment is collected by the team on WhatsApp; staff confirm each booking in the admin console. Customers can check status with their booking ID.
- Discount rules (admin → Discount rules) give a percentage off playtime per person for Guests, Basic members or Premium members; each person is priced separately.
- Website banners are uploaded in admin → Banners and shown on the home page or in the Offers section.
- Coupon codes (admin → Coupons) give a percentage off 1-hour and 2-hour playtime only; they do not stack with Happy Hours (the higher discount applies).
