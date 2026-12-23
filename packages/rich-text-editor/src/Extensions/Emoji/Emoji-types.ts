import type { EmojiSettings } from "@rangex/editor/emoji";

import type { EmojiItems, EmojiUIOptions } from "#context";

export interface EmojiExtensionSettings extends EmojiSettings {}

export interface EmojiUISettings extends Partial<EmojiUIOptions> {}

export interface FindEmojiByNameParams {
  items: EmojiItems;
  name: string;
}
