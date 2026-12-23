import { Emoji as EmojiFactory } from "@rangex/editor/emoji";

import { EmojiCaretMenu } from "#features";

import type { Extension } from "../_Utilities";
import { defaultEmojiItems } from "./Emoji-default";
import type { EmojiExtensionSettings, EmojiUISettings, FindEmojiByNameParams } from "./Emoji-types";

const findEmojiByName = ({ items, name }: FindEmojiByNameParams): string | null => {
  const lowerCaseName = name.toLowerCase();
  const item = items.find((item) => item.name === lowerCaseName);

  if (!item) {
    return null;
  }

  return item.emoji;
};

export const Emoji = (
  settings: EmojiExtensionSettings,
  uiSettings: EmojiUISettings = {},
): Extension => {
  const { resolveShortcode = (name) => findEmojiByName({ items, name }) } = settings;
  const { items = defaultEmojiItems } = uiSettings;

  return {
    createAdapter: () => EmojiFactory({ resolveShortcode }),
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
