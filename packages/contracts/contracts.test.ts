// Round-trip vitest for SS00 spine + EV backbone events.
// Per ADR-0000: every contract must validate, every event must serialize.

import { describe, expect, it } from "vitest";
import { SS00, Events } from "./index.js";

describe("SS00.SK01 Tenant", () => {
  it("validates a well-formed tenant", () => {
    const t = {
      tenant_id: "00000000-0000-0000-0000-000000000001",
      name: "Acme",
      residency_region: "us-east-1" as const,
      plan: "starter",
      created_at: "2026-01-08T00:00:00+00:00",
    };
    expect(() => SS00.Tenant.parse(t)).not.toThrow();
  });

  it("rejects a tenant missing residency_region", () => {
    expect(() =>
      SS00.Tenant.parse({
        tenant_id: "00000000-0000-0000-0000-000000000001",
        name: "Acme",
        plan: "starter",
        created_at: "2026-01-08T00:00:00+00:00",
      }),
    ).toThrow();
  });
});

describe("SS00.SK04 EvidencePack discriminated union (ADR-0002)", () => {
  it("validates a public pack", () => {
    const evp = {
      kind: "public" as const,
      asset_id: "00000000-0000-0000-0000-000000000002",
      artifact_hash: "abc123",
      content_type: "video/mp4",
      creator_handle: "@alice",
      generated_at: "2026-01-08T00:00:00+00:00",
      model_family: "veo-3-family",
      provider_attestation: "att-xyz",
      safety_verdicts: { llama_guard: true },
      parent_artifact_hashes: [],
      c2pa_signature: "sig",
      sigstore_attestation: "att",
    };
    expect(() => SS00.EvidencePack.parse(evp)).not.toThrow();
  });

  it("validates a private pack with retention_until", () => {
    const evp = {
      kind: "private" as const,
      asset_id: "00000000-0000-0000-0000-000000000002",
      tenant_id: "00000000-0000-0000-0000-000000000001",
      prompt: "make a thing",
      agent_transcripts: [],
      model_hash: "sha256:..",
      seeds: [42],
      cost_ledger: [{ vendor: "openrouter", cents: 12, currency: "USD" }],
      vendor_invoice_fragments: [],
      intermediate_render_previews: [],
      regeneration_history: [],
      safety_classifier_scores: { toxicity: 0.01 },
      reviewer_comments: [],
      retention_until: "2033-01-08T00:00:00+00:00",
    };
    expect(() => SS00.EvidencePack.parse(evp)).not.toThrow();
  });
});

describe("Backbone events EV## — base envelope contract (ADR-0000 §3)", () => {
  const envelope = {
    event_id: "00000000-0000-0000-0000-00000000aaaa",
    tenant_id: "00000000-0000-0000-0000-000000000001",
    actor: { type: "user" as const, id: "user-1" },
    trace_id: "trace-1",
    parent_span_id: null,
    timestamp: "2026-01-08T00:00:00+00:00",
    schema_version: "1.0.0",
  };

  it("EV01 blueprint.created round-trips", () => {
    const ev = {
      ...envelope,
      event_type: "blueprint.created",
      payload: {
        blueprint_id: "00000000-0000-0000-0000-000000000003",
        title: "Hello",
      },
    };
    const parsed = Events.EV01_blueprint_created.parse(ev);
    expect(parsed.event_type).toBe("blueprint.created");
  });

  it("EV09 asset.finalized requires pathway_id (ADR-0003 monetization spine)", () => {
    expect(() =>
      Events.EV09_asset_finalized.parse({
        ...envelope,
        event_type: "asset.finalized",
        payload: { asset_id: "00000000-0000-0000-0000-000000000004" },
      }),
    ).toThrow();
  });

  it("EventRegistry exposes every known event_type", () => {
    expect(Object.keys(Events.EventRegistry).length).toBeGreaterThanOrEqual(8);
  });
});
