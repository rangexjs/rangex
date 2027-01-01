import type { CharacterCount as CharacterCountExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const CharacterCount: typeof CharacterCountExtension = createServerExtension;
export type { CharacterCountSettings } from "@rangex/editor/character-count";
