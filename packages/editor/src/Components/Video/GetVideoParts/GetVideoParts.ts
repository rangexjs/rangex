import { getSourceComponentParts } from "../../_Utilities";
import type { GetVideoPartsParams, GetVideoPartsResult } from "./GetVideoParts-types";

/*
 * Returns the Video's parts (see getSourceComponentParts), its source element named `video`, as in its attributes' shape.
 */
export const getVideoParts = ({ blockComponent }: GetVideoPartsParams): GetVideoPartsResult => {
  const { line, block, figure, sourceElement } = getSourceComponentParts({
    blockComponent,
    localName: "video",
  });

  return { line, block, figure, video: sourceElement };
};
