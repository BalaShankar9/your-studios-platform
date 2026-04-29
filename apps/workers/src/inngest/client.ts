// Inngest client (VND05). One client per app.
// Per ADR-0000: every event sent through this client MUST be present in
// packages/contracts/events/index.ts#EventRegistry. CI lint enforces this.

import { Inngest, EventSchemas } from "inngest";
import { Events } from "@your-studios/contracts";

// Map our Zod EventRegistry into Inngest's typed schema. Each entry produces
// a strongly-typed `inngest.send({ name, data })` call.
type EventMap = {
  [K in keyof typeof Events.EventRegistry]: {
    data: import("zod").z.infer<typeof Events.EventRegistry[K]>;
  };
};

export const inngest = new Inngest({
  id: "your-studios",
  schemas: new EventSchemas().fromRecord<EventMap>(),
});
