# Data model and authorization

## Persistence boundary

PostgreSQL 16 is the relational store. The canonical Prisma schema is `services/db/prisma/schema.prisma`; migrations are in `services/db/prisma/migrations/`.

`services/db/config/init.sql` only initializes PostgreSQL during first creation of an empty data directory. Schema changes are applied through Prisma migrations.

The Orders service owns its runtime Prisma client for order/payment reads and writes, generated from the DB schema.

## Main entities

| Domain | Entities | Purpose |
| --- | --- | --- |
| Tenant access | `Tenant`, `User`, `UserTenant`, `TenantInvitation`, `EmailVerificationToken` | Tenant identity, business users, roles, memberships, invitations and verification |
| Customer identity | `CustomerIdentity`, `CustomerOtpChallenge`, `Customer` | Customer phone identity, OTP challenge state and tenant customer profiles |
| Catalogue | `Product` | Tenant catalogue products, status and classification |
| Orders | `Order`, `OrderItem`, `OrderFulfilment`, `OrderFulfilmentHistory` | Orders, immutable line snapshots, fulfilment and audit history |
| Payments | `Payment` | Payment state, provider, references and provider metadata |
| WhatsApp | `WhatsAppChannel`, `Conversation`, `Message` | Connected Meta numbers, tenant conversations and inbound/outbound message history |

Tenant-owned records are scoped by `Tenant`. Order and idempotency references are unique within a tenant. A customer identity can have profiles in multiple tenants.

## Lifecycle values

Documented order states include `PENDING_PAYMENT`, `PAID`, `PROCESSING`, `READY_TO_SHIP`, `SHIPPED`, `DELIVERED`, `CANCELLED`, and `REFUNDED`.

Documented payment states include `PENDING`, `COMPLETED`, `FAILED`, `CANCELLED`, and `REFUNDED`.

Providers include `OZOW`, `PAYFAST`, `PAYSTACK`, and `MANUAL`.

## Tenant authorization

Membership roles are `OWNER`, `ADMIN`, `MEMBER`, and `VIEWER`. Membership states are `ACTIVE`, `SUSPENDED`, and `REMOVED`.

The exact role-policy matrix is implemented in `services/db/src/access/policies/tenant-permissions.ts`.

For protected tenant operations:

1. The gateway validates the business-user JWT.
2. It requires the selected tenant ID.
3. It calls DB `POST /internal/access/authorize` with the internal key and user ID.
4. It forwards tenant context only after authorization succeeds.

Customer authentication is separate from business-user memberships.

## Catalogue

`GET /products/tenant/:tenantCode` supports:

- `section`: `PRODUCT`, `COMBO_SPECIAL`, or `RESELLER_PACK`;
- case-insensitive name/description/SKU search;
- cursor pagination;
- result limits.

The default page size is 9 and the maximum is 50. When query parameters are present, the result shape is `{ items, pageInfo }`; otherwise it is a product array.

## Migrations and tooling

DB scripts cover Prisma generate, migrations, Studio, seed data and Glowavee product import.

The migration history includes tenant codes, memberships/invitations, access roles, email verification, checkout idempotency, fulfilment, catalogue classification/status, drift reconciliation and customer identity.
