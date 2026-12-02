# Shobha Computer Care — Backend

Quick setup for the auth API used by the frontend.

1. Copy `.env.example` to `.env` and fill values (MONGO_URI, JWT_SECRET)
2. Install dependencies:

```bash
cd backend
npm install
```

3. Run in development:

```bash
npm run dev
```

Endpoints:

- `POST /api/auth/register` — body: `{ name?, email, password }`
- `POST /api/auth/login` — body: `{ email, password }`
