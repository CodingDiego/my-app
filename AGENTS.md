# my-app

Guide for coding agents working in this repo.

## Stack

- Shape: Turborepo
- Framework: Next.js
- Package manager: bun
- Lint / format: Biome
- Unit tests: Vitest
- E2E tests: None
- Database: Postgres + Drizzle
- Auth: None
- API layer: tRPC
- Deploy: Cloudflare (auto-deploy)

## Layout

- `apps/web`: web. Server code in `apps/web/src/server`; every `/api/*` request goes through `handler.ts`.

## Commands

- Install: `bun install`
- Dev: `bun run dev`
- lint: `bun run lint`
- format: `bun run format`
- build: `bun run build`
- typecheck: `bun run typecheck`
- test: `bun run test`

## Rules

- Use bun for every install and script; don't mix package managers.
- Run lint, typecheck and tests before you finish a change.
- Add env vars to `.env.example` and to the schema in `env.ts`; never commit `.env`.
- New API features go in `modules/<feature>/` following ARCHITECTURE.md.
