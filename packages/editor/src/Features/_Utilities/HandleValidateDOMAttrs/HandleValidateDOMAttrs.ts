import { type ComponentAttrsShape, validateComponentAttrsPatch } from "#dom-attrs";

import type { HandleValidateDOMAttrsParams } from "./HandleValidateDOMAttrs-types";

/*
 * Registers the port's validateDOMAttrs: it normalizes the given attributes, then checks only them.
 */
export const handleValidateDOMAttrs = <TShape extends ComponentAttrsShape>({
  configPort,
  componentAttrsShape,
  componentAttrValidators,
  normalizeDOMAttrs = (domAttrs) => domAttrs,
}: HandleValidateDOMAttrsParams<TShape>) => {
  configPort.registerValidateDOMAttrs((patch) => {
    const normalizedPatch = normalizeDOMAttrs(patch);

    const mismatch = validateComponentAttrsPatch({
      componentAttrsPatch: normalizedPatch,
      componentAttrsShape,
      componentAttrValidators,
    });

    return mismatch;
  });
};
