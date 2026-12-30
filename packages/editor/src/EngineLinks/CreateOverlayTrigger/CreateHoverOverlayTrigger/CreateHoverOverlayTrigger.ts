import { type EditorElement, isEditorElement, isEditorNode } from "@rangex/core";

import type {
  CreateHoverOverlayTriggerParams,
  CreateHoverOverlayTriggerResult,
} from "./CreateHoverOverlayTrigger-types";

/**
 * Shows the overlays for the element that `when` accepts while a mouse hovers it, and hides them `getHideDelayMs()`
 * milliseconds after the pointer and focus have left both the element and the overlays, and no drag started from an overlay is running. Moving into a
 * nested accepted element switches the overlays to it, and moving back out switches them to the closest accepted
 * ancestor under the pointer. The handler decides when to show and hide, `onShow`/`onHide` decide how. Overlays can be
 * added and removed at any time; removing one drops the hover, focus or drag it was holding. Returns the current
 * element's getter, `addOverlays`/`removeOverlays` and a cleanup function.
 */
export const createHoverOverlayTrigger = <T extends EditorElement>({
  editorAPI,
  when,
  overlays = [],
  getHideDelayMs,
  onShow,
  onHide,
}: CreateHoverOverlayTriggerParams<T>): CreateHoverOverlayTriggerResult<T> => {
  let currentElement: T | null = null;
  let hideTimeoutId = NaN;
  let pointerOverElement = false;

  const hoveredOverlays = new Set<HTMLElement>();
  const focusedOverlays = new Set<HTMLElement>();
  const draggedOverlays = new Set<HTMLElement>();

  const getTargetElement = (event: Event) => {
    const { currentTarget } = event;

    if (!(currentTarget && isEditorNode(currentTarget))) {
      throw new Error("CurrentTarget must be an EditorNode.");
    }

    if (!(isEditorElement(currentTarget) && when(currentTarget))) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    return currentTarget;
  };

  const getClosestAncestorUnderPointer = (element: T, pointerTarget: EventTarget | null) => {
    if (!(pointerTarget instanceof Node)) {
      return null;
    }

    let parent = element.$$parentElement;

    while (parent) {
      if (when(parent) && parent.contains(pointerTarget)) {
        return parent;
      }

      parent = parent.$$parentElement;
    }

    return null;
  };

  const cancelHide = () => {
    clearTimeout(hideTimeoutId);
  };

  const scheduleHide = () => {
    if (
      pointerOverElement ||
      hoveredOverlays.size > 0 ||
      focusedOverlays.size > 0 ||
      draggedOverlays.size > 0
    ) {
      return;
    }

    cancelHide();

    const hideDelayMs = getHideDelayMs();

    hideTimeoutId = setTimeout(() => {
      if (!currentElement) {
        return;
      }

      onHide({ element: currentElement });

      currentElement = null;
    }, hideDelayMs);
  };

  const show = (element: T) => {
    pointerOverElement = true;
    cancelHide();

    if (currentElement === element) {
      return;
    }

    currentElement = element;

    onShow({ element });
  };

  const unsubscribePointerEnter = editorAPI.registerDOMEvent({
    when: ({ element }) => when(element),
    eventListener: {
      type: "pointerenter",
      listener(event) {
        if (event.pointerType !== "mouse") {
          return;
        }

        const element = getTargetElement(event);

        show(element);
      },
    },
  });

  const unsubscribePointerLeave = editorAPI.registerDOMEvent({
    when: ({ element }) => when(element),
    eventListener: {
      type: "pointerleave",
      listener(event) {
        if (event.pointerType !== "mouse") {
          return;
        }

        const element = getTargetElement(event);

        if (element !== currentElement) {
          return;
        }

        const { relatedTarget } = event;

        const ancestor = getClosestAncestorUnderPointer(element, relatedTarget);

        if (ancestor) {
          show(ancestor);

          return;
        }

        pointerOverElement = false;
        scheduleHide();
      },
    },
  });

  const overlayAbortControllers = new Map<HTMLElement, AbortController>();

  const addOverlay = (overlay: HTMLElement) => {
    if (overlayAbortControllers.has(overlay)) {
      return;
    }

    const overlayAbortController = new AbortController();
    const { signal } = overlayAbortController;

    overlayAbortControllers.set(overlay, overlayAbortController);

    overlay.addEventListener(
      "pointerenter",
      (event) => {
        if (event.pointerType !== "mouse") {
          return;
        }

        hoveredOverlays.add(overlay);
        cancelHide();
      },
      { signal },
    );

    overlay.addEventListener(
      "pointerleave",
      (event) => {
        if (event.pointerType !== "mouse") {
          return;
        }

        hoveredOverlays.delete(overlay);
        scheduleHide();
      },
      { signal },
    );

    overlay.addEventListener(
      "dragstart",
      () => {
        draggedOverlays.add(overlay);
        cancelHide();
      },
      { signal },
    );

    overlay.addEventListener(
      "dragend",
      () => {
        draggedOverlays.delete(overlay);
        scheduleHide();
      },
      { signal },
    );

    overlay.addEventListener(
      "focusin",
      () => {
        focusedOverlays.add(overlay);
        cancelHide();
      },
      { signal },
    );

    overlay.addEventListener(
      "focusout",
      () => {
        focusedOverlays.delete(overlay);
        scheduleHide();
      },
      { signal },
    );
  };

  const removeOverlay = (overlay: HTMLElement) => {
    const overlayAbortController = overlayAbortControllers.get(overlay);

    if (!overlayAbortController) {
      return;
    }

    overlayAbortController.abort();
    overlayAbortControllers.delete(overlay);

    hoveredOverlays.delete(overlay);
    focusedOverlays.delete(overlay);
    draggedOverlays.delete(overlay);
  };

  const addOverlays = (...elements: HTMLElement[]) => {
    for (const element of elements) {
      addOverlay(element);
    }
  };

  const removeOverlays = (...elements: HTMLElement[]) => {
    for (const element of elements) {
      removeOverlay(element);
    }

    scheduleHide();
  };

  addOverlays(...overlays);

  return {
    getCurrentElement: () => currentElement,
    addOverlays,
    removeOverlays,
    cleanup: () => {
      unsubscribePointerEnter();
      unsubscribePointerLeave();

      for (const overlayAbortController of overlayAbortControllers.values()) {
        overlayAbortController.abort();
      }

      overlayAbortControllers.clear();
      cancelHide();
    },
  };
};
