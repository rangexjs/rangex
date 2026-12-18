import type { EditorAPI } from "@rangex/core";

import type { TodoListConfigPort } from "#adapters/TodoList";

export interface WatchTodoListHandlesParams {
  configPort: TodoListConfigPort;
  editorAPI: EditorAPI;
}

export type WatchTodoListHandlesResult = () => void;
