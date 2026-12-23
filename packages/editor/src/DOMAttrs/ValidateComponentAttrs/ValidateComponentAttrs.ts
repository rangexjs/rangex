import type { ComponentAttrsMismatch, ComponentAttrsShape } from "../_Utilities";
import { validateElementAttrs } from "../ValidateElementAttrs";
import type {
  ValidateComponentAttrsParams,
  ValidateComponentAttrsResult,
} from "./ValidateComponentAttrs-types";

/*
 * Validates every element's attributes of a component (see validateElementAttrs). Returns every failed attribute's
 * mismatch by its element's and its own name, or null when the attributes are valid.
 */
export const validateComponentAttrs = <TComponentAttrsShape extends ComponentAttrsShape>({
  componentAttrs,
  componentAttrsShape,
  componentAttrValidators,
}: ValidateComponentAttrsParams<TComponentAttrsShape>): ValidateComponentAttrsResult<TComponentAttrsShape> => {
  const componentMismatch: ComponentAttrsMismatch<TComponentAttrsShape> = {};

  for (const elementName in componentAttrsShape) {
    const elementMismatches = validateElementAttrs({
      elementAttrs: componentAttrs[elementName],
      elementAttrsShape: componentAttrsShape[elementName],
      elementAttrValidators: componentAttrValidators[elementName],
    });

    if (elementMismatches) {
      componentMismatch[elementName] = elementMismatches;
    }
  }

  const failedElementNames = Object.keys(componentMismatch);

  if (failedElementNames.length > 0) {
    return componentMismatch;
  }

  return null;
};
