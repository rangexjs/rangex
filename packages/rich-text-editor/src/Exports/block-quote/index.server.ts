import type { BlockQuote as BlockQuoteExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const BlockQuote: typeof BlockQuoteExtension = createServerExtension;
export type { BlockQuoteSchema } from "@rangex/editor/block-quote";
export { createBlockQuoteSchema } from "@rangex/editor/block-quote";
