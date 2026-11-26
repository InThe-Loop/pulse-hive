# Docker and local orchestration

The root `docker-compose.yml` is a development stack, not a production deployment specification.

## Compose services

| Service | Port | Build context | Behavior |
| --- | ---: | --- | --- |
| `postgres` | 5432 | Image `postgres:16-alpine` | PostgreSQL health check and first-init SQL mount |
| `rabbitmq` | 5672, 15672 | Image `rabbitmq:3-management-alpine` | AMQP and management UI |
| `db` | 4003 | `services/db` | Deploy migrations/start DB API |
| `auth` | 4001 | `services/auth` | Development Auth service |
| `orders` | 4002 | Repository root | Development Orders service |
| `events` | 5000 | `services/events` | RabbitMQ event publisher |
| `api` | 4000 | `services/api` | Gateway |
| `web` | 3000 | `apps/pulsehive-glowavee` | PulseHive storefront |
| `admin` | 3001 | `apps/pulsehive-admin` | PulseHive admin |
| `commerce` | 3002 host / 3000 container | `apps/leedie-app` | Leedie commerce workspace |

`leedie-site` is not included in Compose.

Only PostgreSQL and RabbitMQ have named persistent volumes: `postgres_data` and `rabbitmq_data`. `docker compose down -v` removes them and should only be used for an intentional reset.

## Start and watch

```bash
cp .env.example .env
docker compose up --build
docker compose up --build --watch
docker compose down
```

Compose defines `develop.watch` entries for backend services and web applications where source synchronization is supported. Events has no watch section.

## Dockerfiles

- Services use Node 22 Alpine-style Nest builds where defined.
- PulseHive storefront/admin use Node 22 Next.js containers.
- Leedie app uses `apps/leedie-app/Dockerfile` and runs Next development mode through Compose.
- `leedie-site` has no Compose service or Dockerfile in the repository.

The Orders Dockerfile uses the repository root as build context so it can copy the canonical DB Prisma schema.

## Environment

Core groups:

- PostgreSQL: `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DATABASE_URL`
- RabbitMQ: `RABBITMQ_DEFAULT_USER`, `RABBITMQ_DEFAULT_PASS`, `RABBITMQ_URL`
- Internal: `INTERNAL_SERVICE_KEY`, `JWT_SECRET`
- Customer Auth: `CUSTOMER_JWT_SECRET`, `CUSTOMER_OTP_SECRET`
- Service discovery: `PULSEHIVE_*_SERVICE_URL`
- Storefront: `PULSEHIVE_TENANT_CODE`
- Email: `RESEND_API_KEY`, `ADMIN_APP_URL`, `EMAIL_FROM`
- Ozow: `OZOW_SITE_CODE`, `OZOW_PRIVATE_KEY`, `OZOW_API_KEY`, `OZOW_IS_TEST`, `NEXT_PUBLIC_APP_URL`

Ozow values are documented in `.env.example` but are not passed to the Compose `web.environment`. They must be added explicitly before checkout callback testing through Docker.

The Leedie commerce service requires no service environment variables in the current code.

## Production limitations

Compose is development-only. It does not provide TLS, secret management, production health policies, backups, monitoring, resource limits, image tags or deployment automation.
