import type { LinkConfigPort } from "#adapters/Link";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleLinkSelectionStateParams {
  configPort: LinkConfigPort;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
