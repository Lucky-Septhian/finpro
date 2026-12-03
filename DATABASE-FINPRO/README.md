# Smart Medicine deployment

The Vercel project root is `DATABASE-FINPRO` in this repository. It serves the Vite frontend and the server-side functions in `api/`.

## Supabase setup

1. Create a Supabase project.
2. Open the project's SQL Editor and run [`supabase/schema.sql`](./supabase/schema.sql).
3. Keep the existing [`Database.sql`](../Database.sql) for the original MySQL database. It is not the Supabase schema.

The schema creates the medicine catalog, customer orders and order items, plus PostgreSQL functions that atomically reserve inventory during checkout and apply admin stock changes. Medicine creation, editing, and soft deletion use `/api/medicines`; restocks and in-person sales use the `adjust_medicine_stock` function. A restock can include a new `expiry_date`, which is updated atomically with the stock. Re-run the schema after updating an existing project to add the `medicines.active` soft-delete column, update the stock function, and keep order items' medicine-category snapshots for historical reports.

## Local development

1. Copy `.env.example` to `.env.local` and set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`, and a strong admin username and password.
2. Run `npm install`.
3. Run `npm run dev`. The local server starts Vite and routes `/api/*` requests through the same function handlers used on Vercel. Use `npm run dev:vite` only for frontend-only work; API calls will not work in that mode.

Never commit `.env` or expose the Supabase service-role key in browser code or a `VITE_*` variable. The service-role key bypasses Row Level Security and is used only by Vercel Functions.
Customers can register with their name, username, email, and password from the login screen. Supabase Auth manages customer credentials; if email confirmation is enabled in Supabase, customers must verify their email before logging in. New accounts are always assigned the `customer` role. They can sign in with their email or username.
Customers can edit their full name and username from Settings → Edit Profile. Their login email is shown but cannot be changed there.
For local testing only, set `SUPABASE_AUTO_CONFIRM_EMAIL=true` in `.env.local` to create already-confirmed accounts without sending verification emails. This option is restricted to development mode and is ignored in production. Leave it `false` in deployment.

## Vercel deployment

1. Import the repository and set Root Directory to `DATABASE-FINPRO`.
2. Add every variable from `.env.example` in Vercel's project environment settings. Use a randomly generated `SESSION_SECRET` with at least 32 characters and a strong, unique admin password.
3. Deploy. The build command is `npm run build`; Vercel detects the `api/` serverless functions automatically.
4. Check `https://<your-domain>/api/health` to verify the database connection.

Customer checkout creates an unpaid order and reduces stock in one database transaction. The customer can report payment from the “Pembayaran Belum Lunas” page; an admin can confirm or reject a reported payment in the “Pembayaran” page. Rejected customers see the rejection status and can submit a new payment confirmation after paying again. The “Pengiriman” admin page lists paid and Cash/COD orders with their preparation items; admins update delivery status and optionally record a tracking number, which appears in the customer purchase history. Re-run `supabase/schema.sql` on existing projects to add the rejected payment status and tracking-number column. QRIS displays the user-provided scannable code for merchant “TOKO KADO BABYKU”; confirm the merchant name before paying. Bank account and e-wallet VA references remain demo-only and are not real payment credentials. Payment and shipping statuses are tracked manually; there is no payment gateway or live courier integration.

Brand assets: the [DANA logo](https://commons.wikimedia.org/wiki/File:Dana_logo.png) is CC0; the [OVO logo](https://commons.wikimedia.org/wiki/File:Logo_ovo_purple.svg) is CC BY-SA 4.0.

The admin Reports page combines local admin sales with customer orders from Supabase. It refreshes when opened and has a manual reload button; unpaid customer orders remain visible in the history and pending summary, while revenue and profit only include paid orders.

Admin authentication uses the private environment credentials. Customer accounts are individual Supabase Auth users, with their name and customer role stored in `public.profiles`.

Checkout address suggestions use the public Photon API with OpenStreetMap data and require no API key. Partial address searches are sent to Photon; customers can always enter an address manually. The checkout UI links to OpenStreetMap contributor attribution.
