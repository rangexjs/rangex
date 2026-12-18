import type { BlockQuoteConfigPort } from "#adapters/BlockQuote";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleBlockQuoteSelectionStateParams {
  configPort: BlockQuoteConfigPort;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
