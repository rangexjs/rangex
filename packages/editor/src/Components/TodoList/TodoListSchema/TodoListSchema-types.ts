import type { ComponentSchema } from "../../_Utilities";
import type { todoListDefinition } from "../TodoListDefinition";
import type { TodoListAttrValidators } from "../TodoListDOMAttrs";

export interface TodoListSchema extends ComponentSchema<
  typeof todoListDefinition.blockComponent.name
> {
  attrValidators: TodoListAttrValidators;
}

export type CreateTodoListSchemaResult = TodoListSchema;
