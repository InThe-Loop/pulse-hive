# Local development

## Prerequisites

- Docker Desktop or Docker Engine with Docker Compose
- Node.js and pnpm
- pnpm 11 recommended for the workspace root

The repository is one pnpm workspace across `apps/*`, `packages/*` and `services/*`. Component-local lockfiles have been removed; use the root `pnpm-lock.yaml` and pnpm workspace commands.

## Start the Compose stack

```bash
cp .env.example .env
docker compose up --build
```

Local published ports:

| Component | Address |
| --- | --- |
| PulseHive storefront | http://localhost:3000 |
| PulseHive admin | http://localhost:3001 |
| Leedie commerce workspace | http://localhost:3002 |
| Leedie marketing site | http://localhost:3003 |
| Gateway/Auth/Orders/DB/Events | http://localhost:4000 / 4001 / 4002 / 4003 / 5000 |
| WhatsApp | http://localhost:4004 |
| PostgreSQL | localhost:5432 |
| RabbitMQ management | http://localhost:15672 |

For source watch:

```bash
docker compose up --build --watch
```

## Run the Leedie applications directly

```bash
pnpm install
pnpm --filter @leedie/site dev
pnpm --filter @leedie/app dev
```

The Leedie applications use the pnpm workspace and do not require the backend services for their current browser-local UI implementations.

## Run PulseHive components directly

Run a workspace package directly:

```bash
pnpm install
pnpm --filter @pulsehive/api-gateway start:dev
```

Use `pnpm build` for Nest applications and `pnpm dev`/`pnpm build` for Next.js applications. Browser processes use published host URLs such as `http://localhost:4000`; container processes use Compose service names.

## Database workflow

The canonical Prisma schema is `services/db/prisma/schema.prisma`.

```bash
pnpm install
pnpm --filter @pulsehive/db prisma:generate
pnpm --filter @pulsehive/db prisma:migrate:dev
```

Available scripts include `prisma:migrate`, `prisma:studio`, `prisma:seed`, and `products:import:glowavee`.

Compose deploys migrations in the DB container's startup script. PostgreSQL data persists in the `postgres_data` volume unless the volume is removed.

## Validation status

- No root test command exists.
- No unified CI test matrix is checked in.
- `package.json` files provide builds and app lint scripts.
- Nest package build scripts are the primary source-level validation for backend changes.
- Documentation-only changes should at minimum pass `git diff --check` and Markdown link review.

Run the smallest relevant command for a change:

```bash
pnpm --filter @leedie/app build
pnpm --filter @leedie/site build
docker compose config
```

For backend changes, run `pnpm build` in the affected service and build any dependent application or container.

## Troubleshooting

- Recreate `.env` from `.env.example`; Compose does not read `.env.example` directly.
- Inside containers use service names (`postgres`, `db`, `rabbitmq`) rather than `localhost`.
- Ozow variables are present in `.env.example` but are not passed to the Compose `glowavee-web` service.
- WhatsApp variables must be configured before channel connection or webhook testing.
- The Leedie app uses browser-local frontend state and currently has no service health dependency.
- Replace placeholder secrets before any non-local use.
