import type { AudioAttrs, AudioAttrsMismatch, AudioAttrValidators } from "../AudioDOMAttrs";

export interface ValidateAudioPlacementParams {
  attrValidators: AudioAttrValidators;
  attrs: AudioAttrs;
}

export type ValidateAudioPlacementResult = AudioAttrsMismatch | null;
