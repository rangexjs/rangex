import {
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createHTMLLayout,
} from "@rangex/core";

import { separatorDefinition } from "#constants";
import { createSeparatorStorage } from "#storage";

import type { CreateSeparatorResult } from "./CreateSeparator-types";

/*
 * Builds a separator block component wrapping a simple `hr` element.
 */
export const createSeparator = (): CreateSeparatorResult => {
  const blockComponentLine = createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...separatorDefinition.blockComponent,
      customStorage: createSeparatorStorage(),
      childNodes: [
        createHTMLLayout({
          localName: "hr",
          childNodes: [],
        }),
      ],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });

  return blockComponentLine;
};
