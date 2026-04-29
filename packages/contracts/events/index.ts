// Backbone events EV01..EV32 — per docs/02-ARCHITECTURE.md §7.2 and ADR-0000.
// Append-only. Every emitted event MUST validate against its schema.

import { z } from "zod";

/**
 * Required base envelope on every event. Per ADR-0000 §3.
 */
export const EventBase = z.object({
  event_id: z.string().uuid(), // UUID v7 (time-ordered)
  event_type: z.string().min(1),
  tenant_id: z.string().uuid(),
  actor: z.object({
    type: z.enum(["user", "agent", "system"]),
    id: z.string(),
  }),
  trace_id: z.string().min(1),
  parent_span_id: z.string().nullable(),
  timestamp: z.string().datetime({ offset: true }), // ISO-8601 with TZ
  schema_version: z.string().regex(/^\d+\.\d+\.\d+$/), // semver
});

/** Convenience helper to build a typed event schema. */
export function event<TType extends string, TPayload extends z.ZodTypeAny>(
  type: TType,
  payload: TPayload,
) {
  return EventBase.extend({
    event_type: z.literal(type),
    payload,
  });
}

// ─── EV01..EV32 — placeholder catalog (filled per 02-ARCHITECTURE §7.2) ───
// Add a schema per event as it is normalized into the spine. CI lint
// `contracts-freeze-lint` blocks emission of an event_type not present here.

export const EV01_blueprint_created = event(
  "blueprint.created",
  z.object({ blueprint_id: z.string().uuid(), title: z.string() }),
);

export const EV04_safety_verdict = event(
  "safety.verdict",
  z.object({
    artifact_id: z.string().uuid(),
    verdict: z.enum(["pass", "fail", "review"]),
    classifier: z.string(),
    score: z.number().min(0).max(1),
  }),
);

export const EV09_asset_finalized = event(
  "asset.finalized",
  z.object({ asset_id: z.string().uuid(), pathway_id: z.string() }),
);

export const EV10_asset_published = event(
  "asset.published",
  z.object({
    asset_id: z.string().uuid(),
    evp_public_url: z.string().url(),
    evp_private_id: z.string().uuid(),
  }),
);

export const EV19_revenue_event = event(
  "revenue.event",
  z.object({
    asset_id: z.string().uuid(),
    pathway_id: z.string(),
    amount_cents: z.number().int(),
    currency: z.string().length(3),
  }),
);

export const EV20_cost_event = event(
  "cost.event",
  z.object({
    asset_id: z.string().uuid(),
    vendor: z.string(),
    amount_cents: z.number().int(),
    currency: z.string().length(3),
  }),
);

export const EV30_user_deleted = event(
  "user.deleted",
  z.object({ user_id: z.string().uuid(), reason: z.string() }),
);

export const EV31_mode_changed = event(
  "mode.changed",
  z.object({
    user_id: z.string().uuid(),
    mode: z.enum(["director", "operator", "autopilot", "quiet"]),
  }),
);

// Registry of all known events. Append only.
export const EventRegistry = {
  "blueprint.created": EV01_blueprint_created,
  "safety.verdict": EV04_safety_verdict,
  "asset.finalized": EV09_asset_finalized,
  "asset.published": EV10_asset_published,
  "revenue.event": EV19_revenue_event,
  "cost.event": EV20_cost_event,
  "user.deleted": EV30_user_deleted,
  "mode.changed": EV31_mode_changed,
} as const;

export type KnownEventType = keyof typeof EventRegistry;
