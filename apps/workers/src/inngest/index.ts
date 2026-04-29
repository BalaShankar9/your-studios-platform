// Inngest function registry. The Inngest serve handler (added when we wire
// Railway hosting in PH01) imports this array.

import { onUserDeleted } from "./functions/user-deleted.js";
import { onModeChanged } from "./functions/mode-changed.js";

export const functions = [onUserDeleted, onModeChanged] as const;
