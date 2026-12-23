import type { SourceType } from "@rangex/editor";
import type { EmbedAttrs } from "@rangex/editor/embed";
import type { FileId } from "@rangex/editor/snapshot";

export interface SourcePlacementParamsSettings {
  // The iframe's other attributes every Embed is inserted with (e.g. its sandbox)
  embedIframeAttrs?: Omit<EmbedAttrs["iframe"], "src">;
}

export interface CreateSourcePlacementParamsParams {
  type: SourceType;
  src: string;
  fileId: FileId;
  settings: SourcePlacementParamsSettings;
}
