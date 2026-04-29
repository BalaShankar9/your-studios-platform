// EV31 mode.changed — fires when a user changes their default_autonomy_mode
// (director / operator / autopilot / quiet). Per docs/01-VISION.md trust matrix
// and ADR-0001 (Quiet vs Provenance Visible).
//
// Side effects:
//   - update identities.default_autonomy_mode
//   - emit AuditEvent
//   - if mode = "quiet": ensure provenance.audit_inspector.prod flag remains on
//     for that user's outbound shares (ADR-0001 §3 — quiet is UI affordance only,
//     not a provenance silencer).

import { Events } from "@your-studios/contracts";
import { inngest } from "../client.js";

export const onModeChanged = inngest.createFunction(
  {
    id: "ss00-mode-changed",
    name: "SS00 — handle mode.changed",
    concurrency: { limit: 50 },
    retries: 3,
  },
  { event: "mode.changed" },
  async ({ event, step, logger }) => {
    const validated = await step.run("validate-ev31", () =>
      Events.EV31_mode_changed.parse(event),
    );

    logger.info("EV31 mode.changed", {
      user_id: validated.payload.user_id,
      mode: validated.payload.mode,
    });

    if (validated.payload.mode === "quiet") {
      // ADR-0001 invariant — quiet mode never disables provenance.
      logger.info("ADR-0001 invariant: quiet mode does not silence provenance", {
        user_id: validated.payload.user_id,
      });
    }

    // PH00: log only. PH01 wires DB update + AuditEvent insert.
    return {
      ok: true,
      user_id: validated.payload.user_id,
      mode: validated.payload.mode,
      stub: "PH00 — wires DB update in WK03",
    };
  },
);
