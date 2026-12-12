import {
  createBeamText,
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createContentLine,
  createHTMLLayout,
  createList,
  createListItem,
  createNestedEditable,
} from "@rangex/core";

import { dataPartName, todoCheckboxPart } from "#constants";

import { todoListDefinition } from "../TodoListDefinition";
import { createTodoListStorage } from "../TodoListStorage";
import type { CreateTodoListParams, CreateTodoListResult } from "./CreateTodoList-types";

/*
 * Builds a todo list block component: an unordered list with one item per given child line
 * (or a single empty one), each getting a checkbox before the editable line content.
 */
export const createTodoList = ({
  childNodes = [createContentLine({ localName: "p", childNodes: [createBeamText({})] })],
}: CreateTodoListParams): CreateTodoListResult => {
  const list = createList({
    ...todoListDefinition.list,
    childNodes: childNodes.map((line) =>
      createListItem({
        childNodes: [
          createHTMLLayout({
            localName: "input",
            domAttrs: {
              type: "checkbox",
              [dataPartName]: todoCheckboxPart.name,
            },
            childNodes: [],
          }),
          createNestedEditable({
            ...todoListDefinition.itemNestedEditable,
            childNodes: [line],
          }),
        ],
      }),
    ),
  });

  return createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...todoListDefinition.blockComponent,
      customStorage: createTodoListStorage(),
      childNodes: [list],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });
};
