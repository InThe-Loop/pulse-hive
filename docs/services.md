# Backend services

All backend services are separate NestJS applications. The API gateway is the public entry point for the browser-facing PulseHive stack; internal service credentials must not be exposed to clients.

## API gateway — `services/api`

Fastify/Nest service on port 4000.

| Path prefix | Destination |
| --- | --- |
| `/auth` | Auth service |
| `/orders` | Orders service |
| `/payments` | Orders payment controller |
| `/tenants`, `/users`, `/products` | DB service |

The gateway:

- validates business-user bearer JWTs;
- overwrites client-supplied identity/internal headers;
- injects trusted internal context;
- checks tenant authorization for order reads, payment reads and fulfilment updates;
- proxies permitted HTTP methods and forwards correlation data.

Only selected signup, signin and email-verification operations are public. Protected operations require a valid JWT.

## Auth — `services/auth`

Nest/Express service on port 4001.

Business-user capabilities include:

- signup and signin;
- profile and membership reads/updates;
- email verification;
- tenant onboarding and invitations;
- tenant member/invitation management.

Customer capabilities include separate OTP request/verification, customer JWT identity and tenant customer profile get/update flows.

The SMS provider is development-only until a real production provider is configured. Business and customer secrets are separate.

## Orders — `services/orders`

Nest/Fastify service on port 4002.

| Route | Behavior |
| --- | --- |
| `GET /health` | Health check |
| `GET /orders` | Tenant-scoped order queries |
| `POST /orders` | Create pending order/payment checkout |
| `PATCH /orders/:orderId/payment-request` | Store provider request metadata |
| `PATCH /orders/:orderId/fulfilment` | Update fulfilment and audit history |
| `GET /payments` | Tenant-scoped payment queries |

Order creation revalidates tenant catalogue prices and creates order/payment records transactionally. Fulfilment updates preserve lifecycle metadata and write history.

The payment controller is currently read-focused. It is not a separate payment-matching service.

## DB — `services/db`

Nest/Fastify service on port 4003.

The DB service owns PostgreSQL/Prisma persistence and internal APIs for:

- tenants and onboarding;
- users and profiles;
- memberships, invitations and access authorization;
- email verification;
- customer identities, OTP challenges and tenant customer profiles;
- tenant product catalogue queries.

Internal routes require `INTERNAL_SERVICE_KEY`. The canonical schema and migrations live at `services/db/prisma/schema.prisma` and `services/db/prisma/migrations/`.

## Events — `services/events`

Nest/Fastify service on port 5000.

`POST /events/publish` accepts a typed domain event and publishes it with confirmation to the durable `pulsehive.events` RabbitMQ topic exchange. Supported payment event types currently include `payment.completed` and `payment.status_updated`.

The publisher reconnects with backoff if RabbitMQ becomes unavailable.

## Known service boundaries

- `/payments` is routed to Orders, not a dedicated Payments service.
- Customer Auth routes are not exposed as a gateway `/customer` prefix.
- Payment-event publishing is called directly by the storefront server route.
- The Leedie app does not currently call these services.
