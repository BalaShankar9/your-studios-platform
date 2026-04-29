// Boundary tests for SS00 Inngest functions. Validates that:
//   1. Functions are registered with the right event name and id.
//   2. Their event-payload contracts (EV30, EV31) reject malformed input.
// We deliberately do NOT spin up the Inngest dev server here — that is an
// integration test added when Railway is wired in PH01.

import { describe, expect, it } from "vitest";
import { Events } from "@your-studios/contracts";
import { functions } from "./inngest/index.js";
import { onUserDeleted } from "./inngest/functions/user-deleted.js";
import { onModeChanged } from "./inngest/functions/mode-changed.js";

describe("SS00 Inngest registry", () => {
  it("registers exactly the WK01 functions", () => {
    expect(functions).toHaveLength(2);
    expect(functions).toContain(onUserDeleted);
    expect(functions).toContain(onModeChanged);
  });
});

describe("EV30 user.deleted contract boundary", () => {
  const baseEnvelope = {
    event_id: "00000000-0000-0000-0000-00000000aaaa",
    event_type: "user.deleted",
    tenant_id: "00000000-0000-0000-0000-000000000001",
    actor: { type: "system" as const, id: "gdpr-handler" },
    trace_id: "trace-1",
    parent_span_id: null,
    timestamp: "2026-04-29T00:00:00+00:00",
    schema_version: "1.0.0",
  };

  it("accepts a valid user.deleted event", () => {
    const ev = {
      ...baseEnvelope,
      payload: {
        user_id: "00000000-0000-0000-0000-000000000002",
        reason: "user-requested-gdpr-erasure",
      },
    };
    expect(() => Events.EV30_user_deleted.parse(ev)).not.toThrow();
  });

  it("rejects user.deleted missing reason (KS13 audit requirement)", () => {
    const ev = {
      ...baseEnvelope,
      payload: { user_id: "00000000-0000-0000-0000-000000000002" },
    };
    expect(() => Events.EV30_user_deleted.parse(ev)).toThrow();
  });
});

describe("EV31 mode.changed contract boundary", () => {
  const baseEnvelope = {
    event_id: "00000000-0000-0000-0000-00000000bbbb",
    event_type: "mode.changed",
    tenant_id: "00000000-0000-0000-0000-000000000001",
    actor: { type: "user" as const, id: "user-1" },
    trace_id: "trace-2",
    parent_span_id: null,
    timestamp: "2026-04-29T00:00:00+00:00",
    schema_version: "1.0.0",
  };

  it.each(["director", "operator", "autopilot", "quiet"] as const)(
    "accepts mode = %s",
    (mode) => {
      const ev = {
        ...baseEnvelope,
        payload: { user_id: "00000000-0000-0000-0000-000000000002", mode },
      };
      expect(() => Events.EV31_mode_changed.parse(ev)).not.toThrow();
    },
  );

  it("rejects unknown autonomy mode (ADR-0001 enum is closed)", () => {
    const ev = {
      ...baseEnvelope,
      payload: {
        user_id: "00000000-0000-0000-0000-000000000002",
        mode: "telepathic",
      },
    };
    expect(() => Events.EV31_mode_changed.parse(ev)).toThrow();
  });
});
