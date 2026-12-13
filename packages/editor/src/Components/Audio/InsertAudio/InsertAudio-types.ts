import type { BlockComponentPlacement } from "#engine-links";
import type { FileId } from "#storage";

import type { AudioAttrs } from "../AudioDOMAttrs";
import type { GetAudioPartsResult } from "../GetAudioParts";

export interface InsertAudioParams {
  blockComponentPlacement: BlockComponentPlacement;
  attrs: AudioAttrs;
  fileId: FileId;
}

export type InsertAudioResult = GetAudioPartsResult;
