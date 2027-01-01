import type { EditorAPI } from "@rangex/core";

import type { TodoListConfigPort } from "#adapters/TodoList";
import type { EditorStore } from "#editor-store";

export interface WatchTodoListHandlesParams {
  configPort: TodoListConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}

export type WatchTodoListHandlesResult = () => void;
