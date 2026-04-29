// EV30 user.deleted — handles GDPR / CCPA delete requests (KS13 compliance).
// Per ADR-0000: payload validated against Events.EV30_user_deleted before any side effect.
// Per docs/07-QUALITY_SECURITY_OPS.md: deletes cascade through identities; auth.users
// deletion is the trigger source via Supabase webhook (PH00 stub).

import { Events } from "@your-studios/contracts";
import { inngest } from "../client.js";

export const onUserDeleted = inngest.createFunction(
  {
    id: "ss00-user-deleted",
    name: "SS00 — handle user.deleted",
    concurrency: { limit: 10 },
    retries: 3,
  },
  { event: "user.deleted" },
  async ({ event, step, logger }) => {
    // Re-validate at the boundary — defence in depth even though the Inngest
    // EventSchemas already typed the payload.
    const validated = await step.run("validate-ev30", () =>
      Events.EV30_user_deleted.parse(event),
    );

    logger.info("EV30 user.deleted received", {
      user_id: validated.payload.user_id,
      reason: validated.payload.reason,
    });

    // PH00: log only. PH01 wires:
    //   1. supabase.from('identities').delete().eq('user_id', ...)
    //   2. mark EVP-PRIVATE rows for cryptographic deletion (ADR-0002)
    //   3. emit AuditEvent (SS00.SK05)
    return {
      ok: true,
      user_id: validated.payload.user_id,
      stub: "PH00 — wires DB cascade in WK03",
    };
  },
);
