import { Emoji as EmojiFactory } from "@rangex/editor/emoji";

import { EmojiCaretMenu } from "#features";

import type { Extension } from "../_Utilities";
import { defaultEmojiItems } from "./Emoji-default";
import type { EmojiExtensionSettings, FindEmojiByNameParams } from "./Emoji-types";

const findEmojiByName = ({ items, name }: FindEmojiByNameParams): string | null => {
  const lowerCaseName = name.toLowerCase();
  const item = items.find((item) => item.name === lowerCaseName);

  if (!item) {
    return null;
  }

  return item.emoji;
};

export const Emoji = (settings: EmojiExtensionSettings): Extension => {
  const { items = defaultEmojiItems } = settings;

  return {
    createAdapter: () =>
      EmojiFactory({
        resolveShortcode: (name) => findEmojiByName({ items, name }),
      }),
    components: {
      toolbarButtons: {},
      floatingComponents: [EmojiCaretMenu],
      statusBarComponents: [],
    },
    uiOptions: {
      emoji: { items },
    },
  };
};
