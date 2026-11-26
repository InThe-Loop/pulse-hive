# Implementation status

Last reviewed against the repository: 2026-11-26.

This snapshot distinguishes implemented code from launch integrations that are still in progress.

## Implemented

### Leedie applications

- Next.js 16/React 19 Leedie marketing site with home, privacy and terms pages.
- Next.js 16/React 19 Leedie commerce workspace with Dashboard, Inbox, Sales, Payments, Orders, Customers, Products, Analytics, Settings and Help.
- Frontend login/register/verification/onboarding/workspace flows.
- Reusable support-chat widget with predefined assistance.
- Reusable SVG avatar picker and avatar component.
- Responsive workspace shell, navigation, drawers, filters and local interactions.
- Compose service publishing the Leedie app on port 3002.

### PulseHive applications

- Next.js storefront with product catalogue, cart, checkout, account and policy routes.
- Server-side storefront routes for tenant products and Ozow initiation/notification.
- Next.js admin portal with auth, dashboard, orders, payments, reconciliation and account areas.
- Shared browser API helper with bearer token and tenant context behavior.

### PulseHive backend

- NestJS API gateway with JWT validation and tenant authorization.
- NestJS Auth for business identity, memberships, invitations, email verification and customer OTP.
- NestJS Orders for tenant order/payment queries, pending checkout creation and fulfilment.
- NestJS DB for Prisma/PostgreSQL persistence and access control.
- NestJS Events for RabbitMQ publisher-confirmed domain events.
- Prisma migrations for identity, tenants, catalogue, checkout, fulfilment and customer data.
- RabbitMQ payment event consumption and order/payment state updates.

## Partially integrated or in progress

- Leedie authentication and workspace records currently exist only in `localStorage`; persistent identity, workspace and database integration remains.
- Leedie page data is currently held in component/browser state and is not yet shared or durable across users.
- WhatsApp channel connectivity, messaging inbox integration and real support handoff remain to be implemented.
- Leedie team, channel, notification and billing controls are frontend implementations awaiting backend workflows.
- The PulseHive storefront/admin are still dependent on service availability and configuration.
- Ozow checkout requires credentials and callback configuration; Compose does not pass those variables to the storefront.
- Auth's customer SMS provider logs OTPs in development and fails in production until a real provider is configured.

## Not established

- A working Leedie API/data integration.
- WhatsApp Business or other production messaging APIs.
- Production payment and subscription billing for Leedie.
- Bank/transaction matching and a separate Payments service.
- Capitec OAuth, webhooks or reconciliation integration.
- A unified test suite or root test command.
- CI/CD, deployment manifests, secret management, TLS, observability or backup procedures.

See [Roadmap](roadmap.md) for planned work and [Applications](apps.md) for the user-facing boundaries.
