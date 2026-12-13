import type { DOMAttrs } from "@rangex/core";

import type {
  AnyElementAttrs,
  AnyElementAttrValidators,
  ElementAttrsShape,
  InvalidAttrMismatch,
} from "../_Utilities";

export interface ResolveElementAttrsParams {
  elementAttrs: AnyElementAttrs;
  elementAttrsShape: ElementAttrsShape;
  elementAttrValidators: AnyElementAttrValidators;
}

export interface ResolveElementAttrsValid {
  kind: "valid";
  elementAttrs: DOMAttrs;
}

export interface ResolveElementAttrsInvalid {
  kind: "invalid";
  mismatch: InvalidAttrMismatch;
}

export type ResolveElementAttrsResult = ResolveElementAttrsValid | ResolveElementAttrsInvalid;
