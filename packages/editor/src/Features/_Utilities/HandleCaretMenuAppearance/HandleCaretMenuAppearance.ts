import {
  EditorRange,
  editorSelectionChangeEventType,
  focusInEventType,
  focusOutEventType,
} from "@rangex/core";

import { createAnchoredOverlayController, positionToSelection } from "#engine-links";
import { addERClass, createEmitter, removeERClass } from "#utilities";

import type { HandleCaretMenuAppearanceParams } from "./HandleCaretMenuAppearance-types";

const settlingClass = "caret-menu-settling";

/*
 * Keeps an opening caret menu hidden until the caret is in place, which can take until the end of the current frame,
 * e.g. when the trigger is typed right before bold text. The browser would keep the side of the caret it picked for the
 * menu before that.
 */
const hideUntilCaretSettles = (element: HTMLElement) => {
  addERClass(element, settlingClass);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      removeERClass(element, settlingClass);
    });
  });
};

/*
 * Wires a caret-anchored overlay's appearance to the engine: on selection change and on editor focus, shows the overlay
 * the options' gap below the cursor while `getQuery` finds a query at the caret, or hides it when there's none or it
 * starts with whitespace (a trigger followed by a space stays plain text). Also closes on editor blur or Escape. Binds
 * the port's open state to the overlay and its query to the one at the caret while the overlay is open, null otherwise.
 * Returns a cleanup function.
 */
export const handleCaretMenuAppearance = ({
  port,
  editorAPI,
  editorStore,
  getQuery,
}: HandleCaretMenuAppearanceParams) => {
  const selection = editorAPI.getEditorSelection();

  const toggleEmitter = createEmitter<() => void>();

  const anchorController = createAnchoredOverlayController({
    element: port.element,
    options: {
      lightDismiss: false,
      closeOnEscape: true,
      onToggle() {
        toggleEmitter.emit();
      },
      onEscape() {
        editorAPI.focus();
      },
    },
  });

  const getQueryResult = () => {
    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    const range = new EditorRange({
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });

    // Caret menus only trigger from a collapsed cursor, not a range selection
    if (!range.isSinglePoint) {
      return null;
    }

    const { startText, startOffset } = range;

    const queryResult = getQuery({
      editorAPI,
      fromText: startText,
      fromOffset: startOffset,
    });

    // A trigger followed by whitespace (`/ `, `@ `) is plain text, not a menu query
    if (queryResult && /^\s/.test(queryResult.query)) {
      return null;
    }

    return queryResult;
  };

  const openCleanup = port.bindOpen({
    compute: () => anchorController.isOpen,
    sources: [toggleEmitter],
  });

  const queryCleanup = port.bindQuery({
    compute: () => {
      if (!anchorController.isOpen) {
        return null;
      }

      const queryResult = getQueryResult();

      const query = queryResult ? queryResult.query : null;

      return query;
    },
    sources: [toggleEmitter, editorStore.selection, editorStore.structureChange],
  });

  const unsubscribeEditorBlurClose = editorAPI.subscribeEditorEvent({
    type: focusOutEventType,
    callback: () => {
      if (!anchorController.isOpen) {
        return;
      }

      const { element } = anchorController;
      const root = element.getRootNode();

      if (!(root instanceof ShadowRoot || root instanceof Document)) {
        throw new Error("Overlay root is not a ShadowRoot nor Document.");
      }

      if (element.contains(root.activeElement)) {
        return;
      }

      anchorController.hide({});
    },
  });

  const syncAppearance = () => {
    const queryResult = getQueryResult();

    if (!queryResult) {
      if (anchorController.isOpen) {
        anchorController.hide({});
      }

      return;
    }

    if (anchorController.isOpen) {
      return;
    }

    hideUntilCaretSettles(port.element);

    const { gap } = port.getCaretMenuOptions();

    positionToSelection({
      editorAPI,
      controller: anchorController,
      gap,
    });
  };

  const unsubscribeSelectionChange = editorAPI.subscribeEditorEvent({
    type: editorSelectionChangeEventType,
    callback: () => {
      syncAppearance();
    },
  });

  const unsubscribeFocusIn = editorAPI.subscribeEditorEvent({
    type: focusInEventType,
    callback: () => {
      syncAppearance();
    },
  });

  return () => {
    unsubscribeEditorBlurClose();
    unsubscribeSelectionChange();
    unsubscribeFocusIn();
    queryCleanup();
    openCleanup();
    anchorController.cleanup();
  };
};
