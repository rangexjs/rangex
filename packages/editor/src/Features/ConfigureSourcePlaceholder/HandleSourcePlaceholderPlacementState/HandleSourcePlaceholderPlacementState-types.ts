import type { SourcePlaceholderConfigPort } from "#adapters/SourcePlaceholder";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleSourcePlaceholderPlacementStateParams {
  configPort: SourcePlaceholderConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
