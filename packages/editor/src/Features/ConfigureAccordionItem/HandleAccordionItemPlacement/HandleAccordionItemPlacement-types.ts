import type { EditorAPI } from "@rangex/core";

import type {
  AccordionItemConfigPort,
  AccordionItemPlacementOption,
} from "#adapters/AccordionItem";
import type { AccordionItemAttrValidators } from "#components/AccordionItem";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleAccordionItemPlacementParams {
  configPort: AccordionItemConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
  attrValidators: AccordionItemAttrValidators;
}

export interface CanPlaceAccordionItemParams extends AccordionItemPlacementOption {
  selectionAllowed: boolean;
  attrValidators: AccordionItemAttrValidators;
}

export type CanPlaceAccordionItemResult = boolean;
