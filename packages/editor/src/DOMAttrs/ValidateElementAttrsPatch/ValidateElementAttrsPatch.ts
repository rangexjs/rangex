import type { ElementAttrsMismatch } from "../_Utilities";
import type {
  ValidateElementAttrsPatchParams,
  ValidateElementAttrsPatchResult,
} from "./ValidateElementAttrsPatch-types";

// Own keys only, so an attribute named like an Object.prototype member (e.g. "constructor") isn't found there
const getOwn = <Value>(record: Partial<Record<string, Value>>, key: string): Value | undefined =>
  Object.hasOwn(record, key) ? record[key] : undefined;

/*
 * Validates only the given attributes of an element by its shape and validators: every attribute must be in the shape,
 * and every set one must pass its validator. A required attribute that isn't given isn't checked. An attribute that is
 * null or undefined isn't set. Returns every failed attribute's mismatch by its name, or null when the attributes are
 * valid.
 */
export const validateElementAttrsPatch = ({
  elementAttrsPatch,
  elementAttrsShape,
  elementAttrValidators,
}: ValidateElementAttrsPatchParams): ValidateElementAttrsPatchResult => {
  const mismatches = new Map<string, ElementAttrsMismatch>();

  for (const [attrName, value] of Object.entries(elementAttrsPatch)) {
    const requirement = getOwn(elementAttrsShape, attrName);

    if (!requirement) {
      mismatches.set(attrName, { kind: "unknown-attr", attrName });
      continue;
    }

    if (value === undefined || value === null) {
      continue;
    }

    const validateAttr = getOwn(elementAttrValidators, attrName);

    if (!validateAttr) {
      throw new Error(`Attribute "${attrName}" has no validator.`);
    }

    const validationFailed = validateAttr({ value });

    if (validationFailed) {
      mismatches.set(attrName, { kind: "invalid-attr", attrName, validationFailed });
    }
  }

  if (mismatches.size > 0) {
    const elementMismatches = Object.fromEntries(mismatches);

    return elementMismatches;
  }

  return null;
};
