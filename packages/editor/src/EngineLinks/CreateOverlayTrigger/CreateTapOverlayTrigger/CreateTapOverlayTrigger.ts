import { type EditorElement, isEditorElement, isEditorNode } from "@rangex/core";

import type {
  CreateTapOverlayTriggerParams,
  CreateTapOverlayTriggerResult,
} from "./CreateTapOverlayTrigger-types";

/**
 * Shows the overlays for the element that `when` accepts once it's tapped with touch or a pen, and hides them on a tap
 * outside both the element and the overlays. When accepted elements are nested, the innermost one is shown. Scrolling
 * neither shows nor hides them. Returns a cleanup function.
 */
export const createTapOverlayTrigger = <T extends EditorElement>({
  editorAPI,
  when,
  overlays,
  onShow,
  onHide,
}: CreateTapOverlayTriggerParams<T>): CreateTapOverlayTriggerResult => {
  let tappedElement: T | null = null;
  let pendingElement: T | null = null;

  const insideEvents = new WeakSet<Event>();

  const abortController = new AbortController();
  const { signal } = abortController;

  // A pointerup only follows a tap: once the browser starts scrolling, it fires pointercancel instead
  const unsubscribePointerUp = editorAPI.registerDOMEvent({
    when: ({ element }) => when(element),
    eventListener: {
      type: "pointerup",
      listener(event) {
        if (event.pointerType === "mouse" || insideEvents.has(event)) {
          return;
        }

        const { currentTarget } = event;

        if (!(currentTarget && isEditorNode(currentTarget))) {
          throw new Error("CurrentTarget must be an EditorNode.");
        }

        if (!(isEditorElement(currentTarget) && when(currentTarget))) {
          throw new Error("CurrentTarget's type is invalid.");
        }

        insideEvents.add(event);

        pendingElement = currentTarget;
      },
    },
  });

  // The overlays are only shown on click, the tap's last event: shown earlier, an overlay under the finger would get the
  // rest of the tap
  const unsubscribeClick = editorAPI.registerDOMEvent({
    when: ({ element }) => when(element),
    eventListener: {
      type: "click",
      listener({ currentTarget }) {
        if (!pendingElement || currentTarget !== pendingElement) {
          return;
        }

        tappedElement = pendingElement;
        pendingElement = null;

        onShow({ element: tappedElement });
      },
    },
  });

  document.addEventListener(
    "pointerup",
    () => {
      pendingElement = null;
    },
    { capture: true, signal },
  );

  for (const overlay of overlays) {
    overlay.addEventListener("pointerup", (event) => insideEvents.add(event), {
      capture: true,
      signal,
    });
  }

  document.addEventListener(
    "pointerup",
    (event) => {
      if (!tappedElement || event.pointerType === "mouse" || insideEvents.has(event)) {
        return;
      }

      onHide({ element: tappedElement });

      tappedElement = null;
    },
    { signal },
  );

  return {
    cleanup: () => {
      abortController.abort();
      unsubscribePointerUp();
      unsubscribeClick();
    },
  };
};
