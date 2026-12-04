# PulseHive

PulseHive is a multi-application commerce and operations monorepo. The repository combines the PulseHive storefront/admin/backend stack with the Leedie marketing site and interactive commerce workspace.

This root README is the project overview. Detailed code-based documentation is in [`docs/`](docs/architecture.md).

## Repository map

| Path | Responsibility |
| --- | --- |
| [`apps/leedie-app/`](docs/apps.md) | Next.js Leedie commerce workspace UI |
| [`apps/leedie-site/`](docs/apps.md) | Next.js Leedie public marketing and legal site |
| [`apps/pulsehive-glowavee/`](docs/apps.md) | PulseHive Next.js storefront, catalogue and checkout routes |
| [`apps/pulsehive-admin/`](docs/apps.md) | PulseHive Next.js tenant administration portal |
| [`packages/`](docs/apps.md) | Shared Leedie support chat and avatar components |
| [`services/api/`](docs/services.md) | HTTP gateway, JWT validation and tenant-scoped routing |
| [`services/auth/`](docs/services.md) | Business-user authentication, invitations, email verification and customer OTP |
| [`services/orders/`](docs/services.md) | Order and payment queries, checkout persistence and fulfilment lifecycle |
| [`services/db/`](docs/data-model.md) | PostgreSQL/Prisma persistence, tenant access, identity, customer and product APIs |
| [`services/events/`](docs/services.md) | RabbitMQ event publisher |
| [`services/whatsapp/`](docs/services.md) | Meta WhatsApp channels, webhook ingestion, conversations and message delivery |
| [`docker-compose.yml`](docs/docker.md) | Local development stack for infrastructure, backend services and selected web apps |
| [`Dockerfile.workspace`](docs/docker.md) | Shared pnpm workspace image used by backend and Next.js containers |

## Quick start

Requirements: Docker with Docker Compose and a root `.env` based on [`.env.example`](.env.example).

```bash
cp .env.example .env
docker compose up --build
```

The Compose stack publishes:

| Component | Local address |
| --- | --- |
| PulseHive storefront | http://localhost:3000 |
| Admin portal | http://localhost:3001 |
| Leedie commerce workspace | http://localhost:3002 |
| API gateway | http://localhost:4000 |
| Auth service | http://localhost:4001 |
| Orders service | http://localhost:4002 |
| Database service | http://localhost:4003 |
| WhatsApp service | http://localhost:4004 |
| Events service | http://localhost:5000 |
| Leedie marketing site | http://localhost:3003 |
| PostgreSQL | `localhost:5432` |
| RabbitMQ AMQP / management | `localhost:5672` / http://localhost:15672 |

Compose starts the PulseHive web apps, both Leedie applications, all backend services, PostgreSQL and RabbitMQ. It uses separate application networks bridged by the API gateway. Source watch is available with `docker compose up --build --watch`. See [Docker and local orchestration](docs/docker.md).

Run a component directly with pnpm:

```bash
pnpm install
pnpm --filter @leedie/site dev
pnpm --filter @leedie/app dev
```

The root package is a pnpm workspace covering `apps/*`, `packages/*` and `services/*`. Compose builds each workspace package with the shared [Dockerfile.workspace](Dockerfile.workspace); component-local lockfiles are no longer the source of dependency resolution.

## Documentation

- [Architecture and request/event flows](docs/architecture.md)
- [Applications: storefront, admin and commerce workspace](docs/apps.md)
- [Backend services and HTTP routes](docs/services.md)
- [Data model, access control and migrations](docs/data-model.md)
- [Docker, Compose and container builds](docs/docker.md)
- [Local development and validation](docs/development.md)
- [Implemented behavior and known gaps](docs/implementation.md)
- [Roadmap](docs/roadmap.md)

## Current implementation state

- The Leedie app currently uses browser-local frontend state for authentication, workspaces and page data while backend persistence and API integration are being completed.
- The Leedie app is not connected to the NestJS APIs or PostgreSQL, and WhatsApp, payment, team, billing and channel integrations are not implemented.
- The Leedie site provides marketing pages and legal content, plus a client-side support assistant.
- The PulseHive backend uses PostgreSQL/Prisma and RabbitMQ for tenant, identity, catalogue, order, payment-event and WhatsApp conversation flows.
- The WhatsApp service implements Meta channel connection, signed webhook ingestion and outbound messaging; Leedie inbox UI is still awaiting its backend integration.
- Ozow integration exists in the storefront and event path, but Compose does not pass Ozow credentials into the storefront container.
- Capitec integration and unified CI/release automation are not established by the repository.

