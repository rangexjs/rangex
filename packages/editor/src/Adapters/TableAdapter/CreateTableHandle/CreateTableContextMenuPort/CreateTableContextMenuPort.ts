import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type { OnContextMenuMoveCallbackFn } from "../../TableAdapter-types";
import type {
  CreateTableContextMenuPortParams,
  CreateTableContextMenuPortResult,
  TableContextMenuConfigPort,
  TableContextMenuPortInternals,
  TableContextMenuPublicPort,
} from "./CreateTableContextMenuPort-types";

/*
 * Holds one table's context menu for its handle: its open state, bound by the configure phase, its element, created in
 * the registry with the handle's public side as context, and the event of the open menu moving to another TableCell.
 */
export const createTableContextMenuPort = <Context>({
  scheduler,
  contextMenuRegistry,
  defaultOptions,
  getContext,
}: CreateTableContextMenuPortParams<Context>): CreateTableContextMenuPortResult => {
  const internals: TableContextMenuPortInternals = {
    contextMenuElement: null,
  };

  // States
  const contextMenuOpenState = createDerivedState({ initialState: false, scheduler });

  const contextMenuOpen = createReadableState({ state: contextMenuOpenState });

  // Events
  const contextMenuMoveEmitter = createEmitter<OnContextMenuMoveCallbackFn>();

  const configPort: TableContextMenuConfigPort = {
    getContextMenuOptions() {
      const options = contextMenuRegistry.options;
      const contextMenuOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
      };

      return contextMenuOptions;
    },

    bindContextMenuOpen(params) {
      const unbind = contextMenuOpenState.bind(params);

      return unbind;
    },

    notifyContextMenuMove() {
      contextMenuMoveEmitter.emit();
    },

    createContextMenuElement() {
      if (internals.contextMenuElement) {
        throw new Error("ContextMenu element was already created.");
      }

      const context = getContext();

      const element = contextMenuRegistry.create(context);

      internals.contextMenuElement = element;

      return element;
    },

    removeContextMenuElement() {
      if (!internals.contextMenuElement) {
        throw new Error("ContextMenu element wasn't created.");
      }

      contextMenuRegistry.remove(internals.contextMenuElement);

      internals.contextMenuElement = null;
    },
  };

  const publicPort: TableContextMenuPublicPort = {
    get contextMenuOpen() {
      return contextMenuOpen;
    },

    onContextMenuMove(callback) {
      const unsubscribe = contextMenuMoveEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  return { configPort, publicPort };
};
