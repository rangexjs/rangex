import type { ComponentAttrsShape } from "../_Utilities";
import { writeElementAttrs } from "../WriteElementAttrs";
import type { WriteComponentAttrsParams } from "./WriteComponentAttrs-types";

/*
 * Writes every element's attributes of a component (see writeElementAttrs).
 */
export const writeComponentAttrs = <TComponentAttrsShape extends ComponentAttrsShape>({
  componentElements,
  componentAttrs,
}: WriteComponentAttrsParams<TComponentAttrsShape>) => {
  for (const elementName in componentAttrs) {
    writeElementAttrs({
      element: componentElements[elementName],
      elementAttrs: componentAttrs[elementName],
    });
  }
};
