import {
  createContentLine,
  createFormattableTexts,
  createInlineComponent,
  createNestedEditable,
} from "@rangex/core";

import { mentionDefinition } from "../MentionDefinition";
import { createMentionStorage } from "../MentionStorage";
import type { CreateMentionParams, CreateMentionResult } from "./CreateMention-types";

/*
 * Builds an inline mention component displaying its displayText as formattable text and storing the referenced
 * user id.
 */
export const createMention = ({
  userId,
  displayText,
}: CreateMentionParams): CreateMentionResult => {
  return createInlineComponent({
    ...mentionDefinition.inlineComponent,
    customStorage: createMentionStorage({ userId }),
    childNodes: [
      createNestedEditable({
        ...mentionDefinition.nestedEditable,
        childNodes: [
          createContentLine({
            localName: "span",
            childNodes: [...createFormattableTexts({ data: displayText })],
          }),
        ],
      }),
    ],
  });
};
