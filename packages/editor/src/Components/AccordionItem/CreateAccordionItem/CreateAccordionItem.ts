import {
  createBeamText,
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createContentLine,
  createHTMLLayout,
  createNestedEditable,
} from "@rangex/core";

import { toDOMAttrs } from "#dom-attrs";

import { accordionItemDefinition } from "../AccordionItemDefinition";
import { createAccordionItemStorage } from "../AccordionItemStorage";
import type {
  CreateAccordionItemParams,
  CreateAccordionItemResult,
} from "./CreateAccordionItem-types";

/*
 * Builds an accordion item block component: a collapsible `details`/`summary` element with
 * a single-line editable summary, and a multi-line editable body, with the given
 * attributes of its line and `details`. They aren't validated here.
 */
export const createAccordionItem = ({
  attrs,
  childNodes,
}: CreateAccordionItemParams): CreateAccordionItemResult => {
  const summaryNestedEditable = createNestedEditable({
    ...accordionItemDefinition.summaryNestedEditable,
    childNodes: [createContentLine({ localName: "p", childNodes: [createBeamText({})] })],
  });

  const bodyNestedEditable = createNestedEditable({
    ...accordionItemDefinition.bodyNestedEditable,
    childNodes: childNodes ?? [
      createContentLine({ localName: "p", childNodes: [createBeamText({})] }),
    ],
  });

  const blockComponentLine = createBlockComponentLine({
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...accordionItemDefinition.blockComponent,
      customStorage: createAccordionItemStorage(),
      childNodes: [
        createHTMLLayout({
          localName: "details",
          domAttrs: toDOMAttrs(attrs.details),
          childNodes: [
            createHTMLLayout({
              localName: "summary",
              childNodes: [summaryNestedEditable],
            }),
            bodyNestedEditable,
          ],
        }),
      ],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });

  return blockComponentLine;
};
