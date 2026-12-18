import { createDerivedState, createReadableState } from "#utilities";

import type {
  CreateQuickActionsPortParams,
  CreateQuickActionsPortResult,
  QuickActionsConfigPort,
  QuickActionsPortInternals,
  QuickActionsPublicPort,
} from "./QuickActionsPort-types";

/*
 * Holds one component's quick actions element for its handle: creates it in the registry with the handle's public side
 * as context, removes it, and exposes whether it's open. The open state is bound by the configure phase (see
 * handleQuickActionsAppearance).
 */
export const createQuickActionsPort = <Context>({
  scheduler,
  quickActionsRegistry,
  getContext,
}: CreateQuickActionsPortParams<Context>): CreateQuickActionsPortResult => {
  const internals: QuickActionsPortInternals = {
    quickActionsElement: null,
  };

  // States
  const quickActionsOpenState = createDerivedState({ initialState: false, scheduler });

  const quickActionsOpen = createReadableState({ state: quickActionsOpenState });

  const configPort: QuickActionsConfigPort = {
    bindQuickActionsOpen(params) {
      const unbind = quickActionsOpenState.bind(params);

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

  const publicPort: QuickActionsPublicPort = {
    get quickActionsOpen() {
      return quickActionsOpen;
    },
  };

  return { configPort, publicPort };
};
