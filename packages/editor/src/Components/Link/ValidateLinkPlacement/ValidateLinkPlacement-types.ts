import type { LinkAttrs, LinkAttrsMismatch, LinkAttrValidators } from "../LinkDOMAttrs";

export interface ValidateLinkPlacementParams {
  attrValidators: LinkAttrValidators;
  attrs: LinkAttrs;
}

export type ValidateLinkPlacementResult = LinkAttrsMismatch | null;
