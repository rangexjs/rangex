import { createEmitter, extendObjectProperties } from "#utilities";

import { createCaretMenuPort } from "../_Utilities";
import { defaultCaretMenuOptions, defaultResolveShortcode } from "./EmojiAdapter-default";
import type {
  CreateEmojiAdapterParams,
  CreateEmojiAdapterResult,
  EmojiConfigPort,
  EmojiConfigPortProps,
  EmojiPublicPort,
  EmojiPublicPortProps,
  OnSelectCallbackFn,
} from "./EmojiAdapter-types";

export const createEmojiAdapter = (
  ...params: CreateEmojiAdapterParams
): CreateEmojiAdapterResult => {
  const [{ resolveShortcode = defaultResolveShortcode }, { floatingContainer, scheduler }] = params;

  // CommandListeners
  const selectEmitter = createEmitter<OnSelectCallbackFn>();

  const caretMenuPort = createCaretMenuPort({
    floatingContainer,
    scheduler,
    defaultOptions: defaultCaretMenuOptions,
  });

  const configPort: EmojiConfigPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.configPort;
    },

    get resolveShortcode() {
      return resolveShortcode;
    },

    onSelect(callback) {
      return selectEmitter.subscribe(callback);
    },
  } satisfies EmojiConfigPortProps);

  const publicPort: EmojiPublicPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.publicPort;
    },

    select(emoji: string) {
      selectEmitter.emit(emoji);
    },
  } satisfies EmojiPublicPortProps);

  return { configPort, publicPort };
};
