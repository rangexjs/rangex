import type { BlockComponentLine } from "@rangex/core";

import type { EmbedAttrs } from "../EmbedDOMAttrs";

export interface CreateEmbedParams {
  attrs: EmbedAttrs;
}

export type CreateEmbedResult = BlockComponentLine;
