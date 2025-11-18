# Environment variables to add in Vercel

Required:
- JWT_SECRET
- ADMIN_EMAIL
- ADMIN_PASSWORD
- DATABASE_FILE (use a path like ./data/database.sqlite for dev; use a managed DATABASE_URL for prod)
- SITE_URL (https://your-vercel-domain)
- CRON_SECRET_KEY

Optional:
- AMAZON_ACCESS_KEY
- AMAZON_SECRET_KEY
- AMAZON_ASSOCIATE_TAG
- SSLCOMMERZ_STORE_ID
- SSLCOMMERZ_STORE_PASS
- SSLCOMMERZ_SANDBOX (1 for sandbox)
