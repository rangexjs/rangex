import type { CodeBlockConfigPort } from "#adapters/CodeBlock";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleCodeBlockPlacementStateParams {
  configPort: CodeBlockConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
