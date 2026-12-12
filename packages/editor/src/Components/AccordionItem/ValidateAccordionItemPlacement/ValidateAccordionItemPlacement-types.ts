import type {
  AccordionItemAttrs,
  AccordionItemAttrsMismatch,
  AccordionItemAttrValidators,
} from "../AccordionItemDOMAttrs";

export interface ValidateAccordionItemPlacementParams {
  attrValidators: AccordionItemAttrValidators;
  attrs: AccordionItemAttrs;
}

export type ValidateAccordionItemPlacementResult = AccordionItemAttrsMismatch | null;
