import type { CodeBlockConfigPort } from "#adapters/CodeBlock";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleCodeBlockSelectionStateParams {
  configPort: CodeBlockConfigPort;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
