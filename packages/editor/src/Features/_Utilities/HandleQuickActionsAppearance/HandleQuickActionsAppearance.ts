import type { BlockComponent, EditorElement, InlineComponent } from "@rangex/core";

import {
  createAnchoredOverlayController,
  createHoverOverlayTrigger,
  defaultHoverHideDelayMs,
} from "#engine-links";
import type { GetAnchorStyleFn } from "#engine-links";
import { createEmitter } from "#utilities";

import type { HandleQuickActionsAppearanceParams } from "./HandleQuickActionsAppearance-types";

/*
 * Anchors the quick actions inside the block's top-right corner.
 */
export const blockCornerQuickActionsAnchorStyle: GetAnchorStyleFn<"block"> = (anchorNames) => ({
  "position-anchor": anchorNames.block,
  top: "calc(anchor(top) + 4px)",
  right: "calc(anchor(right) + 4px)",
});

/*
 * Anchors the quick actions above the block, aligned to its right edge.
 */
export const aboveBlockEndQuickActionsAnchorStyle: GetAnchorStyleFn<"block"> = (anchorNames) => ({
  "position-anchor": anchorNames.block,
  bottom: "calc(anchor(top) + 4px)",
  right: "anchor(right)",
});

/*
 * Anchors the quick actions above the block, centered on it.
 */
export const aboveBlockCenterQuickActionsAnchorStyle: GetAnchorStyleFn<"block"> = (
  anchorNames,
) => ({
  "position-anchor": anchorNames.block,
  bottom: "calc(anchor(top) + 4px)",
  "justify-self": "anchor-center",
});

/*
 * Anchors the quick actions below the inline component, aligned to its left edge.
 */
export const belowInlineStartQuickActionsAnchorStyle: GetAnchorStyleFn<"inline"> = (
  anchorNames,
) => ({
  "position-anchor": anchorNames.inline,
  top: "calc(anchor(bottom) + 4px)",
  left: "anchor(left)",
});

/*
 * Creates a handle's quick actions element and shows it, anchored to its component's anchors by the registered anchor
 * style (the default one when none is registered), while the component or the element is hovered, and hides it after
 * the registered hide delay (the hover trigger's default when none is registered). Positions it absolutely unless the
 * style says otherwise. Binds the handle's quickActionsOpen to it. Returns a cleanup function that hides and removes
 * the element.
 */
export const handleQuickActionsAppearance = <AnchorName extends string>({
  configPort,
  component,
  editorAPI,
  getAnchors,
  defaultAnchorStyle,
}: HandleQuickActionsAppearanceParams<AnchorName>) => {
  const quickActionsElement = configPort.createQuickActionsElement();

  const quickActionsToggleEmitter = createEmitter<() => void>();

  const quickActionsController = createAnchoredOverlayController({
    element: quickActionsElement,
    options: {
      lightDismiss: false,
      closeOnEscape: false,
      onToggle: () => {
        quickActionsToggleEmitter.emit();
      },
    },
  });

  const quickActionsOpenCleanup = configPort.bindQuickActionsOpen({
    compute: () => quickActionsController.isOpen,
    sources: [quickActionsToggleEmitter],
  });

  const hoverOverlayTrigger = createHoverOverlayTrigger({
    editorAPI,
    when: (element: EditorElement): element is BlockComponent | InlineComponent =>
      element === component,
    overlays: [quickActionsElement],
    getHideDelayMs: () => {
      const options = configPort.getQuickActionsOptions();

      const hideDelayMs = options?.hideDelayMs ?? defaultHoverHideDelayMs;

      return hideDelayMs;
    },
    onShow() {
      const options = configPort.getQuickActionsOptions();

      const anchorStyle = options?.anchorStyle ?? defaultAnchorStyle;

      const anchors = getAnchors();

      quickActionsController.show(anchors, (anchorNames) => {
        const style = anchorStyle(anchorNames);

        return { position: "absolute", ...style };
      });
    },
    onClose() {
      quickActionsController.hide({});
    },
  });

  return () => {
    hoverOverlayTrigger.cleanup();
    quickActionsController.hide({});
    quickActionsController.cleanup();
    quickActionsOpenCleanup();
    configPort.removeQuickActionsElement();
  };
};
