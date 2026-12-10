# Quick Start

## Requirements

- Node.js 18 or newer
- npm

## Install

```bash
npm install
```

## Configure

```bash
cp .env.example .env
```

Set at least:

```env
PORT=5001
JWT_SECRET_KEY=change-this-in-local-dev
```

## Run

```bash
npm start
```

## Access

- Swagger UI: `http://localhost:5001/docs`
- OpenAPI JSON: `http://localhost:5001/apispec_1.json`

## Seeded local admin

Before the first start, set `SEED_ADMIN_ENABLED=true` in `.env` and fill in `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` if you need a local demo admin. The password must have at least 12 characters and at most 72 bytes. After the first successful login, set `SEED_ADMIN_ENABLED=false` and clear `SEED_ADMIN_PASSWORD`.
