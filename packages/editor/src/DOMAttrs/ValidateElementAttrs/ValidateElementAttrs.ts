import { assertNever } from "#utilities";

import type { ElementAttrsMismatch } from "../_Utilities";
import { validateElementAttrsPatch } from "../ValidateElementAttrsPatch";
import type {
  ValidateElementAttrsParams,
  ValidateElementAttrsResult,
} from "./ValidateElementAttrs-types";

// Own keys only, so an attribute named like an Object.prototype member (e.g. "constructor") isn't found there
const getOwn = <Value>(record: Partial<Record<string, Value>>, key: string): Value | undefined =>
  Object.hasOwn(record, key) ? record[key] : undefined;

/*
 * Validates an element's attributes by its shape and validators: the given ones as validateElementAttrsPatch does, then
 * every required one must be set. An attribute that is null or undefined isn't set. Returns every failed attribute's
 * mismatch by its name, or null when the attributes are valid.
 */
export const validateElementAttrs = ({
  elementAttrs,
  elementAttrsShape,
  elementAttrValidators,
}: ValidateElementAttrsParams): ValidateElementAttrsResult => {
  const patchMismatches = validateElementAttrsPatch({
    elementAttrsPatch: elementAttrs,
    elementAttrsShape,
    elementAttrValidators,
  });

  const missingMismatches = new Map<string, ElementAttrsMismatch>();

  for (const [attrName, requirement] of Object.entries(elementAttrsShape)) {
    if (requirement === "optional") {
      continue;
    }

    if (requirement === "required") {
      const value = getOwn(elementAttrs, attrName);

      if (value === undefined || value === null) {
        missingMismatches.set(attrName, { kind: "missing-attr", attrName });
      }

      continue;
    }

    assertNever(requirement);
  }

  if (patchMismatches || missingMismatches.size > 0) {
    const missingMismatchesByName = Object.fromEntries(missingMismatches);
    const elementMismatches = { ...patchMismatches, ...missingMismatchesByName };

    return elementMismatches;
  }

  return null;
};
