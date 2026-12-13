import type { Mention as MentionExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Mention: typeof MentionExtension = createServerExtension;
export type { CreateMentionSchemaParams, MentionSchema } from "@rangex/editor/mention";
export { createMentionSchema } from "@rangex/editor/mention";
