import type { EditorAPI } from "@rangex/core";

import type { AccordionItemConfigPort } from "#adapters/AccordionItem";
import type { AccordionItemAttrValidators } from "#components/AccordionItem";
import type { EditorStore } from "#editor-store";

export interface WatchAccordionItemHandlesParams {
  configPort: AccordionItemConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  attrValidators: AccordionItemAttrValidators;
}

export type WatchAccordionItemHandlesResult = () => void;
