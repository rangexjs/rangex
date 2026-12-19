import type { BlockComponent, EditorElement, InlineComponent } from "@rangex/core";

import { createAnchoredOverlayController, createHoverOverlayTrigger } from "#engine-links";
import { createEmitter } from "#utilities";

import type { HandleQuickActionsAppearanceParams } from "./HandleQuickActionsAppearance-types";

const defaultAnchorStyle = {
  top: "calc(anchor(top) + 4px)",
  right: "calc(anchor(right) + 4px)",
};

/*
 * Creates a handle's quick actions element and shows it, anchored to its component (by anchorStyle), while the component
 * or the element is hovered. Binds the handle's quickActionsOpen to it. Returns a cleanup function that hides and
 * removes the element.
 */
export const handleQuickActionsAppearance = ({
  configPort,
  component,
  editorAPI,
  anchorStyle = defaultAnchorStyle,
}: HandleQuickActionsAppearanceParams) => {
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
    onShow() {
      quickActionsController.show({ component }, (anchorNames) => ({
        ...anchorStyle,
        "position-anchor": anchorNames.component,
        position: "absolute",
      }));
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
