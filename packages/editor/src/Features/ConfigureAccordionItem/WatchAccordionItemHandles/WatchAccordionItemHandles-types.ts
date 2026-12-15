import type { EditorAPI } from "@rangex/core";

import type { AccordionItemConfigPort } from "#adapters/AccordionItem";
import type { AccordionItemAttrValidators } from "#components/AccordionItem";

export interface WatchAccordionItemHandlesParams {
  configPort: AccordionItemConfigPort;
  editorAPI: EditorAPI;
  attrValidators: AccordionItemAttrValidators;
}

export type WatchAccordionItemHandlesResult = () => void;
