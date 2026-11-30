import type { CharacterCount as CharacterCountExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const CharacterCount: typeof CharacterCountExtension = createServerExtension;
export type { CharacterCountExtensionSettings } from "#extensions";
