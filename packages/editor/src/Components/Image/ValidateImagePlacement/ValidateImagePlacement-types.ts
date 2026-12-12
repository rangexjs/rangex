import type { ImageAttrs, ImageAttrsMismatch, ImageAttrValidators } from "../ImageDOMAttrs";

export interface ValidateImagePlacementParams {
  attrValidators: ImageAttrValidators;
  attrs: ImageAttrs;
}

export type ValidateImagePlacementResult = ImageAttrsMismatch | null;
