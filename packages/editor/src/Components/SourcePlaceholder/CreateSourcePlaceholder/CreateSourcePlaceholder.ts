import {
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createDetachedContext,
} from "@rangex/core";

import { sourcePlaceholderDefinition } from "../SourcePlaceholderDefinition";
import { createSourcePlaceholderStorage } from "../SourcePlaceholderStorage";
import type { CreateSourcePlaceholderResult } from "./CreateSourcePlaceholder-types";

/*
 * Builds an unresolved source placeholder block component, exposing a single `slot` child
 * that a picker UI can later mount into once a concrete source type is chosen.
 */
export const createSourcePlaceholder = (): CreateSourcePlaceholderResult => {
  const blockComponentLine = createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...sourcePlaceholderDefinition.blockComponent,
      customStorage: createSourcePlaceholderStorage(),
      childNodes: [createDetachedContext({ localName: "slot" })],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });

  return blockComponentLine;
};
