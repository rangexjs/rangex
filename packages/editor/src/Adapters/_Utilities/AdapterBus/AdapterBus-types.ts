import type { AudioAttrs } from "#components/Audio";
import type { EmbedAttrs } from "#components/Embed";
import type { ImageAttrs } from "#components/Image";
import type { VideoAttrs } from "#components/Video";
import type { FileId } from "#storage";

import type { sourceTypes } from "./AdapterBus";

export type SourceType = (typeof sourceTypes)[number];

export type MediaType = Exclude<SourceType, "embed">;

/*
 * The resolved source, with every attribute of its component. An image, video or audio also carries its file's id in
 * the app's storage, or null when it isn't an uploaded file.
 */
export type SourceResolveDetail =
  | { type: "image"; attrs: ImageAttrs; fileId: FileId }
  | { type: "video"; attrs: VideoAttrs; fileId: FileId }
  | { type: "audio"; attrs: AudioAttrs; fileId: FileId }
  | { type: "embed"; attrs: EmbedAttrs };

export type OnSourceResolveCallbackFn = (params: SourceResolveDetail) => void;

export type OnSwapToSourcePlaceholderCallbackFn = () => void;
