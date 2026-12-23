import type {
  AccordionItemAttrs,
  AccordionItemAttrsMismatch,
  AccordionItemAttrsPatch,
  AccordionItemAttrValidators,
} from "../AccordionItemDOMAttrs";

export interface AccordionItemParamsMismatches {
  attrs?: AccordionItemAttrsMismatch;
}

export interface ValidateAccordionItemParamsParams {
  attrValidators: AccordionItemAttrValidators;
  attrs: AccordionItemAttrs;
}

export type ValidateAccordionItemParamsResult = AccordionItemParamsMismatches | null;

export interface ValidateAccordionItemPartialParamsParams {
  attrValidators: AccordionItemAttrValidators;
  attrs?: AccordionItemAttrsPatch;
}

export type ValidateAccordionItemPartialParamsResult = AccordionItemParamsMismatches | null;
