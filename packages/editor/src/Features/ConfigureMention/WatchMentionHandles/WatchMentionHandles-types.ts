import type { EditorAPI, InlineComponent } from "@rangex/core";

import type { MentionConfigHandle, MentionConfigPort } from "#adapters/Mention";
import type { EditorStore } from "#editor-store";

export interface WatchMentionHandlesParams {
  configPort: MentionConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchMentionHandlesResult = () => void;

export interface HandleMentionStatesParams {
  configHandle: MentionConfigHandle;
  component: InlineComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
