import {
  createBlockComponent,
  createBlockComponentLine,
  createBlockComponentTextHolder,
  createHTMLLayout,
} from "@rangex/core";

import { audioDefinition } from "#constants";
import { toDOMAttrs } from "#dom-attrs";
import { createAudioStorage } from "#storage";

import type { CreateAudioParams, CreateAudioResult } from "./CreateAudio-types";

/*
 * Builds an audio block component wrapping a `figure`/`audio` element, with the given attributes of its line, block
 * and `audio`, and the file id its storage holds. They aren't validated here.
 */
export const createAudio = ({ attrs, fileId }: CreateAudioParams): CreateAudioResult => {
  return createBlockComponentLine({
    domAttrs: toDOMAttrs(attrs.line),
    leftBlockComponentTextHolder: createBlockComponentTextHolder({}),
    blockComponent: createBlockComponent({
      ...audioDefinition.blockComponent,
      customStorage: createAudioStorage({ fileId }),
      domAttrs: toDOMAttrs(attrs.block),
      childNodes: [
        createHTMLLayout({
          localName: "figure",
          childNodes: [
            createHTMLLayout({
              localName: "audio",
              domAttrs: toDOMAttrs(attrs.audio),
              childNodes: [],
            }),
          ],
        }),
      ],
    }),
    rightBlockComponentTextHolder: createBlockComponentTextHolder({}),
  });
};
