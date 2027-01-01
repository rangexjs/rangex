import type { EditorAPI } from "@rangex/core";

import type { InlineMenuConfigPort, InlineMenuOpenTrigger } from "#adapters";
import type { Anchors } from "#engine-links";

export interface HandleInlineMenuAppearanceParams<AnchorName extends string> {
  configPort: InlineMenuConfigPort<AnchorName>;
  editorAPI: EditorAPI;
  getAnchors: () => Anchors<AnchorName>;
}

export interface InlineMenuAppearance {
  opensAt(trigger: InlineMenuOpenTrigger): boolean;
  open(): void;
  close(): void;
  requestFocus(): void;
  cleanup(): void;
}

export type HandleInlineMenuAppearanceResult = InlineMenuAppearance;
