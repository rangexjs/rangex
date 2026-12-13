import {
  createBeamText,
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createContentLine,
  createHTMLLayout,
  createNestedEditable,
} from "@rangex/core";

import { blockQuoteDefinition } from "../BlockQuoteDefinition";
import { createBlockQuoteStorage } from "../BlockQuoteStorage";
import type { CreateBlockQuoteParams, CreateBlockQuoteResult } from "./CreateBlockQuote-types";

/*
 * Builds a block quote component wrapping a `blockquote` element with an editable text area (by the
 * blockQuoteDefinition), holding the given child lines or a single empty one.
 */
export const createBlockQuote = ({
  childNodes = [createContentLine({ localName: "p", childNodes: [createBeamText({})] })],
}: CreateBlockQuoteParams): CreateBlockQuoteResult => {
  const nestedEditable = createNestedEditable({
    ...blockQuoteDefinition.nestedEditable,
    childNodes,
  });

  return createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...blockQuoteDefinition.blockComponent,
      customStorage: createBlockQuoteStorage(),
      childNodes: [
        createHTMLLayout({
          localName: "blockquote",
          childNodes: [nestedEditable],
        }),
      ],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });
};
