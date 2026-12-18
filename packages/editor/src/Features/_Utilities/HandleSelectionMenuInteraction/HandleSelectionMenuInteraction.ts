import { editorSelectionChangeEventType } from "@rangex/core";

import { createPopoverOverlayController } from "#engine-links";
import { createEmitter } from "#utilities";

import type {
  HandleSelectionMenuInteractionParams,
  HandleSelectionMenuInteractionResult,
} from "./HandleSelectionMenuInteraction-types";

/*
 * Wires a selection menu popover to the engine, hiding it whenever the selection changes and
 * toggling selection highlighting as the popover opens and closes. Binds its open state.
 */
export const handleSelectionMenuInteraction = ({
  configPort,
  editorAPI,
  preventHighlight = false,
}: HandleSelectionMenuInteractionParams): HandleSelectionMenuInteractionResult => {
  const selection = editorAPI.getEditorSelection();

  const toggleEmitter = createEmitter<() => void>();

  const selectionMenuPopoverController = createPopoverOverlayController({
    element: configPort.element,
    options: {
      lightDismiss: true,
      closeOnEscape: true,
      onToggle: (open) => {
        toggleEmitter.emit();

        if (!preventHighlight) {
          selection.highlight = open;
        }
      },
      onEscape: () => {
        editorAPI.focus();
      },
    },
  });

  const openCleanup = configPort.bindOpen({
    compute: () => selectionMenuPopoverController.isOpen,
    sources: [toggleEmitter],
  });

  const unsubscribeSelectionChange = editorAPI.subscribeEditorEvent({
    type: editorSelectionChangeEventType,
    callback: () => {
      selectionMenuPopoverController.hide({ instant: true });
    },
  });

  const unsubscribeHideSelectionMenu = configPort.onHide(() => {
    selectionMenuPopoverController.hide({});
  });

  const unsubscribeAddExemptNode = configPort.onAddExemptNode((node) => {
    selectionMenuPopoverController.addExemptNode(node);
  });

  const unsubscribeRemoveExemptNode = configPort.onRemoveExemptNode((node) => {
    selectionMenuPopoverController.removeExemptNode(node);
  });

  return {
    selectionMenuPopoverController,
    cleanup() {
      selectionMenuPopoverController.cleanup();
      unsubscribeSelectionChange();
      unsubscribeHideSelectionMenu();
      openCleanup();
      unsubscribeAddExemptNode();
      unsubscribeRemoveExemptNode();
    },
  };
};
