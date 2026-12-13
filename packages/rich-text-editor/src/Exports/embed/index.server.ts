import type { Embed as EmbedExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Embed: typeof EmbedExtension = createServerExtension;
export type { CreateEmbedSchemaParams, EmbedSchema } from "@rangex/editor/embed";
export { createEmbedSchema } from "@rangex/editor/embed";
