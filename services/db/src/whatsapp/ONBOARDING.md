# WhatsApp channel onboarding persistence

This phase adds persistence for staged WhatsApp onboarding. It does not yet call Meta Embedded Signup or provision a phone number.

## Onboarding modes

- `COEXISTENCE`: an existing WhatsApp Business app number connected through Meta's coexistence flow.
- `CLOUD_API`: a new number connected through the standard Cloud API flow.

## Channel statuses

- `PENDING_AUTHORIZATION`
- `AUTHENTICATED`
- `PENDING_PROVISIONING`
- `PENDING_PAYMENT`
- `CONNECTED`
- `DISCONNECTED`
- `ERROR`

A new onboarding record starts as `PENDING_AUTHORIZATION`. WABA ID, phone number ID and encrypted access token remain nullable until Meta authorization has completed.

## Meta payment readiness

`metaPaymentStatus` values:

- `UNKNOWN`: existing channel predates payment-readiness tracking.
- `PENDING_CUSTOMER_ACTION`: customer still needs to add a payment method in WhatsApp Manager.
- `CUSTOMER_CONFIRMED`: customer has confirmed that payment setup is complete.
- `VERIFIED`: readiness was verified by a trusted integration.

The staged onboarding update endpoint will not allow `CONNECTED` unless the channel has its WABA ID, phone number ID, encrypted token, and payment status is `CUSTOMER_CONFIRMED` or `VERIFIED`. `CUSTOMER_CONFIRMED` is an attestation, not proof from Meta; the future Meta integration should use `VERIFIED` only when it has authoritative confirmation.

## Internal database endpoints

All endpoints are protected by `InternalServiceGuard` and require the internal service key.

### Create an onboarding record

`POST /internal/whatsapp/channels/onboarding`

```json
{
  "tenantId": "tenant-id",
  "onboardingSessionId": "server-generated-opaque-session-id",
  "onboardingMode": "COEXISTENCE"
}
```

### Update onboarding progress

`POST /internal/whatsapp/channels/onboarding/update`

```json
{
  "onboardingSessionId": "server-generated-opaque-session-id",
  "status": "AUTHENTICATED",
  "wabaId": "meta-account-id",
  "phoneNumberId": "meta-phone-number-id",
  "displayPhoneNumber": "+27123456789",
  "verifiedName": "Business name",
  "accessTokenEncrypted": "v1:..."
}
```

Only the WhatsApp service should call these endpoints. Never return the encrypted access token or onboarding session ID to the customer-facing client.

The existing `POST /internal/whatsapp/channels` endpoint remains available for the current standard Cloud API integration. It continues to store an immediately connected `CLOUD_API` channel for backward compatibility; the staged Embedded Signup flow will use the new onboarding endpoints instead.
