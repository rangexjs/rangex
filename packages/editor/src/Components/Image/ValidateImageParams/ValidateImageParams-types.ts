import type { FileId } from "#storage";

import type { FileIdMismatch } from "../../_Utilities";
import type {
  ImageAttrs,
  ImageAttrsMismatch,
  ImageAttrsPatch,
  ImageAttrValidators,
} from "../ImageDOMAttrs";

export interface ImageParamsMismatches {
  attrs?: ImageAttrsMismatch;
  fileId?: FileIdMismatch;
}

export interface ValidateImageParamsParams {
  attrValidators: ImageAttrValidators;
  attrs: ImageAttrs;
  fileId: FileId;
}

export type ValidateImageParamsResult = ImageParamsMismatches | null;

export interface ValidateImagePartialParamsParams {
  attrValidators: ImageAttrValidators;
  attrs?: ImageAttrsPatch;
  fileId?: FileId;
}

export type ValidateImagePartialParamsResult = ImageParamsMismatches | null;
