import type { SeparatorConfigPort } from "#adapters/Separator";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleSeparatorPlacementStateParams {
  configPort: SeparatorConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
