import type { CodeBlock as CodeBlockExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const CodeBlock: typeof CodeBlockExtension = createServerExtension;
export type { CreateCodeBlockSchemaParams, CodeBlockSchema } from "@rangex/editor/code-block";
export { createCodeBlockSchema } from "@rangex/editor/code-block";
