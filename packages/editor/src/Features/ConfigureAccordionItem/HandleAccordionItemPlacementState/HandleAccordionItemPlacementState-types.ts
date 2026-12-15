import type { AccordionItemConfigPort } from "#adapters/AccordionItem";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleAccordionItemPlacementStateParams {
  configPort: AccordionItemConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
