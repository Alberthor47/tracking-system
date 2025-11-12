# GHW Status System — MVP

This repository contains the plan and minimal infrastructure for the order tracking system (3D printing virtual ticket).

Repository purpose
- Keep the implementation plan in `instructions.md`.
- Hold a monorepo structure with `frontend/` and `backend/` projects.

Phase 0 — what's included
- `docker-compose.yml` with basic services (frontend, backend, mongo).
- `README.md` (this file).
- `frontend/` and `backend/` contain `README.md` with instructions to bootstrap each app.
- `.env.example` with suggested environment variables.

Quick start (local MVP)
1. Copy the example env file and edit with real values:

```bash
cp .env.example .env
```

2. Initialize the projects (follow the steps in `frontend/README.md` and `backend/README.md`).

3. Bring up the containers with Docker Compose (from the repo root):

```bash
docker compose up --build
```

Notes
- This scaffold is intentionally minimal. Next steps: flesh out the backend (NestJS + GraphQL + Mongoose) and frontend (Next.js + TypeScript + Tailwind).