import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createCaretMenuPort } from "../_Utilities";
import { defaultCaretMenuOptions } from "./CommandMenuAdapter-default";
import type {
  CommandMenuAvailableItems,
  CommandMenuConfigPort,
  CommandMenuConfigPortProps,
  CommandMenuItemValue,
  CommandMenuPublicPort,
  CommandMenuPublicPortProps,
  CreateCommandMenuAdapterParams,
  CreateCommandMenuAdapterResult,
  OnBeforeSelectCallbackFn,
} from "./CommandMenuAdapter-types";

/*
 * Every item the command menu can offer, in the order it lists them. Which ones are available at the selection is
 * the availableItems state.
 */
export const commandMenuItemValues: CommandMenuItemValue[] = [
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "unordered-list",
  "ordered-list",
  "todo-list",
  "block-quote",
  "code-block",
  "table",
  "source-placeholder",
  "accordion-item",
  "separator",
];

export const createCommandMenuAdapter = (
  ...params: CreateCommandMenuAdapterParams
): CreateCommandMenuAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // States
  const availableItemsState = createDerivedState<CommandMenuAvailableItems>({
    initialState: [],
    scheduler,
  });

  const availableItems = createReadableState({ state: availableItemsState });

  // CommandListeners
  const beforeSelectEmitter = createEmitter<OnBeforeSelectCallbackFn>();

  const caretMenuPort = createCaretMenuPort({
    floatingContainer,
    scheduler,
    defaultOptions: defaultCaretMenuOptions,
  });

  const configPort: CommandMenuConfigPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.configPort;
    },

    bindAvailableItems(params) {
      const unbind = availableItemsState.bind(params);

      return unbind;
    },

    onBeforeSelect(callback) {
      return beforeSelectEmitter.subscribe(callback);
    },
  } satisfies CommandMenuConfigPortProps);

  const publicPort: CommandMenuPublicPort = extendObjectProperties({}, {
    get caretMenu() {
      return caretMenuPort.publicPort;
    },

    get availableItems() {
      return availableItems;
    },

    beforeSelect() {
      beforeSelectEmitter.emit();
    },
  } satisfies CommandMenuPublicPortProps);

  return { configPort, publicPort };
};
