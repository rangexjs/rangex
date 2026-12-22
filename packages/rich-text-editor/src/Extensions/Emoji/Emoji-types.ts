import type { EmojiItems, EmojiUIOptions } from "#context";

export interface EmojiExtensionSettings extends Partial<EmojiUIOptions> {}

export interface FindEmojiByNameParams {
  items: EmojiItems;
  name: string;
}
