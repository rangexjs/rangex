import type { EditorAPI } from "@rangex/core";

import type {
  AccordionItemConfigPort,
  AccordionItemPlacementOption,
} from "#adapters/AccordionItem";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleAccordionItemPlacementParams {
  configPort: AccordionItemConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
}

export interface IsValidPlacementParams extends AccordionItemPlacementOption {
  configPort: AccordionItemConfigPort;
}

export type IsValidPlacementResult = boolean;
