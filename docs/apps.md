# Applications

The repository has four Next.js applications and two shared workspace packages. It combines the established PulseHive commerce stack with the growing Leedie marketing and commerce workspace.

## Leedie marketing site — `apps/leedie-site`

Next.js 16 App Router application using React 19 and TypeScript.

| Route | Purpose |
| --- | --- |
| `/` | Public marketing and feature experience |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

The site includes the shared `@leedie/support-chat` widget. The widget is a client-side assistant with predefined keyword responses; it does not call an AI service or backend. The legal and marketing copy is local static content.

Scripts: `pnpm dev`, `pnpm build`, `pnpm start`, and `pnpm lint`.

Compose publishes this app on host port 3003 and container port 3000. The Compose service name is `leedie-site`.

## Leedie commerce workspace — `apps/leedie-app`

Next.js 16 App Router application using React 19, TypeScript and Recharts. It is the main Leedie social-commerce workspace.

| Area | Implemented UI behavior |
| --- | --- |
| Dashboard | Metrics, sales overview, recent activity and navigation into workspace areas |
| Inbox | Conversation and customer-detail UI |
| Sales | Sales requests, payment evidence states, follow-up notes and conversion/cancellation actions |
| Payments | Payment records, filters, details and split-payment presentation |
| Orders | Order filters, status views, details and CSV export |
| Customers | Customer search, customer creation and detail drawer behavior |
| Products | Product search, create/edit-style interactions and status controls |
| Analytics | Revenue/order chart and sales-channel summaries |
| Settings | General, profile, team, channels, notifications and billing tabs |
| Help & support | FAQ search/categories plus the shared support widget |

The app currently uses local React state and browser storage for frontend-state persistence, including authentication state, workspace selection and profile avatar settings.

Authentication routes (`/login`, `/register`, `/verify-email`, `/onboarding`, `/workspaces`) provide the current frontend authentication flow. They do not yet call Auth or the API gateway. The root route is guarded in the browser and redirects to login/workspace selection.

The current Leedie UI does not yet make HTTP calls to the backend. Persistent team, channel, billing, WhatsApp messaging, payment and customer workflows are launch integrations still to be connected.

Compose publishes this app on host port 3002 and container port 3000. The Compose service name is `leedie-app`.

## Shared packages

| Package | Responsibility |
| --- | --- |
| `@leedie/support-chat` | Shared support-widget component used by both Leedie applications |
| `@pulsehive/avatar` | Avatar data, picker and SVG avatar component used by the Leedie app |

Both packages use workspace exports and React peer dependencies. They are not separately published packages in this repository.

## PulseHive customer storefront — `apps/pulsehive-glowavee`

The storefront uses Next.js 16 App Router, React 19, TypeScript and Tailwind CSS. Its tenant catalogue is selected through `PULSEHIVE_TENANT_CODE`.

### Routes and capabilities

| Route | Purpose |
| --- | --- |
| `/` | Product storefront and catalogue |
| `/cart` | Cart |
| `/checkout` | Customer/shipping details and Ozow checkout |
| `/checkout/success`, `/checkout/cancel`, `/checkout/error` | Checkout return states |
| `/orders` | Customer order area |
| `/signin`, `/signup`, `/account` | Customer account pages |
| `/about`, `/contact`, `/guides`, `/privacy-policy`, `/terms-and-conditions`, `/refunds-cancellations-returns` | Store information and policies |
| `/api/products` | Server-side catalogue proxy to the DB service |
| `/api/checkout/ozow` | Validates checkout, creates order/payment, and initiates Ozow payment |
| `/api/checkout/ozow/notify` | Validates and publishes Ozow payment notifications |

The catalogue supports product, combo-special and reseller-pack sections, search and cursor-based pagination through the DB service. Cart/checkout data is held in browser storage. Checkout keeps an idempotency key in session storage for retry protection and sends the customer to the validated Ozow payment URL.

### Configuration and scripts

The app defines `pnpm dev`, `pnpm build`, `pnpm start` and `pnpm lint`.

Relevant environment values:

- `PULSEHIVE_TENANT_CODE`
- `PULSEHIVE_DB_SERVICE_URL`
- `PULSEHIVE_ORDERS_SERVICE_URL`
- `PULSEHIVE_EVENTS_SERVICE_URL`
- `INTERNAL_SERVICE_KEY`
- `OZOW_SITE_CODE`, `OZOW_PRIVATE_KEY`, `OZOW_API_KEY`, `OZOW_IS_TEST`
- `NEXT_PUBLIC_CUSTOMER_AUTH_URL` for customer identity requests from the browser
- `NEXT_PUBLIC_APP_URL` for externally visible callback/return URL generation

Compose currently passes tenant/service URLs and the internal key to `glowavee-web`, but it does not pass the Ozow variables. Add them to the Compose `glowavee-web.environment` before using Ozow checkout in that stack. See [Docker and Compose](docker.md).

## PulseHive admin portal — `apps/pulsehive-admin`

The admin portal is a Next.js 16 App Router application using React 19 and TypeScript. Its API helper in `lib/api-client.ts` sends the saved bearer token to the gateway, remembers the selected tenant in local storage, and attaches `x-tenant-id` to tenant-scoped order/payment reads and fulfilment changes.

### Routes and capabilities

| Route | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/auth/login`, `/auth/onboarding`, `/auth/verify-email`, `/auth/accept-invitation`, `/auth/workspaces` | Business-user authentication and tenant onboarding/membership flows |
| `/dashboard` | Order-derived metrics, analytics and recent activity |
| `/orders` | Tenant orders and fulfilment operations |
| `/payments` | Tenant payment list and payment details |
| `/reconciliation` | Reconciliation ledger built from orders and associated gateway payments |
| `/profile`, `/team`, `/notifications`, `/billing`, `/support` | Account and operational areas |
| `/about`, `/contact`, `/pricing` | Public information pages |

Dashboard and reconciliation data refresh on a one-minute interval while active. Reconciliation reuses the authorized Orders endpoint, whose result includes associated payment information.

### Configuration and scripts

Scripts are `pnpm dev`, `pnpm build`, `pnpm start`, and `pnpm lint`.

`NEXT_PUBLIC_API_URL` configures the gateway base URL; the browser helper falls back to `http://localhost:4000`. Compose publishes the gateway on port 4000 and the admin app on port 3001 using `Dockerfile.workspace`.
