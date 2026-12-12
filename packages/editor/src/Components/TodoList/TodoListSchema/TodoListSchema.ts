import { todoListDefinition } from "../TodoListDefinition";
import { createTodoListAttrValidators } from "../TodoListDOMAttrs";
import { validateTodoListDraft } from "../ValidateTodoListDraft";
import type { CreateTodoListSchemaResult, TodoListSchema } from "./TodoListSchema-types";

/*
 * Creates the TodoList's ComponentSchema: its attribute validators (see createTodoListAttrValidators), and the
 * snapshot validator that checks the TodoLists by them.
 */
export const createTodoListSchema = (): CreateTodoListSchemaResult => {
  const todoListAttrValidators = createTodoListAttrValidators({});

  const todoListSchema: TodoListSchema = {
    name: todoListDefinition.blockComponent.name,
    attrValidators: todoListAttrValidators,
    validate: ({ componentDraft }) =>
      validateTodoListDraft({ componentDraft, attrValidators: todoListAttrValidators }),
  };

  return todoListSchema;
};
