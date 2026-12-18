import type { TableConfigPort } from "#adapters/Table";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleTableSelectionStateParams {
  configPort: TableConfigPort;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
