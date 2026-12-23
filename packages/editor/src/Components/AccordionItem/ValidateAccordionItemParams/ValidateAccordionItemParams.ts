import { validateComponentAttrs, validateComponentAttrsPatch } from "#dom-attrs";

import { collectMismatches } from "../../_Utilities";
import { accordionItemAttrsShape } from "../AccordionItemDOMAttrs";
import type {
  AccordionItemParamsMismatches,
  ValidateAccordionItemParamsParams,
  ValidateAccordionItemParamsResult,
  ValidateAccordionItemPartialParamsParams,
  ValidateAccordionItemPartialParamsResult,
} from "./ValidateAccordionItemParams-types";

/*
 * Validates every param an accordion item is placed (inserted, wrapped or turned into) with, so a missing required
 * attribute fails too. Returns every failed param's mismatch by the param's name, or null when an accordion item can be
 * placed with them.
 */
export const validateAccordionItemParams = ({
  attrValidators,
  attrs,
}: ValidateAccordionItemParamsParams): ValidateAccordionItemParamsResult => {
  const attrsMismatch = validateComponentAttrs({
    componentAttrs: attrs,
    componentAttrsShape: accordionItemAttrsShape,
    componentAttrValidators: attrValidators,
  });

  const mismatches = collectMismatches<AccordionItemParamsMismatches>({ attrs: attrsMismatch });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, and neither is an attribute left out of attrs. Returns
 * every failed param's mismatch by the param's name, or null when the given ones are valid.
 */
export const validateAccordionItemPartialParams = ({
  attrValidators,
  attrs,
}: ValidateAccordionItemPartialParamsParams): ValidateAccordionItemPartialParamsResult => {
  const attrsMismatch =
    attrs === undefined
      ? null
      : validateComponentAttrsPatch({
          componentAttrsPatch: attrs,
          componentAttrsShape: accordionItemAttrsShape,
          componentAttrValidators: attrValidators,
        });

  const mismatches = collectMismatches<AccordionItemParamsMismatches>({ attrs: attrsMismatch });

  return mismatches;
};
