import type { EditorAPI } from "@rangex/core";

import type {
  AccordionItemConfigPort,
  AccordionItemPlacementOption,
} from "#adapters/AccordionItem";
import type { GetAccordionItemPartsResult } from "#components/AccordionItem";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleAccordionItemPlacementParams {
  configPort: AccordionItemConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}

export interface CreateValidAccordionItemParams extends AccordionItemPlacementOption {
  configPort: AccordionItemConfigPort;
}

export type CreateValidAccordionItemResult = GetAccordionItemPartsResult | null;
