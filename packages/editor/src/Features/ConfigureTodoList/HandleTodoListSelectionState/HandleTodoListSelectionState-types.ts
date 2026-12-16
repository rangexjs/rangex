import type { TodoListConfigPort } from "#adapters/TodoList";
import type { EditorStore } from "#editor-store";
import type { ComponentLookup } from "#engine-links";

export interface HandleTodoListSelectionStateParams {
  configPort: TodoListConfigPort;
  editorStore: EditorStore;
  componentLookup: ComponentLookup;
}
