import type {
  EmbedAttrs,
  EmbedAttrsMismatch,
  EmbedAttrsPatch,
  EmbedAttrValidators,
} from "../EmbedDOMAttrs";

export interface EmbedParamsMismatches {
  attrs?: EmbedAttrsMismatch;
}

export interface ValidateEmbedParamsParams {
  attrValidators: EmbedAttrValidators;
  attrs: EmbedAttrs;
}

export type ValidateEmbedParamsResult = EmbedParamsMismatches | null;

export interface ValidateEmbedPartialParamsParams {
  attrValidators: EmbedAttrValidators;
  attrs?: EmbedAttrsPatch;
}

export type ValidateEmbedPartialParamsResult = EmbedParamsMismatches | null;
