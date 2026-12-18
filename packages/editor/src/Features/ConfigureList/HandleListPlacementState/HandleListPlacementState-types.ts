import type { ListConfigPort } from "#adapters/List";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleListPlacementStateParams {
  configPort: ListConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
