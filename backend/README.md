Backend (Express + PostgreSQL)

Quickstart

1) Copy `.env.sample` to `.env` and set `DATABASE_URL`.

2) Install deps and run:

   npm install
   npm start

Endpoints

- GET /api/health
  Returns `{ ok: true, db: true|false }`.

- GET /api/hello
  Runs `SELECT NOW()` to verify DB connectivity and returns:
  `{ message: "Hello from Express + PostgreSQL!", now: "<timestamp>" }`

Notes

- CORS is enabled for all origins to simplify local frontend usage.
- Uses `pg` Pool with `DATABASE_URL` from `.env`.
