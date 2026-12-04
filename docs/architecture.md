# Architecture

PulseHive is a mixed monorepo. It contains the established PulseHive commerce stack and the growing Leedie Next.js applications.

## Component groups

| Group | Components | Current status |
| --- | --- | --- |
| Leedie UI | `apps/leedie-app`, `apps/leedie-site`, shared packages | Implemented Next.js UI; frontend-state persistence; backend integration in progress |
| PulseHive applications | `apps/pulsehive-glowavee`, `apps/pulsehive-admin` | Implemented frontend flows with partial backend integration |
| PulseHive services | `services/api`, `auth`, `orders`, `db`, `events`, `whatsapp` | Separate NestJS applications |
| Infrastructure | PostgreSQL 16, RabbitMQ | Local Compose infrastructure |

## Leedie architecture

`leedie-site` and `leedie-app` are independent Next.js applications under a pnpm workspace. They share `@leedie/support-chat` and `@pulsehive/avatar`.

The Leedie workspace app uses React state and browser storage. It has no API client and does not currently issue HTTP requests to PulseHive services. Authentication, workspaces, profile settings, products, customers, orders, payments and analytics are frontend implementations awaiting persistent backend integration.

The marketing site is static App Router content plus a client-side support widget. Both Leedie applications are included in the root Compose stack and run on the shared `leedie-mesh` network.

## PulseHive synchronous request path

```text
Browser
  -> storefront/admin Next.js or API gateway
  -> API gateway (4000)
     -> Auth (4001)
     -> Orders (4002)
     -> DB (4003)
     -> WhatsApp (4004)
```

The gateway validates business-user bearer JWTs, removes client-supplied identity/internal headers, and forwards trusted context. Tenant-scoped order, payment and fulfilment operations require gateway authorization through the DB service.

Storefront server routes call DB, Orders and Events directly using internal service addresses and credentials. Browser code should not receive internal service secrets.

The gateway also proxies authenticated `/whatsapp/*` tenant operations to the WhatsApp service and keeps public Meta webhook verification and delivery endpoints separate. Webhook POSTs are signature-verified, while browser-facing channel/message operations require a bearer token and tenant context.

## PulseHive payment/event path

1. The storefront validates checkout data and creates a pending order/payment with Orders.
2. The storefront requests an Ozow payment URL.
3. Ozow sends a notification to the storefront callback route.
4. The callback validates the notification hash and publishes a typed event to Events.
5. Events publishes to RabbitMQ's durable `pulsehive.events` topic exchange.
6. Orders consumes the event and updates payment/order state.

Only Ozow `Complete` status is treated as `payment.completed`; other recognized statuses use `payment.status_updated`.

## Local network and trust boundaries

Compose separates application traffic into `pulsehive-mesh`, `glowavee-mesh` and `leedie-mesh` bridge networks. The gateway attaches to all three and is the cross-application HTTP bridge. Containers use service names such as `db:4003`, while browsers use published localhost ports.

- Business-user JWTs are validated at the gateway/Auth boundaries.
- Internal endpoints use `INTERNAL_SERVICE_KEY`.
- Tenant authorization is enforced for protected order/payment operations.
- Tenant authorization is enforced for protected WhatsApp channel and conversation operations.
- Customer identity is separate from business-user identity.
- PostgreSQL is accessed through the DB service and Orders Prisma client.
- RabbitMQ is used for payment domain events.

See [Applications](apps.md), [Backend services](services.md), [Data model](data-model.md), and [Docker and Compose](docker.md).
