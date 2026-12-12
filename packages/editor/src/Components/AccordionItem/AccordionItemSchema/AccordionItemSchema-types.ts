import type { ComponentSchema } from "../../_Utilities";
import type { accordionItemDefinition } from "../AccordionItemDefinition";
import type {
  AccordionItemAttrValidators,
  CreateAccordionItemAttrValidatorsParams,
} from "../AccordionItemDOMAttrs";

export interface AccordionItemSchema extends ComponentSchema<
  typeof accordionItemDefinition.blockComponent.name
> {
  attrValidators: AccordionItemAttrValidators;
}

export interface CreateAccordionItemSchemaParams {
  attrValidators?: CreateAccordionItemAttrValidatorsParams;
}

export type CreateAccordionItemSchemaResult = AccordionItemSchema;
