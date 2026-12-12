import type { Link as LinkExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const Link: typeof LinkExtension = createServerExtension;
export type { CreateLinkSchemaParams, LinkSchema } from "@rangex/editor/link";
export { createLinkSchema } from "@rangex/editor/link";
