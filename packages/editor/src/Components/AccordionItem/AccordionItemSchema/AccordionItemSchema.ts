import { accordionItemDefinition } from "../AccordionItemDefinition";
import { createAccordionItemAttrValidators } from "../AccordionItemDOMAttrs";
import { validateAccordionItemDraft } from "../ValidateAccordionItemDraft";
import type {
  AccordionItemSchema,
  CreateAccordionItemSchemaParams,
  CreateAccordionItemSchemaResult,
} from "./AccordionItemSchema-types";

/*
 * Creates the AccordionItem's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createAccordionItemAttrValidators), and the snapshot validator that checks the AccordionItems by them.
 */
export const createAccordionItemSchema = ({
  attrValidators = {},
}: CreateAccordionItemSchemaParams = {}): CreateAccordionItemSchemaResult => {
  const accordionItemAttrValidators = createAccordionItemAttrValidators(attrValidators);

  const accordionItemSchema: AccordionItemSchema = {
    name: accordionItemDefinition.blockComponent.name,
    attrValidators: accordionItemAttrValidators,
    validate: ({ componentDraft }) =>
      validateAccordionItemDraft({ componentDraft, attrValidators: accordionItemAttrValidators }),
  };

  return accordionItemSchema;
};
