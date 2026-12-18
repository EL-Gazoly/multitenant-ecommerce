# funroad — multi-tenant e-commerce

A marketplace where creators open their own storefront and sell digital products.
Built with Next.js 16 (App Router), Payload CMS 3 (multi-tenant plugin), tRPC, Tailwind CSS 4, shadcn/ui, Stripe Connect and Neon Postgres.

## Setup

```bash
bun install
```

Create `.env` with:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection string |
| `DATABASE_URL_UNPOOLED` | Neon direct connection string (used by migrations) |
| `PAYLOAD_SECRET` | Payload auth secret |
| `NEXT_PUBLIC_APP_URL` | App URL (e.g. `http://localhost:3000`) |
| `NEXT_PUBLIC_API_URL` | Public API base URL |
| `NEXT_PUBLIC_ROOT_DOMAIN` | Root domain for tenant subdomains |
| `NEXT_PUBLIC_SUBDOMAIN_ROUTING_ENABLED` | In development, `true` serves stores at `/tenants/<slug>` (use this on localhost). In production, stores use `<slug>.<root domain>` |
| `STRIPE_SECRET_KEY` | Stripe API key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |

## Scripts

```bash
bun dev                 # start the dev server
bun run db:fresh        # run migrations from scratch
bun run db:seed         # seed categories and demo data
bun run generate        # regenerate payload-types.ts
bun run stripe:webhook:dev   # forward Stripe webhooks locally
```

## Structure

- `app/` — routes: marketing pages, auth, tenant storefronts, library, Payload admin and API
- `modules/` — feature modules (auth, products, checkout, library, reviews, tenants) with tRPC procedures and UI
- `collections/` — Payload collections
- `migrations/` — database migrations
