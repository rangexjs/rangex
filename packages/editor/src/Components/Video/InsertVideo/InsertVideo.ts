import { getLineBlockComponent } from "../../_Utilities";
import { createVideo } from "../CreateVideo";
import { getVideoParts } from "../GetVideoParts";
import type { InsertVideoParams, InsertVideoResult } from "./InsertVideo-types";

/*
 * Inserts a video with the given attributes and file id at the selection, in place of an empty ContentLine, and
 * returns its parts. The attributes must be valid (see validateVideoPlacement).
 */
export const insertVideo = ({
  blockComponentPlacement,
  attrs,
  fileId,
}: InsertVideoParams): InsertVideoResult => {
  const videoLine = createVideo({ attrs, fileId });
  const blockComponent = getLineBlockComponent({ blockComponentLine: videoLine });

  blockComponentPlacement.insertBySelection({
    lines: [videoLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const videoParts = getVideoParts({ blockComponent });

  return videoParts;
};
