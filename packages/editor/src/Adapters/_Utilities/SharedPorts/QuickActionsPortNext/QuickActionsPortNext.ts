import { createDerivedState, createReadableState } from "#utilities";

import type {
  CreateQuickActionsPortNextParams,
  CreateQuickActionsPortNextResult,
  QuickActionsConfigPortNext,
  QuickActionsPortNextInternals,
  QuickActionsPublicPortNext,
} from "./QuickActionsPortNext-types";

/*
 * Holds one component's quick actions element for its handle: creates it in the registry with the handle's public side
 * as context, removes it, and exposes whether it's open. The open state is bound by the configure phase (see
 * handleQuickActionsAppearanceNext).
 */
export const createQuickActionsPortNext = <Context>({
  scheduler,
  quickActionsRegistry,
  getContext,
}: CreateQuickActionsPortNextParams<Context>): CreateQuickActionsPortNextResult => {
  const internals: QuickActionsPortNextInternals = {
    quickActionsElement: null,
  };

  // States
  const isQuickActionsOpenState = createDerivedState({ initialState: false, scheduler });

  const isQuickActionsOpen = createReadableState({ state: isQuickActionsOpenState });

  const configPort: QuickActionsConfigPortNext = {
    bindIsQuickActionsOpen(params) {
      const unbind = isQuickActionsOpenState.bind(params);

      return unbind;
    },

    createQuickActionsElement() {
      if (internals.quickActionsElement) {
        throw new Error("QuickActions element was already created.");
      }

      const context = getContext();

      const element = quickActionsRegistry.create(context);

      internals.quickActionsElement = element;

      return element;
    },

    removeQuickActionsElement() {
      if (!internals.quickActionsElement) {
        throw new Error("QuickActions element wasn't created.");
      }

      quickActionsRegistry.remove(internals.quickActionsElement);

      internals.quickActionsElement = null;
    },
  };

  const publicPort: QuickActionsPublicPortNext = {
    get isQuickActionsOpen() {
      return isQuickActionsOpen;
    },
  };

  return { configPort, publicPort };
};
