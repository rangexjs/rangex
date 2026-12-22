import type {
  AnyElementAttrs,
  AnyElementAttrValidators,
  ElementAttrsMismatches,
  ElementAttrsShape,
} from "../_Utilities";

export interface ValidateElementAttrsPatchParams {
  elementAttrsPatch: AnyElementAttrs;
  elementAttrsShape: ElementAttrsShape;
  elementAttrValidators: AnyElementAttrValidators;
}

export type ValidateElementAttrsPatchResult = ElementAttrsMismatches<ElementAttrsShape> | null;
