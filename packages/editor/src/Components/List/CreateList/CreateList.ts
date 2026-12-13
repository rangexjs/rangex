import {
  createBeamText,
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createContentLine,
  createList as createEngineList,
  createListItem,
  createNestedEditable,
} from "@rangex/core";

import { listDefinition } from "../ListDefinition";
import { createListStorage } from "../ListStorage";
import type { CreateListParams, CreateListResult } from "./CreateList-types";

/*
 * Builds a list block component by the listDefinition, ordered or unordered by the given localName, with one item per
 * given child line, or a single empty item when none are provided.
 */
export const createList = ({
  localName,
  childNodes = [createContentLine({ localName: "p", childNodes: [createBeamText({})] })],
}: CreateListParams): CreateListResult => {
  const list = createEngineList({
    ...listDefinition.list,
    localName,
    childNodes: childNodes.map((line) =>
      createListItem({
        childNodes: [
          createNestedEditable({
            ...listDefinition.itemNestedEditable,
            childNodes: [line],
          }),
        ],
      }),
    ),
  });

  return createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...listDefinition.blockComponent,
      customStorage: createListStorage(),
      childNodes: [list],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });
};
