import type { FileId } from "#storage";

import type { FileIdMismatch } from "../../_Utilities";
import type {
  VideoAttrs,
  VideoAttrsMismatch,
  VideoAttrsPatch,
  VideoAttrValidators,
} from "../VideoDOMAttrs";

export interface VideoParamsMismatches {
  attrs?: VideoAttrsMismatch;
  fileId?: FileIdMismatch;
}

export interface ValidateVideoParamsParams {
  attrValidators: VideoAttrValidators;
  attrs: VideoAttrs;
  fileId: FileId;
}

export type ValidateVideoParamsResult = VideoParamsMismatches | null;

export interface ValidateVideoPartialParamsParams {
  attrValidators: VideoAttrValidators;
  attrs?: VideoAttrsPatch;
  fileId?: FileId;
}

export type ValidateVideoPartialParamsResult = VideoParamsMismatches | null;
