# Marketplace Aggregator - Next.js Starter

This is a production-ready starter for an affiliate / multi-source marketplace built with Next.js.

## What is included
- Next.js frontend pages (storefront, admin)
- API route stubs:
  - /api/proxy/amazon -> signed request example (requires keys)
  - /api/checkout/sslcommerz -> sandbox checkout stub
  - /api/sync/run -> product sync stub (protected by CRON_SECRET_KEY)
  - /api/admin/* -> simple auth + product CRUD examples
- Seed scripts to create an admin user and sample products
- `vercel.json` + GitHub Actions example

## Quick deploy
1. Unzip and push to GitHub or import the ZIP into Vercel.
2. Set environment variables in Vercel (see `.env.example`).
3. Deploy.

## Environment variables (.env)
See `.env.example` for required variables.

## Notes
- For production use a managed Postgres (Supabase/Neon) and replace simple SQLite logic.
- Amazon and SSLCOMMERZ require real credentials to fully work.
