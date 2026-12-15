import type { BlockComponent, EditorElement } from "@rangex/core";

import { createAnchoredOverlayController, createHoverOverlayTrigger } from "#engine-links";
import { createEmitter } from "#utilities";

import type { HandleQuickActionsAppearanceNextParams } from "./HandleQuickActionsAppearanceNext-types";

const defaultAnchorStyle = {
  top: "calc(anchor(top) + 4px)",
  right: "calc(anchor(right) + 4px)",
};

/*
 * Creates a handle's quick actions element and shows it, anchored to its component (by anchorStyle), while the component
 * or the element is hovered. Binds the handle's isQuickActionsOpen to it. Returns a cleanup function that hides and
 * removes the element.
 */
export const handleQuickActionsAppearanceNext = ({
  configPort,
  component,
  editorAPI,
  anchorStyle = defaultAnchorStyle,
}: HandleQuickActionsAppearanceNextParams) => {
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

  const isQuickActionsOpenCleanup = configPort.bindIsQuickActionsOpen({
    compute: () => quickActionsController.isOpen,
    sources: [quickActionsToggleEmitter],
  });

  const hoverOverlayTrigger = createHoverOverlayTrigger({
    editorAPI,
    when: (element: EditorElement): element is BlockComponent => element === component,
    overlays: [quickActionsElement],
    onShow() {
      quickActionsController.show(component, {
        clear: true,
        position: "absolute",
        ...anchorStyle,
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
    isQuickActionsOpenCleanup();
    configPort.removeQuickActionsElement();
  };
};
