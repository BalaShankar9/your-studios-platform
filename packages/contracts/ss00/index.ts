// SS00 spine — skill / contract surfaces SK01..SK05.
// Frozen WK00.5 per ADR-0000.

import { z } from "zod";

/** SK01 — Tenant. Includes residency_region per WK02. */
export const Tenant = z.object({
  tenant_id: z.string().uuid(),
  name: z.string().min(1),
  residency_region: z.enum(["us-east-1", "eu-west-1", "ap-southeast-1"]),
  plan: z.string(),
  created_at: z.string().datetime({ offset: true }),
});
export type Tenant = z.infer<typeof Tenant>;

/** SK02 — Identity (user). */
export const Identity = z.object({
  user_id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  email: z.string().email(),
  handle: z.string(),
  default_autonomy_mode: z
    .enum(["director", "operator", "autopilot", "quiet"])
    .default("operator"),
});
export type Identity = z.infer<typeof Identity>;

/** SK03 — Asset. Includes pathway_id (monetization spine, ADR-0003). */
export const Asset = z.object({
  asset_id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  blueprint_id: z.string().uuid(),
  modality: z.enum(["text", "image", "audio", "video", "voice", "longform"]),
  pathway_id: z.string(), // MN00..MN25; non-null at creation per ADR-0003
  status: z.enum(["draft", "rendering", "review", "published", "archived"]),
  created_at: z.string().datetime({ offset: true }),
});
export type Asset = z.infer<typeof Asset>;

/**
 * SK04 — EvidencePack. Sum type per ADR-0002.
 * Both packs are produced atomically on EV09 → EV10.
 */
export const EvpPublic = z.object({
  kind: z.literal("public"),
  asset_id: z.string().uuid(),
  artifact_hash: z.string(), // sha-256 hex
  content_type: z.string(),
  creator_handle: z.string(),
  generated_at: z.string().datetime({ offset: true }),
  model_family: z.string(), // family only; never specific weights
  provider_attestation: z.string(),
  safety_verdicts: z.record(z.boolean()), // pass/fail booleans only
  parent_artifact_hashes: z.array(z.string()),
  c2pa_signature: z.string(),
  sigstore_attestation: z.string(),
});
export type EvpPublic = z.infer<typeof EvpPublic>;

export const EvpPrivate = z.object({
  kind: z.literal("private"),
  asset_id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  // The fields below are encrypted at rest via per-tenant KMS key.
  // Schema describes the plaintext structure.
  prompt: z.string(),
  agent_transcripts: z.array(z.unknown()),
  model_hash: z.string(), // specific weights
  seeds: z.array(z.number().int()),
  cost_ledger: z.array(
    z.object({
      vendor: z.string(),
      cents: z.number().int(),
      currency: z.string().length(3),
    }),
  ),
  vendor_invoice_fragments: z.array(z.unknown()),
  intermediate_render_previews: z.array(z.string()), // storage URIs
  regeneration_history: z.array(z.unknown()),
  safety_classifier_scores: z.record(z.number()),
  reviewer_comments: z.array(z.string()),
  retention_until: z.string().datetime({ offset: true }), // 7 years
});
export type EvpPrivate = z.infer<typeof EvpPrivate>;

export const EvidencePack = z.discriminatedUnion("kind", [EvpPublic, EvpPrivate]);
export type EvidencePack = z.infer<typeof EvidencePack>;

/** SK05 — AuditEvent (the durable audit log row). */
export const AuditEvent = z.object({
  audit_id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  event_id: z.string().uuid(), // FK to backbone event
  actor_id: z.string(),
  action: z.string(),
  resource_type: z.string(),
  resource_id: z.string(),
  recorded_at: z.string().datetime({ offset: true }),
});
export type AuditEvent = z.infer<typeof AuditEvent>;
