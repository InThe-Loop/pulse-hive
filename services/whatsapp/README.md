# WhatsApp Integration Service

Meta WhatsApp Cloud API integration for PulseHive. The service owns Meta webhook verification/ingestion and Embedded Signup code exchange. Tenant authorization is enforced by the API gateway; channel and message records are persisted by the DB service.

## Environment

- `PORT=4004`
- `META_APP_ID`
- `META_APP_SECRET`
- `META_WEBHOOK_VERIFY_TOKEN`
- `META_GRAPH_API_VERSION` (defaults to `v23.0`)
- `WHATSAPP_TOKEN_ENCRYPTION_KEY` (base64-encoded 32-byte key)
- `DB_SERVICE_URL`
- `INTERNAL_SERVICE_KEY`

Generate an encryption key with `openssl rand -base64 32`. Keep it stable; changing it invalidates stored access tokens.

## Meta webhook

Configure the Meta callback URL as `https://<public-api-host>/whatsapp/webhooks/meta`, subscribe to the `messages` webhook field, and use the same `META_WEBHOOK_VERIFY_TOKEN`. Incoming webhook POST requests are verified using `X-Hub-Signature-256` against the exact raw request body.

## Tenant channel endpoints

- `POST /whatsapp/channels/connect` — exchanges the Embedded Signup authorization code and connects the selected WABA phone number. Requires a bearer token and `X-Tenant-ID`; gateway permission: `channels.manage`.
- `GET /whatsapp/channels` — lists connected numbers for the selected tenant. Requires gateway permission: `channels.read`.

Inbound messages and delivery/read statuses are persisted through internal DB-service endpoints.
