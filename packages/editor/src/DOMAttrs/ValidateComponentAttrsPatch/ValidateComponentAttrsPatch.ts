import type { ComponentAttrsMismatch, ComponentAttrsShape } from "../_Utilities";
import { validateElementAttrsPatch } from "../ValidateElementAttrsPatch";
import type {
  ValidateComponentAttrsPatchParams,
  ValidateComponentAttrsPatchResult,
} from "./ValidateComponentAttrsPatch-types";

/*
 * Validates only the given attributes of a component (see validateElementAttrsPatch): an element left out isn't checked.
 * Returns every failed attribute's mismatch by its element's and its own name, or null when the attributes are valid.
 */
export const validateComponentAttrsPatch = <TComponentAttrsShape extends ComponentAttrsShape>({
  componentAttrsPatch,
  componentAttrsShape,
  componentAttrValidators,
}: ValidateComponentAttrsPatchParams<TComponentAttrsShape>): ValidateComponentAttrsPatchResult<TComponentAttrsShape> => {
  const componentMismatch: ComponentAttrsMismatch<TComponentAttrsShape> = {};

  for (const elementName in componentAttrsShape) {
    const elementAttrsPatch = componentAttrsPatch[elementName];

    if (!elementAttrsPatch) {
      continue;
    }

    const elementMismatches = validateElementAttrsPatch({
      elementAttrsPatch,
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
