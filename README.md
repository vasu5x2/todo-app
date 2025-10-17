Hello World – React + Express + PostgreSQL

This is a very simple, clean full‑stack “Hello World” app for interview/live‑coding:

- Frontend: React (via CDN, no build step)
- Backend: Node.js + Express
- Database: PostgreSQL (via `pg`)

It’s intentionally small and easy to explain. The backend exposes a couple of routes and verifies a real DB connection. The frontend calls the backend and displays the response.

Prerequisites

- Node.js 18+ and npm
- PostgreSQL 13+ running locally or accessible via connection string
- Internet access (for the React CDN in the frontend)

Backend: Setup & Run

1) Create a Postgres database (example):
   - macOS Homebrew: `createdb helloworld`
   - Or via psql: `psql -U postgres -c "CREATE DATABASE helloworld;"`

2) Configure environment:
   - Copy `backend/.env.sample` to `backend/.env`
   - Update `DATABASE_URL` to match your local Postgres (example below).

3) Install and start the server:
   - `cd backend`
   - `npm install`
   - `npm start`

   Server listens on `http://localhost:4000`.

4) Test endpoints:
   - Health: `GET http://localhost:4000/api/health` → `{ ok: true, db: true }`
   - Hello: `GET http://localhost:4000/api/hello` → returns a message and DB time

Frontend: Run (React + Vite)

- `cd frontend && npm install`
- Start dev server: `npm start` (alias for `vite`) or `npm run dev`
- Open the URL shown in the terminal (defaults to `http://localhost:5173`)
- Configure API base (optional): copy `.env.example` to `.env` and set `VITE_API_URL` (default is `http://localhost:4000`).

Usage Notes

- The frontend expects the backend at `http://localhost:4000` by default; change via `frontend/.env` using `VITE_API_URL`.
- CORS is already handled in the backend (simple middleware, no package needed).
- The frontend uses Vite + React with hot reload for a smooth dev experience.

Environment Examples

- `.env` example for local Postgres:
  `DATABASE_URL=postgres://postgres:postgres@localhost:5432/helloworld`

What It Demonstrates

- Minimal React UI rendering and a simple fetch call
- Express server with clean routes and JSON responses
- Real PostgreSQL connection and a simple query (`SELECT NOW()`) to prove it works
