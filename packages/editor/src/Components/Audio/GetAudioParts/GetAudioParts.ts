import { getSourceComponentParts } from "../../_Utilities";
import type { GetAudioPartsParams, GetAudioPartsResult } from "./GetAudioParts-types";

/*
 * Returns the Audio's parts (see getSourceComponentParts), its source element named `audio`, as in its attributes' shape.
 */
export const getAudioParts = ({ blockComponent }: GetAudioPartsParams): GetAudioPartsResult => {
  const { line, block, figure, sourceElement } = getSourceComponentParts({
    blockComponent,
    localName: "audio",
  });

  return { line, block, figure, audio: sourceElement };
};
