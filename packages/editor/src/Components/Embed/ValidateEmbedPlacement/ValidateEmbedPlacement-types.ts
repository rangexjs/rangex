import type { EmbedAttrs, EmbedAttrsMismatch, EmbedAttrValidators } from "../EmbedDOMAttrs";

export interface ValidateEmbedPlacementParams {
  attrValidators: EmbedAttrValidators;
  attrs: EmbedAttrs;
}

export type ValidateEmbedPlacementResult = EmbedAttrsMismatch | null;
