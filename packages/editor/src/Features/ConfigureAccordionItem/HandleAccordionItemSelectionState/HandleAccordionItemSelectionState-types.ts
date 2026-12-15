import type { AccordionItemConfigPort } from "#adapters/AccordionItem";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleAccordionItemSelectionStateParams {
  configPort: AccordionItemConfigPort;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
