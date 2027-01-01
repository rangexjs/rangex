import { findLineAtPoint } from "../_Utilities";
import type { HandleLineTapParams } from "./HandleLineTap-types";

/*
 * Shows the overlay for the top-level Line that's tapped with touch or a pen, and hides it on a tap outside both the
 * Lines and the overlay. Scrolling neither shows nor hides it, as it ends with a pointercancel. Returns a cleanup
 * function.
 */
export const handleLineTap = ({
  configPort,
  editorAPI,
  getCurrentLine,
  show,
  hide,
}: HandleLineTapParams) => {
  const insideEvents = new WeakSet<Event>();

  const abortController = new AbortController();
  const { signal } = abortController;

  configPort.element.addEventListener("pointerup", (event) => insideEvents.add(event), {
    capture: true,
    signal,
  });

  document.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerType === "mouse" || insideEvents.has(event)) {
        return;
      }

      const { clientX, clientY } = event;

      const line = findLineAtPoint({ editorAPI, clientX, clientY });

      if (line === getCurrentLine()) {
        return;
      }

      if (!line) {
        hide();

        return;
      }

      show(line);
    },
    { signal },
  );

  return () => {
    abortController.abort();
  };
};
