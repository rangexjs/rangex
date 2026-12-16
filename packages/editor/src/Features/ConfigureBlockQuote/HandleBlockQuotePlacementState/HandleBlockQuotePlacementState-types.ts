import type { BlockQuoteConfigPort } from "#adapters/BlockQuote";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleBlockQuotePlacementStateParams {
  configPort: BlockQuoteConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
