import { getLineBlockComponent } from "../../_Utilities";
import { createAudio } from "../CreateAudio";
import { getAudioParts } from "../GetAudioParts";
import type { InsertAudioParams, InsertAudioResult } from "./InsertAudio-types";

/*
 * Inserts an audio component with the given attributes and file id at the selection, in place of an empty ContentLine,
 * and returns its parts. The attributes must be valid (see validateAudioPlacement).
 */
export const insertAudio = ({
  blockComponentPlacement,
  attrs,
  fileId,
}: InsertAudioParams): InsertAudioResult => {
  const audioLine = createAudio({ attrs, fileId });
  const blockComponent = getLineBlockComponent({ blockComponentLine: audioLine });

  blockComponentPlacement.insertBySelection({
    lines: [audioLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const audioParts = getAudioParts({ blockComponent });

  return audioParts;
};
