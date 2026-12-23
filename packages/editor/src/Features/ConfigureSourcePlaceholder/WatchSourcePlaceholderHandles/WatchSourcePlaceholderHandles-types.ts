import type { BlockComponent, BlockComponentLine, EditorAPI } from "@rangex/core";

import type { SourceResolveDetail } from "#adapters";
import type { SourcePlaceholderConfigPort } from "#adapters/SourcePlaceholder";
import type { ComponentsStore } from "#components-store";
import type { AudioParamsMismatches } from "#components/Audio";
import type { EmbedParamsMismatches } from "#components/Embed";
import type { ImageParamsMismatches } from "#components/Image";
import type { VideoParamsMismatches } from "#components/Video";
import type { BlockComponentPlacement } from "#engine-links";

export interface WatchSourcePlaceholderHandlesParams {
  componentsStore: ComponentsStore;
  configPort: SourcePlaceholderConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}

export type WatchSourcePlaceholderHandlesResult = () => void;

export interface ValidateSourcePlacementParams {
  componentsStore: ComponentsStore;
  detail: SourceResolveDetail;
}

export type ValidateSourcePlacementResult =
  | ImageParamsMismatches
  | VideoParamsMismatches
  | AudioParamsMismatches
  | EmbedParamsMismatches
  | null;

export interface FinalizeResolveParams {
  blockComponent: BlockComponent;
  detail: SourceResolveDetail;
}

export interface InsertSourceComponentParams {
  blockComponentPlacement: BlockComponentPlacement;
  detail: SourceResolveDetail;
}

export type InsertSourceComponentResult = BlockComponentLine;
