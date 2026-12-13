import type { SourcePlaceholder as SourcePlaceholderExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const SourcePlaceholder: typeof SourcePlaceholderExtension = createServerExtension;
export type { SourcePlaceholderSchema } from "@rangex/editor/source-placeholder";
export { createSourcePlaceholderSchema } from "@rangex/editor/source-placeholder";
