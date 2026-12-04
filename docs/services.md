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
| `/whatsapp` | WhatsApp channel, conversation and message service |

The gateway:

- validates business-user bearer JWTs;
- overwrites client-supplied identity/internal headers;
- injects trusted internal context;
- checks tenant authorization for order reads, payment reads, fulfilment updates and WhatsApp tenant operations;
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

## WhatsApp — `services/whatsapp`

Nest/Fastify service on port 4004.

The service connects Meta WhatsApp Cloud API channels and exchanges Embedded Signup authorization codes. Channel and message records are persisted by internal DB APIs.

| Route | Behavior |
| --- | --- |
| `GET /whatsapp/channels` | List connected tenant channels |
| `POST /whatsapp/channels/connect` | Connect a Meta WABA/phone number |
| `GET /whatsapp/conversations` | List tenant conversations |
| `GET /whatsapp/conversations/:conversationId/messages` | Read conversation messages |
| `POST /whatsapp/messages/send` | Send a tenant message through Meta |
| `PATCH /whatsapp/conversations/:conversationId/assignment` | Assign or unassign a conversation |
| `PATCH /whatsapp/conversations/:conversationId/read` | Mark a conversation read |
| `PATCH /whatsapp/conversations/:conversationId/status` | Open or close a conversation |
| `GET /whatsapp/webhooks/meta` | Meta webhook verification |
| `POST /whatsapp/webhooks/meta` | Signature-verified inbound message and status events |

The gateway authorizes tenant-scoped operations and forwards trusted tenant and user headers. Meta webhook callbacks are public at the gateway, verify the exact raw request body against `META_APP_SECRET`, and use `META_WEBHOOK_VERIFY_TOKEN` for subscription verification.

## Known service boundaries

- `/payments` is routed to Orders, not a dedicated Payments service.
- Customer Auth routes are not exposed as a gateway `/customer` prefix.
- Payment-event publishing is called directly by the storefront server route.
- WhatsApp is a dedicated integration service; no in-app Leedie WhatsApp UI calls are implemented yet.
- The Leedie app does not currently call these services.
