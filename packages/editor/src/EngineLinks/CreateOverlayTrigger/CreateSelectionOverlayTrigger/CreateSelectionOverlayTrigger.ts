import type { EditorElement } from "@rangex/core";

import { platform } from "#utilities";

import type {
  CreateSelectionOverlayTriggerParams,
  CreateSelectionOverlayTriggerResult,
  GetSelectionElementParams,
  GetSelectionElementResult,
} from "./CreateSelectionOverlayTrigger-types";

const initialPointerType = { phone: "touch", tablet: "touch", desktop: "mouse" } as const;

/*
 * Returns the closest element around the whole selection that `when` accepts, or null when there's none.
 */
const getSelectionElement = <T extends EditorElement>({
  selection,
  when,
}: GetSelectionElementParams<T>): GetSelectionElementResult<T> => {
  const { fromText, toText } = selection.getBoundaryPoints();

  let element: EditorElement | null = fromText.$$parentElement;

  while (element) {
    if (when(element) && element.contains(toText)) {
      return element;
    }

    element = element.$$parentElement;
  }

  return null;
};

/**
 * Shows the overlays for the closest element that `when` accepts around the selection while touch or a pen is the last
 * used input, and hides them once the selection leaves it or the mouse is used again. Returns a cleanup function.
 */
export const createSelectionOverlayTrigger = <T extends EditorElement>({
  editorAPI,
  editorStore,
  when,
  onShow,
  onHide,
}: CreateSelectionOverlayTriggerParams<T>): CreateSelectionOverlayTriggerResult => {
  const { rootEditable } = editorAPI;

  const selection = editorAPI.getEditorSelection();

  let pointerType: string = initialPointerType[platform.device];
  let selectionElement: T | null = null;

  const hide = () => {
    if (!selectionElement) {
      return;
    }

    onHide({ element: selectionElement });

    selectionElement = null;
  };

  const update = () => {
    if (pointerType === "mouse") {
      return;
    }

    const element = getSelectionElement({ selection, when });

    if (!element) {
      hide();
      return;
    }

    selectionElement = element;

    onShow({ element });
  };

  // Runs before the hovered element's pointerenter, so that the hover can show the same element's overlays again
  const unsubscribePointerOver = editorAPI.registerDOMEvent({
    when: ({ element }) => element === rootEditable,
    eventListener: {
      type: "pointerover",
      listener(event) {
        pointerType = event.pointerType;

        if (pointerType === "mouse") {
          hide();
        }
      },
      options: { capture: true },
    },
  });

  const unsubscribeSelection = editorStore.selection.subscribe(update);
  const unsubscribeStructureChange = editorStore.structureChange.subscribe(update);

  return {
    cleanup: () => {
      unsubscribePointerOver();
      unsubscribeSelection();
      unsubscribeStructureChange();
    },
  };
};
