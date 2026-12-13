import type { VideoAttrs, VideoAttrsMismatch, VideoAttrValidators } from "../VideoDOMAttrs";

export interface ValidateVideoPlacementParams {
  attrValidators: VideoAttrValidators;
  attrs: VideoAttrs;
}

export type ValidateVideoPlacementResult = VideoAttrsMismatch | null;
