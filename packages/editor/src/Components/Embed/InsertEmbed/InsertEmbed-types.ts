import type { BlockComponentPlacement } from "#engine-links";

import type { EmbedAttrs } from "../EmbedDOMAttrs";
import type { GetEmbedPartsResult } from "../GetEmbedParts";

export interface InsertEmbedParams {
  blockComponentPlacement: BlockComponentPlacement;
  attrs: EmbedAttrs;
}

export type InsertEmbedResult = GetEmbedPartsResult;
