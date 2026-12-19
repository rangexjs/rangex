import type { BlockComponent, EditorElement, InlineComponent } from "@rangex/core";

import { createAnchoredOverlayController, createHoverOverlayTrigger } from "#engine-links";
import { createEmitter } from "#utilities";

import type { HandleQuickActionsAppearanceParams } from "./HandleQuickActionsAppearance-types";

/*
 * Creates a handle's quick actions element and shows it, anchored to its component's anchors by the handle's anchor
 * style, while the component or the element is hovered, and hides it after the handle's hide delay. Positions it
 * absolutely unless the style says otherwise. Binds the handle's quickActionsOpen to it. Returns a cleanup function
 * that hides and removes the element.
 */
export const handleQuickActionsAppearance = <AnchorName extends string>({
  configPort,
  component,
  editorAPI,
  getAnchors,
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
      const { hideDelayMs } = configPort.getQuickActionsOptions();

      return hideDelayMs;
    },
    onShow() {
      const { anchorStyle } = configPort.getQuickActionsOptions();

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
