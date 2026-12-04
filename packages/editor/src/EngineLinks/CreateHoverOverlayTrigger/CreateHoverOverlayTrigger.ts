import { type EditorElement, isEditorElement, isEditorNode } from "@rangex/core";

import type {
  CreateHoverOverlayTriggerParams,
  CreateHoverOverlayTriggerResult,
} from "./CreateHoverOverlayTrigger-types";

const defaultHideDelayMs = 100;

/**
 * Shows an overlay for the hovered element that `when` accepts, and hides it `hideDelayMs` after the pointer and focus
 * have left both the element and the overlay, and no drag started from the overlay is running. Moving into a nested
 * accepted element switches the overlay to it, and moving back out switches it to the closest accepted ancestor under
 * the pointer. The handler decides when to show and hide, `onShow`/`onClose` decide how. Returns the current element's
 * getter and a cleanup function.
 */
export const createHoverOverlayTrigger = <T extends EditorElement>({
  editorAPI,
  when,
  overlay,
  extraElements = [],
  hideDelayMs = defaultHideDelayMs,
  onShow,
  onClose,
}: CreateHoverOverlayTriggerParams<T>): CreateHoverOverlayTriggerResult<T> => {
  let currentElement: T | null = null;
  let hideTimeoutId = NaN;
  let pointerOver = false;
  let focusWithin = false;
  let dragging = false;

  const trackedElements = [overlay, ...extraElements];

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
    if (pointerOver || focusWithin || dragging) {
      return;
    }

    cancelHide();

    hideTimeoutId = setTimeout(() => {
      if (!currentElement) {
        return;
      }

      onClose({ element: currentElement });

      currentElement = null;
      pointerOver = false;
      focusWithin = false;
      dragging = false;
    }, hideDelayMs);
  };

  const show = (element: T) => {
    pointerOver = true;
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

        pointerOver = false;
        scheduleHide();
      },
    },
  });

  const abortController = new AbortController();
  const { signal } = abortController;

  for (const trackedElement of trackedElements) {
    trackedElement.addEventListener(
      "pointerenter",
      () => {
        pointerOver = true;
        cancelHide();
      },
      { signal },
    );

    trackedElement.addEventListener(
      "pointerleave",
      () => {
        pointerOver = false;
        scheduleHide();
      },
      { signal },
    );

    trackedElement.addEventListener(
      "dragstart",
      () => {
        dragging = true;
        cancelHide();
      },
      { signal },
    );

    trackedElement.addEventListener(
      "dragend",
      () => {
        dragging = false;
        scheduleHide();
      },
      { signal },
    );

    trackedElement.addEventListener(
      "focusin",
      () => {
        focusWithin = true;
        cancelHide();
      },
      { signal },
    );

    trackedElement.addEventListener(
      "focusout",
      (event) => {
        const { relatedTarget } = event;

        if (
          relatedTarget instanceof Node &&
          trackedElements.some((element) => element.contains(relatedTarget))
        ) {
          return;
        }

        focusWithin = false;
        scheduleHide();
      },
      { signal },
    );
  }

  return {
    getCurrentElement: () => currentElement,
    cleanup: () => {
      unsubscribePointerEnter();
      unsubscribePointerLeave();
      abortController.abort();
      cancelHide();
    },
  };
};
