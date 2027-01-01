import type { BlockComponent, EditorAPI, InlineComponent } from "@rangex/core";

import type { QuickActionsConfigPort } from "#adapters";
import type { EditorStore } from "#editor-store";
import type { AnchoredOverlayController, Anchors, CreateOverlayTriggerResult } from "#engine-links";

export interface QuickActionsSuppression {
  isSuppressed(): boolean;
  subscribe(callback: () => void): () => void;
}

export interface ShowQuickActionsParams<AnchorName extends string> {
  configPort: QuickActionsConfigPort<AnchorName>;
  quickActionsController: AnchoredOverlayController;
  getAnchors: () => Anchors<AnchorName>;
}

export interface HandleSuppressionChangeParams<AnchorName extends string> {
  configPort: QuickActionsConfigPort<AnchorName>;
  component: BlockComponent | InlineComponent;
  quickActionsController: AnchoredOverlayController;
  overlayTrigger: CreateOverlayTriggerResult<BlockComponent | InlineComponent>;
  suppression: QuickActionsSuppression;
  getAnchors: () => Anchors<AnchorName>;
}

export interface HandleQuickActionsAppearanceParams<AnchorName extends string> {
  configPort: QuickActionsConfigPort<AnchorName>;
  component: BlockComponent | InlineComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  getAnchors: () => Anchors<AnchorName>;
  suppression?: QuickActionsSuppression;
}
