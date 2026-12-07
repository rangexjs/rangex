import { addERClass } from "#utilities";

import type {
  CreateLiveRegionNamespaceParams,
  LiveRegionNamespace,
} from "./LiveRegionNamespace-types";

/*
 * Owns the editor's visually hidden live region: screen readers announce its text whenever it changes, without moving
 * focus out of the editor. An empty text clears it.
 */
export const createLiveRegionNamespace = ({
  floatingContainer,
}: CreateLiveRegionNamespaceParams): LiveRegionNamespace => {
  const element = document.createElement("div");

  element.setAttribute("aria-live", "polite");
  element.setAttribute("aria-atomic", "true");
  addERClass(element, "visually-hidden");

  floatingContainer.append(element);

  const liveRegionNamespace: LiveRegionNamespace = {
    get text() {
      const text = element.textContent;

      return text;
    },

    set text(value) {
      element.textContent = value;
    },
  };

  return liveRegionNamespace;
};
