import type { AccordionItem as AccordionItemExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const AccordionItem: typeof AccordionItemExtension = createServerExtension;
export type {
  CreateAccordionItemSchemaParams,
  AccordionItemSchema,
} from "@rangex/editor/accordion-item";
export { createAccordionItemSchema } from "@rangex/editor/accordion-item";
