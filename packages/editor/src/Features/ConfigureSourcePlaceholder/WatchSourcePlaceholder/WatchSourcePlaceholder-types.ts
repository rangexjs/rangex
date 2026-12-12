import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { SourceResolveDetail } from "#adapters";
import type { SourcePlaceholderConfigPort } from "#adapters/SourcePlaceholder";
import type { ComponentsStore } from "#components-store";
import type { AudioAttrsMismatch } from "#components/Audio";
import type { EmbedAttrsMismatch } from "#components/Embed";
import type { ImageAttrsMismatch } from "#components/Image";
import type { VideoAttrsMismatch } from "#components/Video";

export interface WatchSourcePlaceholderParams {
  componentsStore: ComponentsStore;
  configPort: SourcePlaceholderConfigPort;
  editorAPI: EditorAPI;
}

export type WatchSourcePlaceholderResult = () => void;

export interface ValidateSourcePlacementParams {
  componentsStore: ComponentsStore;
  detail: SourceResolveDetail;
}

export type ValidateSourcePlacementResult =
  | ImageAttrsMismatch
  | VideoAttrsMismatch
  | AudioAttrsMismatch
  | EmbedAttrsMismatch
  | null;

export interface FinalizeResolveParams {
  blockComponent: BlockComponent;
  detail: SourceResolveDetail;
}
