# ecommerce-api

E-commerce payment processing service which is built on Express and the AcmePay SDK.

## Stack

- Node.js 20+ / TypeScript
- Express for the HTTP layer
- `@acmepay/sdk` for payment processing
- Redis for idempotency keys and rate limiting
- OpenAI for transaction risk summaries

## Getting started

```bash
npm install
cp .env.example .env   # fill in ACMEPAY_API_KEY, OPENAI_API_KEY, REDIS_URL
npm run dev
```

The server listens on `PORT` (default `3000`) and exposes:

- `POST /charges` — create a payment charge via AcmePay
- `GET  /charges/:id` — retrieve a charge
- `GET  /healthz` — liveness probe

## Dependency monitoring

This repository is monitored by [Perry](https://perry.dev). If a provider we
depend on changes their Terms of Service, pricing, or rate limits, Perry opens
an issue here so we can review the impact.

The workflow lives at `.github/workflows/perry.yml`. The Perry Action runs
entirely inside GitHub Actions — our dependency list is never transmitted
externally.
