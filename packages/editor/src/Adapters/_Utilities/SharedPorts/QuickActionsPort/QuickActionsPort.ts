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
 * as context, removes it, exposes whether it's open and gives the registered options, each one the default when not
 * registered. The open state is bound by the configure phase (see handleQuickActionsAppearance).
 */
export const createQuickActionsPort = <Context, AnchorName extends string>({
  scheduler,
  quickActionsRegistry,
  defaultOptions,
  getContext,
}: CreateQuickActionsPortParams<Context, AnchorName>): CreateQuickActionsPortResult<AnchorName> => {
  const internals: QuickActionsPortInternals = {
    quickActionsElement: null,
  };

  // States
  const quickActionsOpenState = createDerivedState({ initialState: false, scheduler });

  const quickActionsOpen = createReadableState({ state: quickActionsOpenState });

  const configPort: QuickActionsConfigPort<AnchorName> = {
    get quickActionsOpen() {
      return quickActionsOpen;
    },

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

    getQuickActionsOptions() {
      const { options } = quickActionsRegistry;

      const resolvedOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
        hideDelayMs: options?.hideDelayMs ?? defaultOptions.hideDelayMs,
      };

      return resolvedOptions;
    },
  };

  const publicPort: QuickActionsPublicPort = {
    get quickActionsOpen() {
      return quickActionsOpen;
    },
  };

  return { configPort, publicPort };
};
