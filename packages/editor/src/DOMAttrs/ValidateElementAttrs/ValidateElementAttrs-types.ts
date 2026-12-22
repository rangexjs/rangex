import type {
  AnyElementAttrs,
  AnyElementAttrValidators,
  ElementAttrsMismatches,
  ElementAttrsShape,
} from "../_Utilities";

export interface ValidateElementAttrsParams {
  elementAttrs: AnyElementAttrs;
  elementAttrsShape: ElementAttrsShape;
  elementAttrValidators: AnyElementAttrValidators;
}

export type ValidateElementAttrsResult = ElementAttrsMismatches<ElementAttrsShape> | null;
