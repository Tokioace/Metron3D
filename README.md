## Metron3D (Next.js 14, TypeScript, Tailwind)

### Environment setup (.env.local)
Add the following keys in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key (public)
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key (server only)
- `SUPABASE_PHOTOS_BUCKET`: Name of the photos bucket (default `photos`)
- `SUPABASE_DELIVERABLES_BUCKET`: Name of the deliverables bucket (default `deliverables`)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Webhook signing secret from the Stripe Dashboard
- `NEXT_PUBLIC_APP_URL`: Base URL of your app (e.g. `http://localhost:3000`)

### Supabase setup (schema)
See `supabase/schema.sql` for a minimal schema and policies. Create two Storage buckets: `photos` (private) and `deliverables` (private). The server uses the service role to create signed upload/download URLs.

### Scripts
- `npm run dev` – start dev server
- `npm run build` – build
- `npm run start` – start production

