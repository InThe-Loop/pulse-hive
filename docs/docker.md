# Docker and local orchestration

The root `docker-compose.yml` is a development stack, not a production deployment specification.

## Compose services

| Service | Port | Build context | Behavior |
| --- | ---: | --- | --- |
| `postgres` | 5432 | Image `postgres:16-alpine` | PostgreSQL health check and first-init SQL mount |
| `rabbitmq` | 5672, 15672 | Image `rabbitmq:3-management-alpine` | AMQP and management UI |
| `db` | 4003 | Repository root + `Dockerfile.workspace` | Prisma generate/build and DB API |
| `auth` | 4001 | Repository root + `Dockerfile.workspace` | Development Auth service |
| `orders` | 4002 | Repository root + `Dockerfile.workspace` | Orders and payments service |
| `events` | 5000 | Repository root + `Dockerfile.workspace` | RabbitMQ event publisher |
| `whatsapp` | 4004 | Repository root + `Dockerfile.workspace` | Meta WhatsApp integration |
| `api` | 4000 | Repository root + `Dockerfile.workspace` | Gateway |
| `admin` | 3001 | Repository root + `Dockerfile.workspace` | PulseHive admin |
| `glowavee-web` | 3000 | Repository root + `Dockerfile.workspace` | PulseHive storefront |
| `leedie-app` | 3002 host / 3000 container | Repository root + `Dockerfile.workspace` | Leedie commerce workspace |
| `leedie-site` | 3003 host / 3000 container | Repository root + `Dockerfile.workspace` | Leedie marketing and legal site |

The gateway bridges `pulsehive-mesh`, `glowavee-mesh` and `leedie-mesh`. Backend infrastructure and PulseHive services use `pulsehive-mesh`; the storefront uses `glowavee-mesh`; and both Leedie applications use `leedie-mesh`.

Only PostgreSQL and RabbitMQ have named persistent volumes: `postgres_data` and `rabbitmq_data`. `docker compose down -v` removes them and should only be used for an intentional reset.

## Start and watch

```bash
cp .env.example .env
docker compose up --build
docker compose up --build --watch
docker compose down
```

Compose defines `develop.watch` entries for backend services and web applications where source synchronization is supported. Workspace manifest and lockfile changes trigger rebuilds.

## Dockerfiles

- Every workspace package uses `Dockerfile.workspace`, based on Node 22 Alpine.
- The image copies workspace manifests before running a frozen pnpm install, then copies source for build/watch operation.
- `PRISMA_MODE=db` generates the DB Prisma client.
- `PRISMA_MODE=orders` copies the canonical DB schema into the Orders package and generates that runtime client.
- Backend builds use `BUILD_COMMAND` in the Compose service.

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
- WhatsApp: `META_APP_ID`, `META_APP_SECRET`, `WHATSAPP_TOKEN_ENCRYPTION_KEY`, `META_WEBHOOK_VERIFY_TOKEN`, `META_GRAPH_API_VERSION`

Ozow values are documented in `.env.example` but are not passed to the Compose `glowavee-web.environment`. They must be added explicitly before checkout callback testing through Docker.

The WhatsApp service requires `META_APP_ID`, `META_APP_SECRET`, `META_WEBHOOK_VERIFY_TOKEN` and `WHATSAPP_TOKEN_ENCRYPTION_KEY`. Generate the encryption key with `openssl rand -base64 32` and keep it stable. Configure Meta's callback URL as `https://<public-api-host>/whatsapp/webhooks/meta`.

The Leedie commerce service requires no service environment variables in the current code.

## Production limitations

Compose is development-only. It does not provide TLS, secret management, production health policies, backups, monitoring, resource limits, image tags or deployment automation.
