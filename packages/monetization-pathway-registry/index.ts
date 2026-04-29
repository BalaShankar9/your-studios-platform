// Monetization pathway registry — referenced by Asset.pathway_id.
// Per ADR-0003. Append-only. Every MN## introduced in 05-MONETIZATION
// MUST appear here before any Asset row may carry it.

export const MONETIZATION_PATHWAYS = [
  "MN00", // none — explicit "no monetization" declaration
  "MN01",
  "MN02",
  "MN03",
  "MN04",
  "MN05",
  "MN06",
  "MN07",
  "MN08",
  "MN09",
  "MN10", // Suno music licensing — gated per WK17
  "MN11",
  "MN12",
  "MN13",
  "MN14",
  "MN15",
  "MN16",
  "MN17",
  "MN18",
  "MN19", // EVP-PRIVATE monetization (ADR-0002)
  "MN20",
  "MN21",
  "MN22",
  "MN23", // B2B agent-as-API
  "MN24", // Co-creation royalty split
  "MN25", // Creator marketplace listing
  // Forward (not yet active):
  // "MN26", // Reputation-Weighted Marketplace Tier (OPP-003)
  // "MN27", // Accessibility Premium (OPP-004)
] as const;

export type MonetizationPathwayId = (typeof MONETIZATION_PATHWAYS)[number];

export const PATHWAY_REGISTRY: Record<
  MonetizationPathwayId,
  { name: string; owner_pod: string; gated_by?: string }
> = {
  MN00: { name: "none", owner_pod: "POD07" },
  MN01: { name: "direct-sale", owner_pod: "POD07" },
  MN02: { name: "subscription", owner_pod: "POD07" },
  MN03: { name: "ad-supported", owner_pod: "POD07" },
  MN04: { name: "sponsorship", owner_pod: "POD07" },
  MN05: { name: "affiliate", owner_pod: "POD07" },
  MN06: { name: "platform-revshare", owner_pod: "POD07" },
  MN07: { name: "tip-jar", owner_pod: "POD07" },
  MN08: { name: "merch-tie-in", owner_pod: "POD07" },
  MN09: { name: "live-event-upsell", owner_pod: "POD07" },
  MN10: { name: "music-licensing", owner_pod: "POD07", gated_by: "ADR-0003 / WK17" },
  MN11: { name: "course-sale", owner_pod: "POD07" },
  MN12: { name: "lead-gen", owner_pod: "POD07" },
  MN13: { name: "white-label", owner_pod: "POD07" },
  MN14: { name: "API-metered", owner_pod: "POD07" },
  MN15: { name: "physical-print", owner_pod: "POD07" },
  MN16: { name: "newsletter-paid", owner_pod: "POD07" },
  MN17: { name: "patron-tier", owner_pod: "POD07" },
  MN18: { name: "syndication-license", owner_pod: "POD07" },
  MN19: { name: "evp-private-monetization", owner_pod: "POD07", gated_by: "ADR-0002" },
  MN20: { name: "branded-content", owner_pod: "POD07" },
  MN21: { name: "agency-resale", owner_pod: "POD07" },
  MN22: { name: "embed-license", owner_pod: "POD07" },
  MN23: { name: "b2b-agent-as-api", owner_pod: "POD07" },
  MN24: { name: "co-creation-royalty-split", owner_pod: "POD07" },
  MN25: { name: "creator-marketplace-listing", owner_pod: "POD07" },
};

export function isValidPathway(id: string): id is MonetizationPathwayId {
  return (MONETIZATION_PATHWAYS as readonly string[]).includes(id);
}
