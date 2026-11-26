# Roadmap

This is a priority-oriented implementation list, not a schedule or a promise. Items should be confirmed against product requirements before work begins.

## Leedie product integration

- Replace browser-local frontend authentication/workspaces with the PulseHive Auth/API contracts or an explicit Leedie identity service.
- Add persistent APIs and database models for workspaces, team members, products, customers, conversations, sales, orders and payments.
- Implement real workspace switching and authorization in the Leedie app.
- Connect the Dashboard, Inbox, Sales, Payments, Orders, Customers, Products and Analytics screens to durable data.
- Implement WhatsApp/Meta channel connection and message synchronization.
- Add real invitation, role, notification and billing workflows instead of UI-only controls.
- Move support chat from predefined replies to an operator/helpdesk or approved AI integration.
- Decide whether `leedie-site` should be deployed with or integrated into the commerce app, and add it to Compose only if a local deployment target is chosen.

## PulseHive commerce

- Add Ozow secrets and externally reachable callback/return values to the Compose/deployment environment.
- Exercise the complete checkout and duplicate/retry notification flow end-to-end.
- Complete production customer authentication and SMS delivery.
- Decide whether `/payments` remains Orders-owned or becomes a dedicated Payments service.
- Implement bank transaction ingestion/matching only if Capitec or a similar provider remains in scope.
- Complete durable workflows for team, notification and billing areas in the admin portal.

## Reliability and delivery

- Add unit and integration tests for auth, tenant authorization, checkout, fulfilment and event handling.
- Add end-to-end tests for storefront, admin and Leedie flows.
- Establish a root test/build command and CI matrix.
- Add lint/typecheck/build commands for the Leedie workspace and shared packages.
- Define production environment variables, secret rotation, TLS, origin restrictions and health/readiness behavior.
- Document migrations, backup/restore, RabbitMQ recovery and database maintenance.
- Add deployment manifests and release automation.
- Reconcile dependency versions and remove stale containers/manifests as the repository evolves.
