import type { TodoList as TodoListExtension } from "#extensions";

import { createServerExtension } from "../../ServerStubs";

export const TodoList: typeof TodoListExtension = createServerExtension;
export type { TodoListSchema } from "@rangex/editor/todo-list";
export { createTodoListSchema } from "@rangex/editor/todo-list";
