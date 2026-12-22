import type { CaretMenuConfigPort, CaretMenuPublicPort, CreateAdapterParams } from "../_Utilities";

export type OnSelectCallbackFn = (emoji: string) => void;

/*
 * Returns the emoji of a shortcode's name (e.g. "sob" for ":sob:"), or null if there is none.
 */
export type ResolveShortcodeFn = (name: string) => string | null;

export interface EmojiConfigPortProps {
  readonly caretMenu: CaretMenuConfigPort;
  readonly resolveShortcode: ResolveShortcodeFn;

  onSelect(callback: OnSelectCallbackFn): () => void;
}

export interface EmojiConfigPort extends EmojiConfigPortProps {}

export interface EmojiPublicPortProps {
  readonly caretMenu: CaretMenuPublicPort;

  select(emoji: string): void;
}

export interface EmojiPublicPort extends EmojiPublicPortProps {}

export interface EmojiAdapter {
  configPort: EmojiConfigPort;
  publicPort: EmojiPublicPort;
}

export interface EmojiSettings {
  resolveShortcode?: ResolveShortcodeFn;
}

export interface CreateEmojiAdapterParams extends CreateAdapterParams<EmojiSettings> {}

export interface CreateEmojiAdapterResult extends EmojiAdapter {}
