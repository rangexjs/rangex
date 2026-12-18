import type { TodoListConfigPort } from "#adapters/TodoList";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";

export interface HandleTodoListPlacementStateParams {
  configPort: TodoListConfigPort;
  editorStore: EditorStore;
  blockComponentPlacement: BlockComponentPlacement;
}
