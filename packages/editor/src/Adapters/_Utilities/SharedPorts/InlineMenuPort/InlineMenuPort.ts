import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type {
  CreateInlineMenuPortParams,
  CreateInlineMenuPortResult,
  InlineMenuConfigPort,
  InlineMenuPortInternals,
  InlineMenuPublicPort,
  OnInlineMenuFocusRequestCallbackFn,
} from "./InlineMenuPort-types";

/*
 * Holds one inline component's inline menu element for its handle: creates it in the registry with the handle's public
 * side as context, removes it, exposes whether it's open and gives the registered options, each one the default when
 * not registered. The open state is bound by the configure phase (see handleInlineMenuAppearance), which also asks the
 * consumer to move the focus into the menu after it was opened with the keyboard.
 */
export const createInlineMenuPort = <Context, AnchorName extends string>({
  scheduler,
  inlineMenuRegistry,
  defaultOptions,
  getContext,
}: CreateInlineMenuPortParams<Context, AnchorName>): CreateInlineMenuPortResult<AnchorName> => {
  const internals: InlineMenuPortInternals = {
    inlineMenuElement: null,
  };

  // States
  const inlineMenuOpenState = createDerivedState({ initialState: false, scheduler });

  const inlineMenuOpen = createReadableState({ state: inlineMenuOpenState });

  const focusRequestEmitter = createEmitter<OnInlineMenuFocusRequestCallbackFn>();

  const configPort: InlineMenuConfigPort<AnchorName> = {
    bindInlineMenuOpen(params) {
      const unbind = inlineMenuOpenState.bind(params);

      return unbind;
    },

    requestInlineMenuFocus() {
      focusRequestEmitter.emit();
    },

    createInlineMenuElement() {
      if (internals.inlineMenuElement) {
        throw new Error("InlineMenu element was already created.");
      }

      const context = getContext();

      const element = inlineMenuRegistry.create(context);

      internals.inlineMenuElement = element;

      return element;
    },

    removeInlineMenuElement() {
      if (!internals.inlineMenuElement) {
        throw new Error("InlineMenu element wasn't created.");
      }

      inlineMenuRegistry.remove(internals.inlineMenuElement);

      internals.inlineMenuElement = null;
    },

    getInlineMenuOptions() {
      const { options } = inlineMenuRegistry;

      const resolvedOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
        openAt: options?.openAt ?? defaultOptions.openAt,
      };

      return resolvedOptions;
    },
  };

  const publicPort: InlineMenuPublicPort = {
    get inlineMenuOpen() {
      return inlineMenuOpen;
    },

    onInlineMenuFocusRequest(callback) {
      return focusRequestEmitter.subscribe(callback);
    },
  };

  return { configPort, publicPort };
};
