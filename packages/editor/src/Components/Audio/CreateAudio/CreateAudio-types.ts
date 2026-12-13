import type { BlockComponentLine } from "@rangex/core";

import type { FileId } from "#storage";

import type { AudioAttrs } from "../AudioDOMAttrs";

export interface CreateAudioParams {
  attrs: AudioAttrs;
  fileId: FileId;
}

export type CreateAudioResult = BlockComponentLine;
