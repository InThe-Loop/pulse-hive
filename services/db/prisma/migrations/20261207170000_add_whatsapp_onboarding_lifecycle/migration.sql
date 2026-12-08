-- Allow a WhatsApp channel to exist before Meta authorization and provisioning finish.
-- Existing channel records retain their current CONNECTED status and identifiers.
ALTER TABLE "WhatsAppChannel"
    ALTER COLUMN "wabaId" DROP NOT NULL,
    ALTER COLUMN "phoneNumberId" DROP NOT NULL,
    ALTER COLUMN "accessTokenEncrypted" DROP NOT NULL,
    ALTER COLUMN "connectedAt" DROP NOT NULL;

ALTER TABLE "WhatsAppChannel"
    ADD COLUMN "onboardingSessionId" TEXT,
    ADD COLUMN "onboardingMode" TEXT NOT NULL DEFAULT 'CLOUD_API',
    ADD COLUMN "metaPaymentStatus" TEXT NOT NULL DEFAULT 'PENDING_CUSTOMER_ACTION',
    ADD COLUMN "authorizedAt" TIMESTAMP(3),
    ADD COLUMN "provisionedAt" TIMESTAMP(3),
    ADD COLUMN "lastError" TEXT;

CREATE UNIQUE INDEX "WhatsAppChannel_onboardingSessionId_key"
    ON "WhatsAppChannel"("onboardingSessionId");

CREATE INDEX "WhatsAppChannel_tenantId_onboardingMode_status_idx"
    ON "WhatsAppChannel"("tenantId", "onboardingMode", "status");

-- Existing channels predate payment-readiness tracking; do not misrepresent them as pending.
UPDATE "WhatsAppChannel"
SET "metaPaymentStatus" = 'UNKNOWN'
WHERE "status" = 'CONNECTED';

-- New onboarding records start pending; pre-existing records keep their current status.
ALTER TABLE "WhatsAppChannel"
    ALTER COLUMN "status" SET DEFAULT 'PENDING_AUTHORIZATION';
