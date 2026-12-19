import { createEmitter, extendObjectProperties } from "#utilities";

import { createCaretMenuPort } from "../_Utilities";
import { defaultCaretMenuOptions, defaultEmojiItems } from "./EmojiAdapter-default";
import type {
  CreateEmojiAdapterParams,
  CreateEmojiAdapterResult,
  EmojiConfigPort,
  EmojiConfigPortProps,
  EmojiInternals,
  EmojiItem,
  EmojiPublicPort,
  EmojiPublicPortProps,
  OnSelectCallbackFn,
} from "./EmojiAdapter-types";

export const createEmojiAdapter = (
  ...params: CreateEmojiAdapterParams
): CreateEmojiAdapterResult => {
  const [{ items = defaultEmojiItems }, { floatingContainer, scheduler }] = params;

  const internals: EmojiInternals = {
    // Rest
    items,
  };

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

    onSelect(callback) {
      return selectEmitter.subscribe(callback);
    },

    findByName(name) {
      return internals.items.find((item) => item.name === name.toLowerCase());
    },
  } satisfies EmojiConfigPortProps);

  const publicPort: EmojiPublicPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.publicPort;
    },

    get items() {
      return internals.items;
    },

    select(item: EmojiItem) {
      selectEmitter.emit(item);
    },
  } satisfies EmojiPublicPortProps);

  return { configPort, publicPort };
};
