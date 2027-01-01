import type { EmojiItems, EmojiUIOptions } from "#context";

export interface EmojiUISettings extends Partial<EmojiUIOptions> {}

export interface FindEmojiByNameParams {
  items: EmojiItems;
  name: string;
}
