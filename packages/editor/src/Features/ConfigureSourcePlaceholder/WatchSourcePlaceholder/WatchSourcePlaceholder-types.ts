import type { BlockComponent, EditorAPI } from "@rangex/core";

import type { AdapterBus, SourceResolveDetail } from "#adapters";
import type { SourcePlaceholderConfigPort } from "#adapters/SourcePlaceholder";
import type { AudioAttrsMismatch } from "#components/Audio";
import type { EmbedAttrsMismatch } from "#components/Embed";
import type { ImageAttrsMismatch } from "#components/Image";
import type { VideoAttrsMismatch } from "#components/Video";

export interface WatchSourcePlaceholderParams {
  adapterBus: AdapterBus;
  configPort: SourcePlaceholderConfigPort;
  editorAPI: EditorAPI;
}

export type WatchSourcePlaceholderResult = () => void;

export interface ValidateSourcePlacementParams {
  adapterBus: AdapterBus;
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
