import {
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createHTMLLayout,
} from "@rangex/core";

import { toDOMAttrs } from "#dom-attrs";

import { videoDefinition } from "../VideoDefinition";
import { createVideoStorage } from "../VideoStorage";
import type { CreateVideoParams, CreateVideoResult } from "./CreateVideo-types";

/*
 * Builds a video block component wrapping a `figure`/`video` element, with the given attributes of its line, block and
 * `video`, and the file id its storage holds. They aren't validated here.
 */
export const createVideo = ({ attrs, fileId }: CreateVideoParams): CreateVideoResult => {
  return createBlockComponentLine({
    domAttrs: toDOMAttrs(attrs.line),
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...videoDefinition.blockComponent,
      customStorage: createVideoStorage({ fileId }),
      domAttrs: toDOMAttrs(attrs.block),
      childNodes: [
        createHTMLLayout({
          localName: "figure",
          childNodes: [
            createHTMLLayout({
              localName: "video",
              domAttrs: toDOMAttrs(attrs.video),
              childNodes: [],
            }),
          ],
        }),
      ],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });
};
