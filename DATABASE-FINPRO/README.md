# Smart Medicine deployment

The Vercel project root is `DATABASE-FINPRO` in this repository. It serves the Vite frontend and the server-side functions in `api/`.

## Supabase setup

1. Create a Supabase project.
2. Open the project's SQL Editor and run [`supabase/schema.sql`](./supabase/schema.sql).
3. Keep the existing [`Database.sql`](../Database.sql) for the original MySQL database. It is not the Supabase schema.

The schema creates the medicine catalog, customer orders and order items, plus PostgreSQL functions that atomically reserve inventory during checkout and apply admin stock changes.

## Local development

1. Copy `.env.example` to `.env.local` and set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`, and strong, private account usernames and passwords.
2. Run `npm install`.
3. Run `npm run dev`. The local server starts Vite and routes `/api/*` requests through the same function handlers used on Vercel. Use `npm run dev:vite` only for frontend-only work; API calls will not work in that mode.

Never commit `.env` or expose the Supabase service-role key in browser code or a `VITE_*` variable. The service-role key bypasses Row Level Security and is used only by Vercel Functions.

## Vercel deployment

1. Import the repository and set Root Directory to `DATABASE-FINPRO`.
2. Add every variable from `.env.example` in Vercel's project environment settings. Use a randomly generated `SESSION_SECRET` with at least 32 characters and strong, unique account passwords.
3. Deploy. The build command is `npm run build`; Vercel detects the `api/` serverless functions automatically.
4. Check `https://<your-domain>/api/health` to verify the database connection.

Customer checkout creates an unpaid order and reduces stock in one database transaction. The customer can report payment from the “Pembayaran Belum Lunas” page; an admin must confirm it in the “Pembayaran” page. This is manual payment status tracking, not a payment gateway. No account number or QR code is configured.

Authentication currently uses one admin credential and one shared customer credential from environment variables; it does not create individual customer accounts.

Checkout address suggestions use the public Photon API with OpenStreetMap data and require no API key. Partial address searches are sent to Photon; customers can always enter an address manually. The checkout UI links to OpenStreetMap contributor attribution.
